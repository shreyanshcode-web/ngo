import { Router, Request, Response } from 'express'
import Post from '../models/Post'
import { protect } from '../middleware/auth'

const router = Router()

// GET /api/posts - Get paginated/filtered posts
router.get('/', async (req: Request, res: Response) => {
  try {
    const page = parseInt(req.query.page as string) || 1
    const limit = parseInt(req.query.limit as string) || 10
    const category = req.query.category as string
    const search = req.query.search as string

    const query: any = {}
    if (category && category !== 'All') query.category = category
    if (search) query.title = { $regex: search, $options: 'i' }

    const total = await Post.countDocuments(query).catch(() => 0)
    const posts = await Post.find(query)
      .sort({ publishedAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .catch(() => [])

    return res.json({ posts, total, page, totalPages: Math.ceil(total / limit) || 1 })
  } catch (err) {
    return res.status(500).json({ message: 'Error fetching posts' })
  }
})

// GET /api/posts/:slug - Get single post
router.get('/:slug', async (req: Request, res: Response) => {
  try {
    const post = await Post.findOne({ slug: req.params.slug }).catch(() => null)
    if (!post) return res.status(404).json({ message: 'Post not found' })
    return res.json(post)
  } catch (err) {
    return res.status(500).json({ message: 'Error fetching post' })
  }
})

// POST /api/posts - Create post (Protected)
router.post('/', protect, async (req: Request, res: Response) => {
  try {
    const { title, excerpt, content, category, author, tags } = req.body
    const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '')

    const newPost = new Post({
      title,
      slug: `${slug}-${Date.now().toString().slice(-4)}`,
      excerpt,
      content,
      category: category || 'Education',
      author: author || 'Admin',
      tags: tags || [],
    })

    const saved = await newPost.save()
    return res.status(201).json(saved)
  } catch (err) {
    return res.status(500).json({ message: 'Error creating post' })
  }
})

// PUT /api/posts/:id - Update post (Protected)
router.put('/:id', protect, async (req: Request, res: Response) => {
  try {
    const updated = await Post.findByIdAndUpdate(req.params.id, req.body, { new: true })
    return res.json(updated)
  } catch (err) {
    return res.status(500).json({ message: 'Error updating post' })
  }
})

// DELETE /api/posts/:id - Delete post (Protected)
router.delete('/:id', protect, async (req: Request, res: Response) => {
  try {
    await Post.findByIdAndDelete(req.params.id)
    return res.json({ message: 'Post deleted' })
  } catch (err) {
    return res.status(500).json({ message: 'Error deleting post' })
  }
})

export default router
