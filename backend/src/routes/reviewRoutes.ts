import { Request, Response, Router } from 'express'
import { getSupabase } from '../config/supabase'

const router = Router()

const toReview = (row: Record<string, unknown>) => ({
  _id: row.id,
  name: row.name,
  location: row.location,
  rating: row.rating,
  message: row.message,
  createdAt: row.created_at,
})

router.get('/', async (_req: Request, res: Response) => {
  try {
    const { data, error } = await getSupabase()
      .from('reviews')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) throw error
    return res.json((data || []).map(toReview))
  } catch (error) {
    console.error('Unable to load reviews from Supabase:', error)
    return res.status(500).json({ message: 'Unable to load reviews' })
  }
})

router.post('/', async (req: Request, res: Response) => {
  const name = typeof req.body.name === 'string' ? req.body.name.trim() : ''
  const location = typeof req.body.location === 'string' ? req.body.location.trim() : ''
  const message = typeof req.body.message === 'string' ? req.body.message.trim() : ''
  const rating = Number(req.body.rating)

  if (name.length < 2 || name.length > 80) return res.status(400).json({ message: 'Please enter a name between 2 and 80 characters.' })
  if (location.length > 100) return res.status(400).json({ message: 'Location must be 100 characters or fewer.' })
  if (message.length < 10 || message.length > 1000) return res.status(400).json({ message: 'Your review must be between 10 and 1,000 characters.' })
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) return res.status(400).json({ message: 'Please select a rating from 1 to 5.' })

  try {
    const { data, error } = await getSupabase()
      .from('reviews')
      .insert({ name, location: location || null, rating, message })
      .select()
      .single()

    if (error) throw error
    return res.status(201).json({ message: 'Thank you for sharing your review.', review: toReview(data) })
  } catch (error) {
    console.error('Unable to save review to Supabase:', error)
    return res.status(500).json({ message: 'Unable to save your review. Please try again.' })
  }
})

export default router
