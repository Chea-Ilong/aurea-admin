import type { DataProvider, GetListParams } from 'react-admin';

import { supabaseDataProvider } from 'ra-supabase';
import { supabase } from './supabase';

const primaryKeys = new Map<string, string[]>([
    ['users', ['user_id']],
    ['user_profile', ['profile_id']],
    ['portfolio', ['portfolio_id']],
    ['project_price', ['project_id']],
    ['project_deliverable', ['deliverable_id']],
    ['base_price', ['base_price_id']],
    ['pricing_profiles', ['pricing_profile_id']],
    ['market_benchmarks', ['benchmark_id']],
    ['category', ['category_id']],
    ['user_category', ['portfolio_id', 'category_id']],
    ['invoice', ['invoice_id']],
    ['onboarding_sessions', ['session_id']],
]);

const baseDataProvider = supabaseDataProvider({
    instanceUrl: import.meta.env.VITE_SUPABASE_URL,
    apiKey: import.meta.env.VITE_SUPABASE_ANON_KEY,
    supabaseClient: supabase,
    primaryKeys,
});

// Map each resource to the columns that should be searched with "q"
const searchableColumns: Record<string, string[]> = {
    users: ['email', 'first_name', 'last_name'],
    project_price: ['project_name', 'client_type', 'client_region'],
    market_benchmarks: ['seniority_level', 'region'],
    invoice: ['invoice_number', 'client_name', 'client_email'],
    onboarding_sessions: ['status'],
};

export const dataProvider: DataProvider = {
    ...baseDataProvider,
    async getList(resource: string, params: GetListParams) {
        const { filter, ...rest } = params;
        if (filter?.q) {
            const searchTerm = filter.q;
            const { q, ...otherFilters } = filter;

            const columns = searchableColumns[resource];
            if (columns && columns.length > 0) {
                // Build Supabase OR ilike filter
                const orClause = columns
                    .map((col) => `${col}.ilike.%${searchTerm}%`)
                    .join(',');

                // Query Supabase directly for search
                const { sort, pagination } = rest;
                const { page = 1, perPage = 10 } = pagination || {};
                const rangeFrom = (page - 1) * perPage;
                const rangeTo = rangeFrom + perPage - 1;

                let query = supabase
                    .from(resource)
                    .select('*', { count: 'exact' })
                    .or(orClause);

                // Apply other (non-q) filters
                for (const [key, value] of Object.entries(otherFilters)) {
                    if (value !== undefined && value !== null && value !== '') {
                        query = query.eq(key, value);
                    }
                }

                // Apply sorting
                if (sort?.field) {
                    query = query.order(sort.field, { ascending: sort.order === 'ASC' });
                }

                // Apply pagination
                query = query.range(rangeFrom, rangeTo);

                const { data, count, error } = await query;

                if (error) throw new Error(error.message);

                // Get primary key field(s) for this resource
                const pk = primaryKeys.get(resource) || ['id'];

                return {
                    data: (data || []).map((record: any) => ({
                        ...record,
                        id: pk.length === 1
                            ? record[pk[0]]
                            : pk.map((k) => record[k]).join('-'),
                    })),
                    total: count ?? 0,
                };
            }

            // No searchable columns defined — pass through without q
            return baseDataProvider.getList(resource, { ...rest, filter: otherFilters });
        }

        return baseDataProvider.getList(resource, params);
    },
};
