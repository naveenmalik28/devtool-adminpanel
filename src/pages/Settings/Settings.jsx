import { useState } from 'react'

export default function Settings() {
    const [saved, setSaved] = useState(false)
    const [form, setForm] = useState({
        site_name: 'DevToolsHub',
        site_description: 'Free online developer tools and tech reviews',
        adsense_client: 'ca-pub-XXXXXXXXXX',
        adsense_slot: 'XXXXXXXXXX',
        twitter_handle: '@DevToolsHub',
        contact_email: 'hello@devtoolshub.com',
    })

    const handleSave = (e) => {
        e.preventDefault()
        // In production, save to backend /api/settings/ endpoint
        setSaved(true)
        setTimeout(() => setSaved(false), 3000)
    }

    return (
        <div className="max-w-2xl">
            <h1 className="text-2xl font-bold text-white mb-6">⚙️ Settings</h1>

            <form onSubmit={handleSave} className="space-y-5">
                <div className="card p-6 space-y-4">
                    <h2 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Site Identity</h2>
                    <div>
                        <label className="label">Site Name</label>
                        <input className="input" value={form.site_name} onChange={e => setForm({ ...form, site_name: e.target.value })} />
                    </div>
                    <div>
                        <label className="label">Default Meta Description</label>
                        <textarea className="input" rows={2} value={form.site_description} onChange={e => setForm({ ...form, site_description: e.target.value })} />
                    </div>
                    <div>
                        <label className="label">Contact Email</label>
                        <input className="input" type="email" value={form.contact_email} onChange={e => setForm({ ...form, contact_email: e.target.value })} />
                    </div>
                    <div>
                        <label className="label">Twitter Handle</label>
                        <input className="input" value={form.twitter_handle} onChange={e => setForm({ ...form, twitter_handle: e.target.value })} />
                    </div>
                </div>

                <div className="card p-6 space-y-4">
                    <h2 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Google AdSense</h2>
                    <div>
                        <label className="label">Publisher ID (data-ad-client)</label>
                        <input className="input font-mono text-xs" value={form.adsense_client} onChange={e => setForm({ ...form, adsense_client: e.target.value })} />
                    </div>
                    <div>
                        <label className="label">Default Ad Slot (data-ad-slot)</label>
                        <input className="input font-mono text-xs" value={form.adsense_slot} onChange={e => setForm({ ...form, adsense_slot: e.target.value })} />
                    </div>
                    <p className="text-xs text-slate-600">
                        These values are read from <code className="font-mono text-slate-500">VITE_ADSENSE_CLIENT</code> and{' '}
                        <code className="font-mono text-slate-500">VITE_ADSENSE_SLOT</code> in your <code className="font-mono text-slate-500">.env</code> file for production.
                    </p>
                </div>

                <div className="flex items-center gap-3">
                    <button type="submit" className="btn-primary">Save Settings</button>
                    {saved && <span className="text-xs text-emerald-400">✓ Settings saved!</span>}
                </div>
            </form>
        </div>
    )
}
