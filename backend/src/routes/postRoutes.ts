import { Request, Response, Router } from 'express'
import { getSupabase } from '../config/supabase'
import { protect } from '../middleware/auth'

const router = Router()

const toPost = (row: Record<string, any>) => ({
  ...row,
  _id: row.id,
  coverImage: row.cover_image,
  publishedAt: row.published_at,
  createdAt: row.created_at,
  updatedAt: row.updated_at,
})

router.get('/', async (req: Request, res: Response) => {
  try {
    const page = Math.max(1, Number.parseInt(req.query.page as string) || 1)
    const limit = Math.min(100, Math.max(1, Number.parseInt(req.query.limit as string) || 10))
    const category = req.query.category as string | undefined
    const search = req.query.search as string | undefined
    const supabase = getSupabase()
    let query = supabase.from('posts').select('*', { count: 'exact' })

    if (category && category !== 'All') query = query.eq('category', category)
    if (search) query = query.ilike('title', `%${search}%`)

    const { data, count, error } = await query
      .order('published_at', { ascending: false })
      .range((page - 1) * limit, page * limit - 1)

    if (error) throw error
    const total = count || 0
    return res.json({ posts: (data || []).map(toPost), total, page, totalPages: Math.ceil(total / limit) || 1 })
  } catch {
    return res.status(500).json({ message: 'Error fetching posts' })
  }
})

router.get('/:slug', async (req: Request, res: Response) => {
  try {
    const { data, error } = await getSupabase().from('posts').select('*').eq('slug', req.params.slug).maybeSingle()
    if (error) throw error
    if (!data) return res.status(404).json({ message: 'Post not found' })
    return res.json(toPost(data))
  } catch {
    return res.status(500).json({ message: 'Error fetching post' })
  }
})

router.post('/', protect, async (req: Request, res: Response) => {
  try {
    const { title, excerpt, content, category, author, tags } = req.body
    const slugBase = String(title || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '')
    const { data, error } = await getSupabase().from('posts').insert({
      title, slug: `${slugBase}-${Date.now().toString().slice(-4)}`, excerpt, content,
      category: category || 'Education', author: author || 'Admin', tags: tags || [],
    }).select().single()
    if (error) throw error
    return res.status(201).json(toPost(data))
  } catch {
    return res.status(500).json({ message: 'Error creating post' })
  }
})

router.put('/:id', protect, async (req: Request, res: Response) => {
  try {
    const body = req.body
    const update = {
      title: body.title, excerpt: body.excerpt, content: body.content, category: body.category,
      author: body.author, tags: body.tags, status: body.status, featured: body.featured,
      cover_image: body.coverImage, published_at: body.publishedAt, updated_at: new Date().toISOString(),
    }
    const { data, error } = await getSupabase().from('posts').update(update).eq('id', req.params.id).select().maybeSingle()
    if (error) throw error
    return res.json(data ? toPost(data) : null)
  } catch {
    return res.status(500).json({ message: 'Error updating post' })
  }
})

router.delete('/:id', protect, async (req: Request, res: Response) => {
  try {
    const { error } = await getSupabase().from('posts').delete().eq('id', req.params.id)
    if (error) throw error
    return res.json({ message: 'Post deleted' })
  } catch {
    return res.status(500).json({ message: 'Error deleting post' })
  }
})

export default router
