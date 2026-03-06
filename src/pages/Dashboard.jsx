import { useQuery } from '@tanstack/react-query'
import { adminGetDashboard } from '../services/api'
import {
    LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid,
    Tooltip, ResponsiveContainer, Legend
} from 'recharts'

function StatCard({ icon, label, value, color = 'text-blue-400' }) {
    return (
        <div className="stat-card">
            <div className="flex items-center justify-between">
                <span className="text-slate-500 text-sm">{label}</span>
                <span className="text-xl">{icon}</span>
            </div>
            <div className={`text-3xl font-bold mt-1 ${color}`}>{value ?? '—'}</div>
        </div>
    )
}

export default function Dashboard() {
    const { data, isLoading } = useQuery({
        queryKey: ['dashboard'],
        queryFn: adminGetDashboard,
        retry: false,
    })

    return (
        <div>
            <h1 className="text-2xl font-bold text-white mb-6">📊 Dashboard</h1>

            {/* Stat cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                <StatCard icon="👁" label="Views (30d)" value={isLoading ? '…' : data?.total_views_30d?.toLocaleString()} />
                <StatCard icon="👁" label="Views (7d)" value={isLoading ? '…' : data?.total_views_7d?.toLocaleString()} color="text-indigo-400" />
                <StatCard icon="📝" label="Posts" value={isLoading ? '…' : data?.total_posts} color="text-emerald-400" />
                <StatCard icon="🔧" label="Tools" value={isLoading ? '…' : data?.total_tools} color="text-amber-400" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                {/* Daily views chart */}
                <div className="card p-5">
                    <h2 className="text-sm font-semibold text-slate-300 mb-5">Daily Page Views (Last 7 Days)</h2>
                    <ResponsiveContainer width="100%" height={200}>
                        <LineChart data={data?.daily_views || []}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                            <XAxis dataKey="day" tick={{ fontSize: 11, fill: '#64748b' }} />
                            <YAxis tick={{ fontSize: 11, fill: '#64748b' }} />
                            <Tooltip
                                contentStyle={{ background: '#0f172a', border: '1px solid #1e293b', borderRadius: 8 }}
                                labelStyle={{ color: '#94a3b8' }}
                            />
                            <Line type="monotone" dataKey="count" stroke="#3b82f6" strokeWidth={2} dot={false} name="Views" />
                        </LineChart>
                    </ResponsiveContainer>
                </div>

                {/* Top tools chart */}
                <div className="card p-5">
                    <h2 className="text-sm font-semibold text-slate-300 mb-5">Top Tools by Usage</h2>
                    <ResponsiveContainer width="100%" height={200}>
                        <BarChart data={(data?.top_tools || []).slice(0, 6)} layout="vertical">
                            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                            <XAxis type="number" tick={{ fontSize: 11, fill: '#64748b' }} />
                            <YAxis dataKey="name" type="category" width={100} tick={{ fontSize: 10, fill: '#94a3b8' }} />
                            <Tooltip
                                contentStyle={{ background: '#0f172a', border: '1px solid #1e293b', borderRadius: 8 }}
                            />
                            <Bar dataKey="usage_count" fill="#6366f1" name="Uses" radius={[0, 4, 4, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Top posts table */}
            <div className="card overflow-hidden">
                <div className="p-4 border-b border-slate-800">
                    <h2 className="text-sm font-semibold text-slate-300">Top Blog Posts</h2>
                </div>
                <table className="w-full text-sm">
                    <thead>
                        <tr className="border-b border-slate-800">
                            <th className="text-left px-4 py-2.5 text-xs text-slate-500 font-medium">Title</th>
                            <th className="text-right px-4 py-2.5 text-xs text-slate-500 font-medium">Views</th>
                        </tr>
                    </thead>
                    <tbody>
                        {(data?.top_posts || []).map((p, i) => (
                            <tr key={p.slug} className="border-b border-slate-800/50 hover:bg-slate-800/30">
                                <td className="px-4 py-2.5 text-slate-300 truncate max-w-xs">{i + 1}. {p.title}</td>
                                <td className="px-4 py-2.5 text-right text-slate-400">{p.views?.toLocaleString()}</td>
                            </tr>
                        ))}
                        {!data?.top_posts?.length && (
                            <tr>
                                <td colSpan={2} className="px-4 py-6 text-center text-slate-600 text-xs">No posts yet</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    )
}
