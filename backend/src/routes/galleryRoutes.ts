import { Router, Request, Response } from 'express'
import Gallery from '../models/Gallery'
import { protect } from '../middleware/auth'

const router = Router()

// Helper: Convert Google Drive share URL to direct image URL
function convertDriveUrl(url: string): string {
  const match = url.match(/\/file\/d\/([^/]+)/)
  if (match) {
    return `https://drive.google.com/uc?export=view&id=${match[1]}`
  }
  return url
}

// Helper: Extract YouTube video ID from various URL formats
function extractYoutubeId(url: string): string | null {
  const patterns = [
    /(?:youtube\.com\/(?:watch\?v=|embed\/|v\/))([\w-]+)/,
    /(?:youtu\.be\/)([\w-]+)/,
  ]
  for (const pattern of patterns) {
    const match = url.match(pattern)
    if (match) return match[1]
  }
  return null
}

// GET /api/gallery - Public: fetch gallery items
router.get('/', async (req: Request, res: Response) => {
  try {
    const { type, tag, category } = req.query
    const query: any = {}

    if (type && (type === 'image' || type === 'video')) {
      query.type = type
    }
    if (category) {
      query.category = category
    }
    if (tag) {
      const tags = (tag as string).split(',').map(t => t.trim())
      query.tags = { $in: tags }
    }

    const items = await Gallery.find(query)
      .sort({ createdAt: -1 })
      .catch(() => [])

    return res.json(items)
  } catch (err) {
    return res.status(500).json({ message: 'Error fetching gallery items' })
  }
})

// GET /api/gallery/tags - Public: get all unique tags
router.get('/tags', async (req: Request, res: Response) => {
  try {
    const items = await Gallery.find({}, { tags: 1 }).catch(() => [])
    const tagSet = new Set<string>()
    items.forEach((item: any) => {
      if (item.tags && Array.isArray(item.tags)) {
        item.tags.forEach((tag: string) => tagSet.add(tag))
      }
    })
    return res.json(Array.from(tagSet).sort())
  } catch (err) {
    return res.status(500).json({ message: 'Error fetching tags' })
  }
})

// GET /api/gallery/categories - Public: get all unique categories
router.get('/categories', async (req: Request, res: Response) => {
  try {
    const categories = await Gallery.distinct('category').catch(() => [])
    return res.json(categories)
  } catch (err) {
    return res.status(500).json({ message: 'Error fetching categories' })
  }
})

// POST /api/gallery - Protected: add gallery item
router.post('/', protect, async (req: Request, res: Response) => {
  try {
    const { type, url, title, caption, category, tags } = req.body

    const itemType = type === 'video' ? 'video' : 'image'
    let youtubeVideoId = ''
    let finalUrl = url

    if (itemType === 'video') {
      const id = extractYoutubeId(url)
      if (!id) {
        return res.status(400).json({ message: 'Invalid YouTube URL' })
      }
      youtubeVideoId = id
      finalUrl = `https://www.youtube.com/watch?v=${id}`
    } else {
      finalUrl = convertDriveUrl(url)
    }

    const newItem = new Gallery({
      type: itemType,
      url: finalUrl,
      title: title || 'Untitled',
      caption: caption || '',
      category: category || 'General',
      tags: tags || [],
      youtubeVideoId,
    })

    const saved = await newItem.save()
    return res.status(201).json(saved)
  } catch (err) {
    return res.status(500).json({ message: 'Error creating gallery item' })
  }
})

// DELETE /api/gallery/:id - Protected: delete gallery item
router.delete('/:id', protect, async (req: Request, res: Response) => {
  try {
    await Gallery.findByIdAndDelete(req.params.id)
    return res.json({ message: 'Gallery item deleted' })
  } catch (err) {
    return res.status(500).json({ message: 'Error deleting gallery item' })
  }
})

export default router
