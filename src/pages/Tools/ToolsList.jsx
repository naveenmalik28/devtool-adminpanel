import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { adminGetTools, adminDeleteTool } from '../../services/api'
import { Link } from 'react-router-dom'

export default function ToolsList() {
    const qc = useQueryClient()
    const { data, isLoading } = useQuery({ queryKey: ['admin-tools'], queryFn: adminGetTools })
    const tools = data?.results || data || []

    const deleteMut = useMutation({
        mutationFn: adminDeleteTool,
        onSuccess: () => qc.invalidateQueries(['admin-tools']),
    })

    return (
        <div>
            <div className="flex items-center justify-between mb-6">
                <h1 className="text-2xl font-bold text-white">🔧 Tools Manager</h1>
                <p className="text-xs text-slate-500">Add tools via Django Admin panel → /django-admin/</p>
            </div>

            <div className="card overflow-hidden">
                <table className="w-full text-sm">
                    <thead>
                        <tr className="border-b border-slate-800">
                            <th className="text-left px-4 py-3 text-xs text-slate-500 font-medium">Tool</th>
                            <th className="text-left px-4 py-3 text-xs text-slate-500 font-medium hidden md:table-cell">Category</th>
                            <th className="text-left px-4 py-3 text-xs text-slate-500 font-medium">Status</th>
                            <th className="text-right px-4 py-3 text-xs text-slate-500 font-medium">Uses</th>
                            <th className="text-right px-4 py-3 text-xs text-slate-500 font-medium">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {isLoading ? (
                            <tr><td colSpan={5} className="px-4 py-8 text-center text-slate-500 text-xs">Loading…</td></tr>
                        ) : tools.length === 0 ? (
                            <tr><td colSpan={5} className="px-4 py-8 text-center text-slate-600 text-xs">
                                No tools yet. Add tools via{' '}
                                <a href="/django-admin/" className="text-blue-400 hover:underline">/django-admin/</a>
                            </td></tr>
                        ) : tools.map(tool => (
                            <tr key={tool.slug} className="border-b border-slate-800/60 hover:bg-slate-800/30">
                                <td className="px-4 py-3">
                                    <div className="font-medium text-slate-200">{tool.name}</div>
                                    <div className="text-xs text-slate-500 font-mono">{tool.slug}</div>
                                </td>
                                <td className="px-4 py-3 text-slate-400 hidden md:table-cell">{tool.category?.name || '—'}</td>
                                <td className="px-4 py-3">
                                    <span className={`text-xs px-2 py-0.5 rounded-full border ${tool.is_active
                                            ? 'bg-emerald-900/40 text-emerald-400 border-emerald-800/40'
                                            : 'bg-slate-700/40 text-slate-500 border-slate-700'
                                        }`}>
                                        {tool.is_active ? 'Active' : 'Inactive'}
                                    </span>
                                    {tool.is_premium && (
                                        <span className="ml-1 text-xs px-2 py-0.5 rounded-full border bg-amber-900/40 text-amber-400 border-amber-800/40">PRO</span>
                                    )}
                                </td>
                                <td className="px-4 py-3 text-right text-slate-400">{tool.usage_count?.toLocaleString()}</td>
                                <td className="px-4 py-3 text-right">
                                    <button
                                        onClick={() => window.confirm('Delete this tool?') && deleteMut.mutate(tool.slug)}
                                        className="btn-danger text-xs py-1 px-2"
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <div className="mt-4 card p-4 text-center">
                <p className="text-xs text-slate-500">
                    To add/edit tools and categories, use the{' '}
                    <a href="/django-admin/" target="_blank" className="text-blue-400 hover:underline">Django Admin</a>
                    {' '}panel.
                </p>
            </div>
        </div>
    )
}
