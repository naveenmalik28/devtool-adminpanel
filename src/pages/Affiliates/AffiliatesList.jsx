import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { adminGetAffiliates, adminCreateAffiliate, adminDeleteAffiliate, adminGetAffiliateStats } from '../../services/api'

function AddAffiliateForm({ onSuccess }) {
    const [form, setForm] = useState({ name: '', company: '', url: '', short_code: '', commission: '' })
    const qc = useQueryClient()
    const createMut = useMutation({
        mutationFn: adminCreateAffiliate,
        onSuccess: () => { qc.invalidateQueries(['admin-affiliates']); onSuccess() },
    })

    return (
        <div className="card p-5 mb-6">
            <h2 className="text-sm font-semibold text-slate-300 mb-4">+ Add Affiliate Link</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-3">
                {[
                    { field: 'name', placeholder: 'Hostinger Affiliate' },
                    { field: 'company', placeholder: 'Hostinger' },
                    { field: 'short_code', placeholder: 'hostinger' },
                    { field: 'commission', placeholder: '60% per sale' },
                    { field: 'url', placeholder: 'https://hostinger.com/?ref=xxx' },
                ].map(({ field, placeholder }) => (
                    <input
                        key={field}
                        className="input text-xs"
                        placeholder={placeholder}
                        value={form[field]}
                        onChange={e => setForm({ ...form, [field]: e.target.value })}
                    />
                ))}
            </div>
            <button
                onClick={() => createMut.mutate(form)}
                disabled={createMut.isPending}
                className="btn-primary text-xs"
            >
                {createMut.isPending ? 'Adding…' : '+ Add Link'}
            </button>
            {createMut.isError && <p className="text-red-400 text-xs mt-2">Error adding link. Check all fields.</p>}
        </div>
    )
}

export default function AffiliatesList() {
    const qc = useQueryClient()
    const [showForm, setShowForm] = useState(false)
    const { data } = useQuery({ queryKey: ['admin-affiliates'], queryFn: adminGetAffiliates })
    const { data: stats } = useQuery({ queryKey: ['affiliate-stats'], queryFn: adminGetAffiliateStats })
    const links = data?.results || data || []

    const deleteMut = useMutation({
        mutationFn: adminDeleteAffiliate,
        onSuccess: () => qc.invalidateQueries(['admin-affiliates']),
    })

    return (
        <div>
            <div className="flex items-center justify-between mb-6">
                <h1 className="text-2xl font-bold text-white">💰 Affiliate Manager</h1>
                <button onClick={() => setShowForm(!showForm)} className="btn-primary text-sm">
                    {showForm ? 'Cancel' : '+ New Link'}
                </button>
            </div>

            {showForm && <AddAffiliateForm onSuccess={() => setShowForm(false)} />}

            {/* Click stats overview */}
            {stats && stats.length > 0 && (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
                    {stats.slice(0, 4).map(s => (
                        <div key={s.short_code} className="stat-card">
                            <p className="text-xs text-slate-500">{s.name}</p>
                            <p className="text-2xl font-bold text-amber-400">{s.total_clicks}</p>
                            <p className="text-xs text-slate-600">total clicks</p>
                        </div>
                    ))}
                </div>
            )}

            <div className="card overflow-hidden">
                <table className="w-full text-sm">
                    <thead>
                        <tr className="border-b border-slate-800">
                            <th className="text-left px-4 py-3 text-xs text-slate-500 font-medium">Name / Code</th>
                            <th className="text-left px-4 py-3 text-xs text-slate-500 font-medium hidden md:table-cell">Commission</th>
                            <th className="text-right px-4 py-3 text-xs text-slate-500 font-medium">Clicks</th>
                            <th className="text-right px-4 py-3 text-xs text-slate-500 font-medium">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {links.length === 0 ? (
                            <tr><td colSpan={4} className="px-4 py-8 text-center text-slate-600 text-xs">No affiliate links. Add your first link above.</td></tr>
                        ) : links.map(link => (
                            <tr key={link.short_code} className="border-b border-slate-800/60 hover:bg-slate-800/30">
                                <td className="px-4 py-3">
                                    <div className="font-medium text-slate-200">{link.name}</div>
                                    <code className="text-xs text-slate-500 font-mono">/go/{link.short_code}</code>
                                </td>
                                <td className="px-4 py-3 text-amber-400 text-xs hidden md:table-cell">{link.commission}</td>
                                <td className="px-4 py-3 text-right text-slate-300 font-semibold">{link.click_count}</td>
                                <td className="px-4 py-3 text-right">
                                    <button
                                        onClick={() => window.confirm('Delete this affiliate link?') && deleteMut.mutate(link.short_code)}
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
        </div>
    )
}
