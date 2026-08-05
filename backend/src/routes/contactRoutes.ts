import { Request, Response, Router } from 'express'
import { getSupabase } from '../config/supabase'
import { protect } from '../middleware/auth'

const router = Router()
const toContact = (row: Record<string, any>) => ({ ...row, _id: row.id, createdAt: row.created_at, updatedAt: row.updated_at })

router.post('/', async (req: Request, res: Response) => {
  try {
    const { name, email, phone, subject, message } = req.body
    const { data, error } = await getSupabase().from('contacts').insert({ name, email, phone: phone || '', subject, message }).select().single()
    if (error) throw error
    return res.status(201).json({ message: 'Message received', contact: toContact(data) })
  } catch { return res.status(500).json({ message: 'Error recording message' }) }
})

router.get('/', protect, async (_req, res) => {
  try {
    const { data, error } = await getSupabase().from('contacts').select('*').order('created_at', { ascending: false })
    if (error) throw error
    return res.json((data || []).map(toContact))
  } catch { return res.status(500).json({ message: 'Error fetching messages' }) }
})

export default router
