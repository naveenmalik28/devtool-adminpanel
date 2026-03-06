import axios from 'axios'

const api = axios.create({
    baseURL: '/api',
    headers: { 'Content-Type': 'application/json' },
})

// Attach JWT to every request
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('access_token')
    if (token) config.headers.Authorization = `Bearer ${token}`
    return config
})

// Auto-refresh on 401
api.interceptors.response.use(
    (res) => res,
    async (error) => {
        const original = error.config
        if (error.response?.status === 401 && !original._retry) {
            original._retry = true
            const refresh = localStorage.getItem('refresh_token')
            if (refresh) {
                try {
                    const { data } = await axios.post('/api/auth/refresh/', { refresh })
                    localStorage.setItem('access_token', data.access)
                    original.headers.Authorization = `Bearer ${data.access}`
                    return api(original)
                } catch {
                    localStorage.removeItem('access_token')
                    localStorage.removeItem('refresh_token')
                    window.location.href = '/login'
                }
            } else {
                window.location.href = '/login'
            }
        }
        return Promise.reject(error)
    }
)

export default api

// ─── Auth helpers ────────────────────────────────────────────────────────────
export const login = (data) => api.post('/auth/login/', data)
export const getMe = () => api.get('/auth/me/').then(r => r.data)

// ─── Tools ───────────────────────────────────────────────────────────────────
export const adminGetTools = (params) => api.get('/tools/', { params }).then(r => r.data)
export const adminCreateTool = (data) => api.post('/tools/', data)
export const adminUpdateTool = (slug, data) => api.put(`/tools/${slug}/`, data)
export const adminDeleteTool = (slug) => api.delete(`/tools/${slug}/`)
export const adminGetCategories = () => api.get('/tools/categories/').then(r => r.data)

// ─── Blog ─────────────────────────────────────────────────────────────────────
export const adminGetPosts = (params) => api.get('/blog/posts/', { params }).then(r => r.data)
export const adminGetPost = (slug) => api.get(`/blog/posts/${slug}/`).then(r => r.data)
export const adminCreatePost = (data) => api.post('/blog/posts/', data)
export const adminUpdatePost = (slug, data) => api.patch(`/blog/posts/${slug}/`, data)
export const adminDeletePost = (slug) => api.delete(`/blog/posts/${slug}/`)
export const adminGetBlogCategories = () => api.get('/blog/categories/').then(r => r.data)

// ─── Affiliates ───────────────────────────────────────────────────────────────
export const adminGetAffiliates = () => api.get('/affiliates/links/').then(r => r.data)
export const adminCreateAffiliate = (data) => api.post('/affiliates/links/', data)
export const adminDeleteAffiliate = (code) => api.delete(`/affiliates/links/${code}/`)
export const adminGetAffiliateStats = () => api.get('/affiliates/links/stats/').then(r => r.data)

// ─── Analytics ────────────────────────────────────────────────────────────────
export const adminGetDashboard = () => api.get('/analytics/dashboard/').then(r => r.data)
