import { supabaseAuthProvider } from 'ra-supabase';
import { supabase } from './supabase';

const baseAuthProvider = supabaseAuthProvider(supabase, {
    getIdentity: async (user) => {
        // Look up the user's role from the public.users table
        const { data } = await supabase
            .from('users')
            .select('first_name, last_name, role')
            .eq('email', user.email)
            .single();

        return {
            id: user.id,
            fullName: data
                ? `${data.first_name ?? ''} ${data.last_name ?? ''}`.trim() || user.email
                : user.email,
            role: data?.role ?? 'user',
        };
    },
});

export const authProvider = {
    ...baseAuthProvider,

    // After Supabase Auth login succeeds, verify the user is an admin
    login: async (params: any) => {
        // Let ra-supabase handle the actual Supabase Auth login
        await baseAuthProvider.login(params);

        // Now check their role in the public.users table
        const { data: { user } } = await supabase.auth.getUser();
        if (!user?.email) {
            await supabase.auth.signOut();
            throw new Error('Login failed');
        }

        const { data: profile } = await supabase
            .from('users')
            .select('role')
            .eq('email', user.email)
            .single();

        if (!profile || profile.role !== 'admin') {
            await supabase.auth.signOut();
            throw new Error('Access denied. Admin privileges required.');
        }
    },

    // On every navigation, re-verify the session belongs to an admin
    checkAuth: async () => {
        const { data: { user } } = await supabase.auth.getUser();
        if (!user?.email) throw new Error('Not authenticated');

        const { data: profile } = await supabase
            .from('users')
            .select('role')
            .eq('email', user.email)
            .single();

        if (!profile || profile.role !== 'admin') {
            await supabase.auth.signOut();
            throw new Error('Access denied. Admin privileges required.');
        }
    },

    // Expose the role so react-admin components can use usePermissions()
    getPermissions: async () => {
        const { data: { user } } = await supabase.auth.getUser();
        if (!user?.email) return 'user';

        const { data: profile } = await supabase
            .from('users')
            .select('role')
            .eq('email', user.email)
            .single();

        return profile?.role ?? 'user';
    },
};
