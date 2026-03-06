import { Routes, Route, Navigate } from 'react-router-dom'
import ProtectedRoute from './components/ProtectedRoute'
import Sidebar from './components/Sidebar'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import PostsList from './pages/Posts/PostsList'
import PostEditor from './pages/Posts/PostEditor'
import ToolsList from './pages/Tools/ToolsList'
import AffiliatesList from './pages/Affiliates/AffiliatesList'
import Analytics from './pages/Analytics/Analytics'
import Settings from './pages/Settings/Settings'

function AdminLayout({ children }) {
    return (
        <div className="flex min-h-screen">
            <Sidebar />
            <main className="flex-1 overflow-auto bg-slate-950 p-8">{children}</main>
        </div>
    )
}

export default function App() {
    return (
        <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/*" element={
                <ProtectedRoute>
                    <AdminLayout>
                        <Routes>
                            <Route path="/" element={<Dashboard />} />
                            <Route path="/posts" element={<PostsList />} />
                            <Route path="/posts/new" element={<PostEditor />} />
                            <Route path="/posts/:slug" element={<PostEditor />} />
                            <Route path="/tools" element={<ToolsList />} />
                            <Route path="/affiliates" element={<AffiliatesList />} />
                            <Route path="/analytics" element={<Analytics />} />
                            <Route path="/settings" element={<Settings />} />
                            <Route path="*" element={<Navigate to="/" />} />
                        </Routes>
                    </AdminLayout>
                </ProtectedRoute>
            } />
        </Routes>
    )
}
