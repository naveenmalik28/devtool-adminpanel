import { NavLink, useNavigate } from 'react-router-dom'

const navItems = [
    { to: '/', icon: '📊', label: 'Dashboard' },
    { to: '/posts', icon: '📝', label: 'Blog Posts' },
    { to: '/tools', icon: '🔧', label: 'Tools' },
    { to: '/affiliates', icon: '💰', label: 'Affiliates' },
    { to: '/analytics', icon: '📈', label: 'Analytics' },
    { to: '/settings', icon: '⚙️', label: 'Settings' },
]

export default function Sidebar() {
    const navigate = useNavigate()

    const handleLogout = () => {
        localStorage.removeItem('access_token')
        localStorage.removeItem('refresh_token')
        navigate('/login')
    }

    return (
        <aside className="w-60 shrink-0 bg-slate-900 border-r border-slate-800 flex flex-col h-screen sticky top-0">
            {/* Logo */}
            <div className="p-5 border-b border-slate-800">
                <div className="flex items-center gap-2">
                    <span className="text-xl">⚡</span>
                    <span className="font-bold text-white">DevToolsHub</span>
                </div>
                <p className="text-xs text-slate-500 mt-0.5">Admin Panel</p>
            </div>

            {/* Nav */}
            <nav className="flex-1 p-3 space-y-0.5 overflow-y-auto">
                {navItems.map(({ to, icon, label }) => (
                    <NavLink
                        key={to}
                        to={to}
                        end={to === '/'}
                        className={({ isActive }) =>
                            `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${isActive
                                ? 'bg-blue-900/50 text-blue-300'
                                : 'text-slate-400 hover:text-white hover:bg-slate-800'
                            }`
                        }
                    >
                        <span>{icon}</span>
                        <span>{label}</span>
                    </NavLink>
                ))}
            </nav>

            {/* Footer */}
            <div className="p-3 border-t border-slate-800">
                <a
                    href="/"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs text-slate-500 hover:text-white hover:bg-slate-800 transition-colors"
                >
                    🌐 View Site
                </a>
                <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs text-red-400 hover:text-red-300 hover:bg-red-900/20 transition-colors mt-0.5"
                >
                    🚪 Logout
                </button>
            </div>
        </aside>
    )
}
