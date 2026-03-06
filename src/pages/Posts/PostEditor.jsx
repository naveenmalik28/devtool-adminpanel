import { useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { adminGetPost, adminCreatePost, adminUpdatePost, adminGetBlogCategories } from '../../services/api'

const schema = yup.object({
    title: yup.string().required(),
    slug: yup.string().required(),
    excerpt: yup.string().required(),
    content: yup.string().required(),
    meta_title: yup.string().max(70),
    meta_desc: yup.string().max(160),
    status: yup.string().oneOf(['draft', 'published']),
})

export default function PostEditor() {
    const { slug } = useParams()
    const navigate = useNavigate()
    const qc = useQueryClient()
    const isEditing = Boolean(slug)

    const { data: post } = useQuery({
        queryKey: ['admin-post', slug],
        queryFn: () => adminGetPost(slug),
        enabled: isEditing,
    })

    const { data: catData } = useQuery({ queryKey: ['blog-cats'], queryFn: adminGetBlogCategories })
    const categories = catData?.results || catData || []

    const { register, handleSubmit, reset, watch, setValue, formState: { errors } } = useForm({
        resolver: yupResolver(schema),
        defaultValues: { status: 'draft' },
    })

    // Auto-generate slug from title
    const title = watch('title')
    useEffect(() => {
        if (!isEditing && title) {
            setValue('slug', title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''))
        }
    }, [title, isEditing, setValue])

    useEffect(() => {
        if (post) reset({ ...post, category: post.category?.id })
    }, [post, reset])

    const saveMut = useMutation({
        mutationFn: (data) => isEditing ? adminUpdatePost(slug, data) : adminCreatePost(data),
        onSuccess: () => {
            qc.invalidateQueries(['admin-posts'])
            navigate('/posts')
        },
    })

    const onSubmit = (data) => saveMut.mutate(data)

    return (
        <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-6">
                <button onClick={() => navigate('/posts')} className="btn-ghost text-xs">← Back</button>
                <h1 className="text-2xl font-bold text-white">{isEditing ? 'Edit Post' : '✍️ New Post'}</h1>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                <div className="card p-6 space-y-4">
                    <div>
                        <label className="label">Title *</label>
                        <input className="input" placeholder="Post title…" {...register('title')} />
                        {errors.title && <p className="text-red-400 text-xs mt-1">{errors.title.message}</p>}
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="label">Slug *</label>
                            <input className="input font-mono text-xs" placeholder="post-slug" {...register('slug')} />
                        </div>
                        <div>
                            <label className="label">Status</label>
                            <select className="input" {...register('status')}>
                                <option value="draft">Draft</option>
                                <option value="published">Published</option>
                            </select>
                        </div>
                    </div>

                    <div>
                        <label className="label">Category</label>
                        <select className="input" {...register('category')}>
                            <option value="">— None —</option>
                            {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                        </select>
                    </div>

                    <div>
                        <label className="label">Excerpt *</label>
                        <textarea className="input" rows={2} placeholder="Short summary for cards and SEO…" {...register('excerpt')} />
                        {errors.excerpt && <p className="text-red-400 text-xs mt-1">{errors.excerpt.message}</p>}
                    </div>
                </div>

                {/* Content */}
                <div className="card p-6">
                    <label className="label">Content * (HTML or Markdown)</label>
                    <textarea
                        className="input font-mono text-xs leading-relaxed"
                        rows={16}
                        placeholder="<h2>Introduction</h2><p>Your content here...</p>"
                        {...register('content')}
                    />
                    {errors.content && <p className="text-red-400 text-xs mt-1">{errors.content.message}</p>}
                </div>

                {/* SEO */}
                <div className="card p-6 space-y-4">
                    <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">SEO</h3>
                    <div>
                        <label className="label">Meta Title (max 70 chars)</label>
                        <input className="input" {...register('meta_title')} />
                    </div>
                    <div>
                        <label className="label">Meta Description (max 160 chars)</label>
                        <textarea className="input" rows={2} {...register('meta_desc')} />
                    </div>
                </div>

                {saveMut.isError && (
                    <div className="text-red-400 text-sm bg-red-900/20 border border-red-800/40 rounded-lg px-4 py-2">
                        Error saving post. Check your input and try again.
                    </div>
                )}

                <div className="flex gap-3">
                    <button type="submit" disabled={saveMut.isPending} className="btn-primary px-8">
                        {saveMut.isPending ? 'Saving…' : isEditing ? 'Update Post' : 'Create Post'}
                    </button>
                    <button type="button" onClick={() => navigate('/posts')} className="btn-ghost">Cancel</button>
                </div>
            </form>
        </div>
    )
}
