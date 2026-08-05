import { Request, Response, Router } from 'express'
import { getSupabase } from '../config/supabase'

const router = Router()

router.get('/', async (_req: Request, res: Response) => {
  try {
    const supabase = getSupabase()
    const [posts, messages, donations, volunteers] = await Promise.all([
      supabase.from('posts').select('*', { count: 'exact', head: true }),
      supabase.from('contacts').select('*', { count: 'exact', head: true }).eq('read', false),
      supabase.from('donations').select('amount'),
      supabase.from('volunteers').select('*', { count: 'exact', head: true }),
    ])
    if (posts.error || messages.error || donations.error || volunteers.error) throw new Error('Unable to load statistics')
    const totalRaised = (donations.data || []).reduce((sum: number, donation: any) => sum + Number(donation.amount || 0), 0)
    return res.json({ posts: posts.count || 0, messages: messages.count || 0, donations: (donations.data || []).length, volunteers: volunteers.count || 0, totalRaised })
  } catch { return res.status(500).json({ message: 'Error fetching statistics' }) }
})

export default router
