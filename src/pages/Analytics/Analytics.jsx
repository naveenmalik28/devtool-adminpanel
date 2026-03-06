import { useQuery } from '@tanstack/react-query'
import { adminGetDashboard } from '../../services/api'
import {
    LineChart, Line, BarChart, Bar, XAxis, YAxis,
    CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts'

export default function Analytics() {
    const { data, isLoading } = useQuery({ queryKey: ['dashboard'], queryFn: adminGetDashboard })

    return (
        <div>
            <h1 className="text-2xl font-bold text-white mb-6">📈 Analytics</h1>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                {[
                    { label: '30-Day Views', value: data?.total_views_30d, color: 'text-blue-400' },
                    { label: '7-Day Views', value: data?.total_views_7d, color: 'text-indigo-400' },
                    { label: 'Total Posts', value: data?.total_posts, color: 'text-emerald-400' },
                    { label: 'Active Tools', value: data?.total_tools, color: 'text-amber-400' },
                ].map(({ label, value, color }) => (
                    <div key={label} className="stat-card">
                        <p className="text-xs text-slate-500">{label}</p>
                        <p className={`text-3xl font-bold ${color}`}>{isLoading ? '…' : (value?.toLocaleString() ?? '—')}</p>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="card p-5">
                    <h2 className="text-sm font-semibold text-slate-300 mb-4">Daily Views (Last 7 Days)</h2>
                    <ResponsiveContainer width="100%" height={220}>
                        <LineChart data={data?.daily_views || []}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                            <XAxis dataKey="day" tick={{ fontSize: 10, fill: '#64748b' }} />
                            <YAxis tick={{ fontSize: 10, fill: '#64748b' }} />
                            <Tooltip contentStyle={{ background: '#0f172a', border: '1px solid #1e293b', borderRadius: 8 }} />
                            <Line type="monotone" dataKey="count" stroke="#6366f1" strokeWidth={2} dot={false} name="Views" />
                        </LineChart>
                    </ResponsiveContainer>
                </div>

                <div className="card p-5">
                    <h2 className="text-sm font-semibold text-slate-300 mb-4">Top 10 Tools</h2>
                    <div className="space-y-2">
                        {(data?.top_tools || []).slice(0, 10).map((tool, i) => (
                            <div key={tool.slug} className="flex items-center gap-3">
                                <span className="text-xs text-slate-600 w-4">{i + 1}</span>
                                <div className="flex-1 bg-slate-800 rounded-full h-2 overflow-hidden">
                                    <div
                                        className="h-full bg-indigo-500 rounded-full"
                                        style={{ width: `${Math.min(100, ((tool.usage_count || 0) / (data.top_tools[0]?.usage_count || 1)) * 100)}%` }}
                                    />
                                </div>
                                <span className="text-xs text-slate-400 truncate max-w-[120px]">{tool.name}</span>
                                <span className="text-xs text-slate-500 ml-auto">{tool.usage_count}</span>
                            </div>
                        ))}
                        {!data?.top_tools?.length && <p className="text-xs text-slate-600 text-center py-4">No data yet</p>}
                    </div>
                </div>
            </div>
        </div>
    )
}
