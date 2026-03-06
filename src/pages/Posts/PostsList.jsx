import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { adminGetPosts, adminDeletePost, adminUpdatePost } from '../../services/api'

export default function PostsList() {
    const qc = useQueryClient()
    const [filter, setFilter] = useState('all')
    const { data, isLoading } = useQuery({ queryKey: ['admin-posts'], queryFn: adminGetPosts })
    const posts = data?.results || data || []

    const deleteMut = useMutation({
        mutationFn: adminDeletePost,
        onSuccess: () => qc.invalidateQueries(['admin-posts']),
    })

    const toggleStatus = useMutation({
        mutationFn: ({ slug, status }) => adminUpdatePost(slug, { status }),
        onSuccess: () => qc.invalidateQueries(['admin-posts']),
    })

    const filtered = filter === 'all' ? posts : posts.filter(p => p.status === filter)

    return (
        <div>
            <div className="flex items-center justify-between mb-6">
                <h1 className="text-2xl font-bold text-white">📝 Blog Posts</h1>
                <Link to="/posts/new" className="btn-primary">＋ New Post</Link>
            </div>

            {/* Filter tabs */}
            <div className="flex gap-2 mb-5">
                {['all', 'published', 'draft'].map(s => (
                    <button
                        key={s}
                        onClick={() => setFilter(s)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition-colors ${filter === s ? 'bg-blue-900/60 text-blue-300' : 'text-slate-400 hover:text-white bg-slate-800'
                            }`}
                    >
                        {s}
                    </button>
                ))}
            </div>

            <div className="card overflow-hidden">
                <table className="w-full text-sm">
                    <thead>
                        <tr className="border-b border-slate-800">
                            <th className="text-left px-4 py-3 text-xs text-slate-500 font-medium">Title</th>
                            <th className="text-left px-4 py-3 text-xs text-slate-500 font-medium hidden md:table-cell">Category</th>
                            <th className="text-left px-4 py-3 text-xs text-slate-500 font-medium">Status</th>
                            <th className="text-right px-4 py-3 text-xs text-slate-500 font-medium">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {isLoading ? (
                            <tr><td colSpan={4} className="px-4 py-8 text-center text-slate-500 text-xs">Loading…</td></tr>
                        ) : filtered.length === 0 ? (
                            <tr><td colSpan={4} className="px-4 py-8 text-center text-slate-600 text-xs">No posts found. Create your first post.</td></tr>
                        ) : filtered.map(post => (
                            <tr key={post.slug} className="border-b border-slate-800/60 hover:bg-slate-800/30">
                                <td className="px-4 py-3">
                                    <div className="font-medium text-slate-200 truncate max-w-[250px]">{post.title}</div>
                                    <div className="text-xs text-slate-500">{post.views} views</div>
                                </td>
                                <td className="px-4 py-3 text-slate-400 hidden md:table-cell">{post.category?.name || '—'}</td>
                                <td className="px-4 py-3">
                                    <button
                                        onClick={() => toggleStatus.mutate({ slug: post.slug, status: post.status === 'published' ? 'draft' : 'published' })}
                                        className={`text-xs px-2 py-0.5 rounded-full border transition-colors cursor-pointer ${post.status === 'published'
                                                ? 'bg-emerald-900/40 text-emerald-400 border-emerald-800/40 hover:bg-red-900/30 hover:text-red-400 hover:border-red-800/40'
                                                : 'bg-slate-700/40 text-slate-400 border-slate-700 hover:bg-emerald-900/30 hover:text-emerald-400'
                                            }`}
                                    >
                                        {post.status}
                                    </button>
                                </td>
                                <td className="px-4 py-3 text-right">
                                    <div className="flex gap-2 justify-end">
                                        <Link to={`/posts/${post.slug}`} className="btn-ghost text-xs py-1 px-2">Edit</Link>
                                        <button
                                            onClick={() => window.confirm('Delete this post?') && deleteMut.mutate(post.slug)}
                                            className="btn-danger text-xs py-1 px-2"
                                        >
                                            Del
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}
