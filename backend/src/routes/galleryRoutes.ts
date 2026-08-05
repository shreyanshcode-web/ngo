import { Request, Response, Router } from 'express'
import { getSupabase } from '../config/supabase'
import { protect } from '../middleware/auth'

const router = Router()
const toGallery = (row: Record<string, any>) => ({ ...row, _id: row.id, publicId: row.public_id, youtubeVideoId: row.youtube_video_id, createdAt: row.created_at, updatedAt: row.updated_at })

function convertDriveUrl(url: string) {
  const match = url.match(/\/file\/d\/([^/]+)/)
  return match ? `https://drive.google.com/uc?export=view&id=${match[1]}` : url
}
function extractYoutubeId(url: string) {
  return url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|v\/)|youtu\.be\/)([\w-]+)/)?.[1] || null
}

router.get('/', async (req: Request, res: Response) => {
  try {
    const { type, tag, category } = req.query
    let query = getSupabase().from('gallery').select('*')
    if (type === 'image' || type === 'video') query = query.eq('type', type)
    if (category) query = query.eq('category', category as string)
    if (tag) query = query.overlaps('tags', (tag as string).split(',').map((value) => value.trim()))
    const { data, error } = await query.order('created_at', { ascending: false })
    if (error) throw error
    return res.json((data || []).map(toGallery))
  } catch { return res.status(500).json({ message: 'Error fetching gallery items' }) }
})

router.get('/tags', async (_req, res) => {
  try {
    const { data, error } = await getSupabase().from('gallery').select('tags')
    if (error) throw error
    return res.json([...new Set((data || []).flatMap((item: any) => item.tags || []))].sort())
  } catch { return res.status(500).json({ message: 'Error fetching tags' }) }
})

router.get('/categories', async (_req, res) => {
  try {
    const { data, error } = await getSupabase().from('gallery').select('category')
    if (error) throw error
    return res.json([...new Set((data || []).map((item: any) => item.category))].sort())
  } catch { return res.status(500).json({ message: 'Error fetching categories' }) }
})

router.post('/', protect, async (req, res) => {
  try {
    const { type, url, title, caption, category, tags } = req.body
    const itemType = type === 'video' ? 'video' : 'image'
    const youtubeVideoId = itemType === 'video' ? extractYoutubeId(url) : ''
    if (itemType === 'video' && !youtubeVideoId) return res.status(400).json({ message: 'Invalid YouTube URL' })
    const { data, error } = await getSupabase().from('gallery').insert({
      type: itemType, url: itemType === 'video' ? `https://www.youtube.com/watch?v=${youtubeVideoId}` : convertDriveUrl(url),
      title: title || 'Untitled', caption: caption || '', category: category || 'General', tags: tags || [], youtube_video_id: youtubeVideoId,
    }).select().single()
    if (error) throw error
    return res.status(201).json(toGallery(data))
  } catch { return res.status(500).json({ message: 'Error creating gallery item' }) }
})

router.delete('/:id', protect, async (req, res) => {
  try {
    const { error } = await getSupabase().from('gallery').delete().eq('id', req.params.id)
    if (error) throw error
    return res.json({ message: 'Gallery item deleted' })
  } catch { return res.status(500).json({ message: 'Error deleting gallery item' }) }
})

export default router
