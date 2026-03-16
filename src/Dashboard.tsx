import { useMemo, useState } from 'react';
import { Card, CardContent, Typography, Box, Divider, Chip, Avatar, Select, MenuItem } from '@mui/material';
import { useGetList, useAuthenticated } from 'react-admin';
import PeopleOutlineIcon from '@mui/icons-material/PeopleOutline';
import DescriptionOutlinedIcon from '@mui/icons-material/DescriptionOutlined';
import InsightsOutlinedIcon from '@mui/icons-material/InsightsOutlined';
import ReceiptLongOutlinedIcon from '@mui/icons-material/ReceiptLongOutlined';
import SchoolOutlinedIcon from '@mui/icons-material/SchoolOutlined';
import TuneOutlinedIcon from '@mui/icons-material/TuneOutlined';
import FiberManualRecordIcon from '@mui/icons-material/FiberManualRecord';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    AreaChart,
    Area,
    PieChart,
    Pie,
    Cell,
    LineChart,
    Line,
    Legend,
} from 'recharts';

// ─── AUREA Neobrutalist Design Tokens ───
const t = {
    brand: '#FB8500',
    brandAlt: '#FF6B35',
    black: '#1a1a1a',
    text: '#1a1a1a',
    textSec: '#4a4a4a',
    warmWhite: '#FFFEF9',
    accentBg: '#FFE8DC',
    white: '#ffffff',
    border: '3px solid #000000',
    borderLight: '2px solid #000000',
    shadow: '2px 2px 0px #1a1a1a',
    shadowMd: '4px 4px 0px rgba(0,0,0,1)',
};

const PIE_COLORS = [t.brand, t.brandAlt, '#1a1a1a'];

const CustomTooltip = ({ active, payload, label, formatter }: any) => {
    if (active && payload && payload.length) {
        return (
            <Box sx={{
                bgcolor: t.white,
                border: t.borderLight,
                boxShadow: t.shadow,
                p: 1.5,
                borderRadius: '8px',
            }}>
                <Typography variant="body2" sx={{ mb: 0.5, fontWeight: 700, color: t.text }}>{label}</Typography>
                <Typography variant="body2" sx={{ fontWeight: 600, color: payload[0].color || t.brand }}>
                    {formatter ? formatter(payload[0].value) : payload[0].value}
                </Typography>
            </Box>
        );
    }
    return null;
};

const PieTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
        return (
            <Box sx={{
                bgcolor: t.white,
                border: t.borderLight,
                boxShadow: t.shadow,
                p: 1.5,
                borderRadius: '8px',
            }}>
                <Typography variant="body2" sx={{ fontWeight: 700, color: payload[0].payload.fill }}>
                    {payload[0].name}: {payload[0].value}
                </Typography>
            </Box>
        );
    }
    return null;
};

// Neobrutalist chart card
const ChartCard = ({ title, subtitle, children }: { title: string, subtitle: string, children: React.ReactNode }) => (
    <Card sx={{
        border: t.border,
        borderRadius: '16px',
        boxShadow: t.shadow,
        bgcolor: t.white,
        transition: 'all 0.15s ease',
        '&:hover': {
            transform: 'translate(-1px, -1px)',
            boxShadow: '3px 3px 0px #1a1a1a',
        },
    }}>
        <Box sx={{ p: 2.5, pb: 2 }}>
            <Typography variant="body1" sx={{ fontWeight: 700, color: t.text }}>
                {title}
            </Typography>
            <Typography variant="body2" sx={{ color: t.textSec, mt: 0.5, fontWeight: 500 }}>
                {subtitle}
            </Typography>
        </Box>
        <Divider sx={{ borderColor: '#000000', borderWidth: '1.5px' }} />
        <CardContent sx={{ p: 3 }}>
            {children}
        </CardContent>
    </Card>
);

// Neobrutalist stat card (matches frontend StatCard.tsx)
const SummaryCard = ({ title, value, icon, color }: { title: string, value: number | string, icon: React.ReactNode, color: string }) => (
    <Card sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        border: t.border,
        borderRadius: '12px',
        boxShadow: t.shadow,
        bgcolor: t.white,
        transition: 'all 0.15s ease',
        '&:hover': {
            transform: 'translate(-1px, -1px)',
            boxShadow: '3px 3px 0px #1a1a1a',
        },
    }}>
        <CardContent sx={{ flexGrow: 1, display: 'flex', alignItems: 'center', p: 3, '&:last-child': { pb: 3 } }}>
            <Box sx={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                backgroundColor: t.accentBg,
                color: color,
                borderRadius: '10px',
                border: t.borderLight,
                boxShadow: '1px 1px 0px #1a1a1a',
                width: 48,
                height: 48,
                mr: 2.5,
            }}>
                {icon}
            </Box>
            <Box>
                <Typography variant="body2" sx={{ color: t.text, fontWeight: 600, letterSpacing: '0.02em', mb: 0.5, textTransform: 'uppercase', fontSize: '0.75rem' }}>
                    {title}
                </Typography>
                <Typography variant="h4" sx={{ fontWeight: 900, color: t.text, letterSpacing: '-0.02em' }}>
                    {value}
                </Typography>
            </Box>
        </CardContent>
    </Card>
);

// Activity feed types with neobrutalist colors
const activityTypeConfig: Record<string, { color: string; label: string }> = {
    user: { color: '#FB8500', label: 'User' },
    project: { color: '#FF6B35', label: 'Project' },
    invoice: { color: '#1a1a1a', label: 'Invoice' },
    onboarding: { color: '#FB8500', label: 'Onboarding' },
};

const formatRelativeTime = (iso: string) => {
    const diff = Date.now() - new Date(iso).getTime();
    const mins = Math.floor(diff / 60000);
    if (mins < 60) return `${mins}m ago`;
    const hours = Math.floor(mins / 60);
    if (hours < 24) return `${hours}h ago`;
    const days = Math.floor(hours / 24);
    return `${days}d ago`;
};

export const Dashboard = () => {
    useAuthenticated();

    const [timeRange, setTimeRange] = useState('all');

    const startDate = useMemo(() => {
        if (timeRange === 'all') return null;
        const date = new Date();
        if (timeRange === 'year') date.setFullYear(date.getFullYear() - 1);
        if (timeRange === 'month') date.setMonth(date.getMonth() - 1);
        if (timeRange === 'week') date.setDate(date.getDate() - 7);
        return date.toISOString();
    }, [timeRange]);

    const createdAtFilter = useMemo(() => startDate ? { 'created_at@gte': startDate } : {}, [startDate]);
    const startedAtFilter = useMemo(() => startDate ? { 'started_at@gte': startDate } : {}, [startDate]);

    // Fetch counts and data
    const { total: totalUsers, data: users } = useGetList('users', { filter: createdAtFilter, pagination: { page: 1, perPage: 50 }, sort: { field: 'created_at', order: 'DESC' } });
    const { total: totalProjects, data: projects } = useGetList('project_price', { filter: createdAtFilter, pagination: { page: 1, perPage: 50 }, sort: { field: 'created_at', order: 'DESC' } });
    const { total: totalBenchmarks, data: benchmarks } = useGetList('market_benchmarks', { pagination: { page: 1, perPage: 50 } });
    const { total: totalInvoices, data: invoices } = useGetList('invoice', { filter: createdAtFilter, pagination: { page: 1, perPage: 10 }, sort: { field: 'created_at', order: 'DESC' } });
    const { total: totalOnboarding, data: onboardingSessions } = useGetList('onboarding_sessions', { filter: startedAtFilter, pagination: { page: 1, perPage: 50 }, sort: { field: 'started_at', order: 'DESC' } });
    const { total: totalPricingProfiles } = useGetList('pricing_profiles', { pagination: { page: 1, perPage: 1 } });
    const { data: categories } = useGetList('category', { pagination: { page: 1, perPage: 50 } });
    const { data: userCategories } = useGetList('user_category', { pagination: { page: 1, perPage: 200 } });

    // Prepare chart data for Benchmarks (Median Hourly Rate by Seniority)
    const benchmarkChartData = useMemo(() => {
        if (!benchmarks) return [];
        const grouped: Record<string, { total: number, count: number }> = {};
        benchmarks.forEach(item => {
            const level = item.seniority_level || 'Unknown';
            if (!grouped[level]) grouped[level] = { total: 0, count: 0 };
            grouped[level].total += Number(item.median_hourly_rate);
            grouped[level].count += 1;
        });

        return Object.keys(grouped).map(key => ({
            name: key.charAt(0).toUpperCase() + key.slice(1),
            averageRate: Math.round(grouped[key].total / grouped[key].count),
        })).sort((a, b) => a.averageRate - b.averageRate);
    }, [benchmarks]);

    // Prepare area chart for project calculated rates
    const projectRateData = useMemo(() => {
        if (!projects) return [];
        return projects
            .filter(p => p.calculated_rate != null)
            .map((p, index) => ({
                name: `Project ${index + 1}`,
                rate: Number(p.calculated_rate)
            })).slice(0, 15);
    }, [projects]);

    // ── NEW: Onboarding funnel pie chart data ──
    const onboardingPieData = useMemo(() => {
        if (!onboardingSessions) return [];
        const counts: Record<string, number> = { completed: 0, in_progress: 0, abandoned: 0 };
        onboardingSessions.forEach(s => {
            const status = s.status || 'in_progress';
            counts[status] = (counts[status] || 0) + 1;
        });
        return [
            { name: 'Completed', value: counts.completed },
            { name: 'In Progress', value: counts.in_progress },
            { name: 'Abandoned', value: counts.abandoned },
        ].filter(d => d.value > 0);
    }, [onboardingSessions]);

    // ── NEW: User growth line chart data ──
    const userGrowthData = useMemo(() => {
        if (!users) return [];
        const monthMap: Record<string, number> = {};
        users.forEach(u => {
            if (!u.created_at) return;
            const date = new Date(u.created_at);
            const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
            monthMap[key] = (monthMap[key] || 0) + 1;
        });
        return Object.entries(monthMap)
            .sort(([a], [b]) => a.localeCompare(b))
            .map(([month, count]) => {
                const [y, m] = month.split('-');
                const label = new Date(Number(y), Number(m) - 1).toLocaleDateString('en-US', { month: 'short', year: '2-digit' });
                return { name: label, users: count };
            });
    }, [users]);

    // ── NEW: Top categories horizontal bar chart data ──
    const topCategoriesData = useMemo(() => {
        if (!userCategories || !categories) return [];
        const catCount: Record<string, number> = {};
        userCategories.forEach(uc => {
            const id = String(uc.category_id);
            catCount[id] = (catCount[id] || 0) + 1;
        });
        const catMap: Record<string, string> = {};
        categories.forEach(c => {
            catMap[String(c.id)] = c.category_name;
        });
        return Object.entries(catCount)
            .map(([id, count]) => ({ name: catMap[id] || `Category ${id}`, count }))
            .sort((a, b) => b.count - a.count)
            .slice(0, 8);
    }, [userCategories, categories]);

    // ── NEW: Recent activity feed ──
    const recentActivity = useMemo(() => {
        const items: { type: string; label: string; time: string; raw: number }[] = [];
        if (users) {
            users.slice(0, 5).forEach(u => {
                if (u.created_at) items.push({ type: 'user', label: `New user: ${u.email}`, time: u.created_at, raw: new Date(u.created_at).getTime() });
            });
        }
        if (projects) {
            projects.slice(0, 5).forEach(p => {
                if (p.created_at) items.push({ type: 'project', label: `Project: ${p.project_name}`, time: p.created_at, raw: new Date(p.created_at).getTime() });
            });
        }
        if (invoices) {
            invoices.slice(0, 5).forEach(inv => {
                if (inv.created_at) items.push({ type: 'invoice', label: `Invoice: ${inv.invoice_number}`, time: inv.created_at, raw: new Date(inv.created_at).getTime() });
            });
        }
        if (onboardingSessions) {
            onboardingSessions.slice(0, 3).forEach(s => {
                if (s.started_at) items.push({ type: 'onboarding', label: `Onboarding session (${s.status})`, time: s.started_at, raw: new Date(s.started_at).getTime() });
            });
        }
        return items.sort((a, b) => b.raw - a.raw).slice(0, 10);
    }, [users, projects, invoices, onboardingSessions]);

    return (
        <Box sx={{ mt: 2, mb: 4, px: { xs: 1, sm: 2, md: 3 }, maxWidth: 1400, margin: '0 auto' }}>
            {/* Header */}
            <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, justifyContent: 'space-between', alignItems: { xs: 'flex-start', sm: 'center' }, gap: 2, mb: 4, mt: 2 }}>
                <Box>
                    <Typography variant="h5" sx={{ fontWeight: 900, color: t.text, mb: 0.5, letterSpacing: '-0.02em' }}>
                        Dashboard
                    </Typography>
                    <Typography variant="body2" sx={{ color: t.textSec, fontWeight: 500 }}>
                        Overview of your AUREA platform metrics and recent activity.
                    </Typography>
                </Box>

                {/* Time Range Filter */}
                <Select
                    size="small"
                    value={timeRange}
                    onChange={(e) => setTimeRange(e.target.value)}
                    displayEmpty
                    sx={{
                        minWidth: 160,
                        border: t.border,
                        borderRadius: '8px',
                        boxShadow: '2px 2px 0px #1a1a1a',
                        bgcolor: t.white,
                        color: t.text,
                        fontWeight: 700,
                        fontSize: '0.875rem',
                        '& .MuiOutlinedInput-notchedOutline': { border: 'none' },
                        transition: 'all 0.15s ease',
                        '&:hover': {
                            transform: 'translate(-2px, -2px)',
                            boxShadow: '4px 4px 0px #1a1a1a',
                        },
                    }}
                >
                    <MenuItem value="all" sx={{ fontWeight: 600, fontSize: '0.875rem' }}>All Time</MenuItem>
                    <MenuItem value="year" sx={{ fontWeight: 600, fontSize: '0.875rem' }}>Past Year</MenuItem>
                    <MenuItem value="month" sx={{ fontWeight: 600, fontSize: '0.875rem' }}>Past Month</MenuItem>
                    <MenuItem value="week" sx={{ fontWeight: 600, fontSize: '0.875rem' }}>Past Week</MenuItem>
                </Select>
            </Box>

            {/* Top Stat Cards — 6 cards in 2 rows on md, 3 cols */}
            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: 'repeat(3, 1fr)' }, gap: 3, mb: 4 }}>
                <SummaryCard
                    title="Total Users"
                    value={totalUsers ?? '-'}
                    icon={<PeopleOutlineIcon />}
                    color={t.brand}
                />
                <SummaryCard
                    title="Projects Extracted"
                    value={totalProjects ?? '-'}
                    icon={<DescriptionOutlinedIcon />}
                    color={t.brandAlt}
                />
                <SummaryCard
                    title="Market Benchmarks"
                    value={totalBenchmarks ?? '-'}
                    icon={<InsightsOutlinedIcon />}
                    color={t.brand}
                />
                <SummaryCard
                    title="Invoices Created"
                    value={totalInvoices ?? '-'}
                    icon={<ReceiptLongOutlinedIcon />}
                    color={t.black}
                />
                <SummaryCard
                    title="Onboarding Sessions"
                    value={totalOnboarding ?? '-'}
                    icon={<SchoolOutlinedIcon />}
                    color={t.brandAlt}
                />
                <SummaryCard
                    title="Pricing Profiles"
                    value={totalPricingProfiles ?? '-'}
                    icon={<TuneOutlinedIcon />}
                    color={t.brand}
                />
            </Box>

            {/* Row 1: Market Rates + Project Pricing */}
            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 3, mb: 3 }}>
                <ChartCard title="Average Market Rates (USD)" subtitle="Median hourly rates by seniority level">
                    <Box sx={{ width: '100%', height: 300 }}>
                        {benchmarkChartData.length > 0 ? (
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={benchmarkChartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e0e0e0" />
                                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: t.textSec, fontSize: 12, fontWeight: 600 }} dy={10} />
                                    <YAxis axisLine={false} tickLine={false} tick={{ fill: t.textSec, fontSize: 12 }} tickFormatter={(v) => `$${v}`} />
                                    <Tooltip content={<CustomTooltip formatter={(val: number) => `$${val}/hr`} />} cursor={{ fill: t.accentBg }} />
                                    <Bar dataKey="averageRate" fill={t.brand} radius={[6, 6, 0, 0]} maxBarSize={50} stroke={t.black} strokeWidth={1.5} />
                                </BarChart>
                            </ResponsiveContainer>
                        ) : (
                            <Box display="flex" alignItems="center" justifyContent="center" height="100%" flexDirection="column" gap={1}>
                                <Typography variant="body2" sx={{ color: t.textSec, fontWeight: 700 }}>No benchmark data yet</Typography>
                                <Typography variant="caption" sx={{ color: t.textSec }}>Seed the market_benchmarks table to see rates</Typography>
                            </Box>
                        )}
                    </Box>
                </ChartCard>

                <ChartCard title="Recent Project Pricing (USD)" subtitle="Calculated AUREA rates for recent proposals">
                    <Box sx={{ width: '100%', height: 300 }}>
                        {projectRateData.length > 0 ? (
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={projectRateData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                                    <defs>
                                        <linearGradient id="colorRate" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor={t.brand} stopOpacity={0.35} />
                                            <stop offset="95%" stopColor={t.brand} stopOpacity={0.05} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e0e0e0" />
                                    <XAxis dataKey="name" tick={false} axisLine={false} tickLine={false} />
                                    <YAxis axisLine={false} tickLine={false} tick={{ fill: t.textSec, fontSize: 12 }} tickFormatter={(v) => `$${v}`} />
                                    <Tooltip content={<CustomTooltip formatter={(val: number) => `$${val}`} />} />
                                    <Area type="monotone" dataKey="rate" stroke={t.brand} strokeWidth={2.5} fillOpacity={1} fill="url(#colorRate)" />
                                </AreaChart>
                            </ResponsiveContainer>
                        ) : (
                            <Box display="flex" alignItems="center" justifyContent="center" height="100%" flexDirection="column" gap={1}>
                                <Typography variant="body2" sx={{ color: t.textSec, fontWeight: 700 }}>No project pricing data yet</Typography>
                                <Typography variant="caption" sx={{ color: t.textSec }}>Projects need a calculated_rate to appear here</Typography>
                            </Box>
                        )}
                    </Box>
                </ChartCard>
            </Box>

            {/* Row 2: Onboarding Funnel + User Growth */}
            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 3, mb: 3 }}>
                <ChartCard title="Onboarding Funnel" subtitle="Session status breakdown">
                    <Box sx={{ width: '100%', height: 300 }}>
                        {onboardingPieData.length > 0 ? (
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={onboardingPieData}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={60}
                                        outerRadius={100}
                                        paddingAngle={4}
                                        dataKey="value"
                                        stroke={t.black}
                                        strokeWidth={2}
                                    >
                                        {onboardingPieData.map((_entry, index) => (
                                            <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                                        ))}
                                    </Pie>
                                    <Tooltip content={<PieTooltip />} />
                                    <Legend
                                        verticalAlign="bottom"
                                        height={36}
                                        formatter={(value: string) => (
                                            <span style={{ color: t.text, fontSize: 13, fontWeight: 600 }}>{value}</span>
                                        )}
                                    />
                                </PieChart>
                            </ResponsiveContainer>
                        ) : (
                            <Box display="flex" alignItems="center" justifyContent="center" height="100%">
                                <Typography variant="body2" sx={{ color: t.textSec, fontWeight: 600 }}>No onboarding data available</Typography>
                            </Box>
                        )}
                    </Box>
                </ChartCard>

                <ChartCard title="User Registrations" subtitle="New signups by month">
                    <Box sx={{ width: '100%', height: 300 }}>
                        {userGrowthData.length > 0 ? (
                            <ResponsiveContainer width="100%" height="100%">
                                <LineChart data={userGrowthData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e0e0e0" />
                                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: t.textSec, fontSize: 12, fontWeight: 600 }} />
                                    <YAxis axisLine={false} tickLine={false} tick={{ fill: t.textSec, fontSize: 12 }} allowDecimals={false} />
                                    <Tooltip content={<CustomTooltip formatter={(val: number) => `${val} users`} />} />
                                    <Line type="monotone" dataKey="users" stroke={t.brand} strokeWidth={3} dot={{ r: 5, fill: t.brand, stroke: t.black, strokeWidth: 2 }} activeDot={{ r: 7, stroke: t.black, strokeWidth: 2 }} />
                                </LineChart>
                            </ResponsiveContainer>
                        ) : (
                            <Box display="flex" alignItems="center" justifyContent="center" height="100%" flexDirection="column" gap={1}>
                                <Typography variant="body2" sx={{ color: t.textSec, fontWeight: 700 }}>No user data yet</Typography>
                                <Typography variant="caption" sx={{ color: t.textSec }}>User registrations will appear here</Typography>
                            </Box>
                        )}
                    </Box>
                </ChartCard>
            </Box>

            {/* Row 3: Top Categories + Recent Activity */}
            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 3 }}>
                <ChartCard title="Top Categories" subtitle="Most popular portfolio categories">
                    <Box sx={{ width: '100%', height: 300 }}>
                        {topCategoriesData.length > 0 ? (
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={topCategoriesData} layout="vertical" margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
                                    <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#e0e0e0" />
                                    <XAxis type="number" axisLine={false} tickLine={false} tick={{ fill: t.textSec, fontSize: 12 }} allowDecimals={false} />
                                    <YAxis type="category" dataKey="name" axisLine={false} tickLine={false} tick={{ fill: t.textSec, fontSize: 12, fontWeight: 600 }} width={120} />
                                    <Tooltip content={<CustomTooltip formatter={(val: number) => `${val} portfolios`} />} cursor={{ fill: t.accentBg }} />
                                    <Bar dataKey="count" fill={t.brandAlt} radius={[0, 6, 6, 0]} maxBarSize={24} stroke={t.black} strokeWidth={1.5} />
                                </BarChart>
                            </ResponsiveContainer>
                        ) : (
                            <Box display="flex" alignItems="center" justifyContent="center" height="100%">
                                <Typography variant="body2" sx={{ color: t.textSec, fontWeight: 600 }}>No category data available</Typography>
                            </Box>
                        )}
                    </Box>
                </ChartCard>

                <ChartCard title="Recent Activity" subtitle="Latest events across the platform">
                    <Box sx={{ maxHeight: 300, overflowY: 'auto' }}>
                        {recentActivity.length > 0 ? (
                            recentActivity.map((item, index) => {
                                const config = activityTypeConfig[item.type] || activityTypeConfig.user;
                                return (
                                    <Box key={index} sx={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        py: 1.5,
                                        borderBottom: index < recentActivity.length - 1 ? `2px solid ${t.black}` : 'none',
                                    }}>
                                        <Avatar sx={{
                                            bgcolor: t.accentBg,
                                            width: 36,
                                            height: 36,
                                            mr: 2,
                                            border: `2px solid ${t.black}`,
                                            boxShadow: '1px 1px 0px #1a1a1a',
                                        }}>
                                            <FiberManualRecordIcon sx={{ fontSize: 12, color: config.color }} />
                                        </Avatar>
                                        <Box sx={{ flex: 1, minWidth: 0 }}>
                                            <Typography variant="body2" sx={{ fontWeight: 600, color: t.text, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                                {item.label}
                                            </Typography>
                                            <Typography variant="caption" sx={{ color: t.textSec, fontWeight: 500 }}>
                                                {formatRelativeTime(item.time)}
                                            </Typography>
                                        </Box>
                                        <Chip
                                            label={config.label}
                                            size="small"
                                            sx={{
                                                bgcolor: t.accentBg,
                                                color: t.text,
                                                fontWeight: 700,
                                                fontSize: 11,
                                                height: 26,
                                                borderRadius: '6px',
                                                border: `2px solid ${t.black}`,
                                                boxShadow: '1px 1px 0px #1a1a1a',
                                            }}
                                        />
                                    </Box>
                                );
                            })
                        ) : (
                            <Box display="flex" alignItems="center" justifyContent="center" height={300}>
                                <Typography variant="body2" sx={{ color: t.textSec, fontWeight: 600 }}>No recent activity</Typography>
                            </Box>
                        )}
                    </Box>
                </ChartCard>
            </Box>
        </Box>
    );
};

