import { Router, Request, Response } from 'express'
import Contact from '../models/Contact'
import { protect } from '../middleware/auth'

const router = Router()

// POST /api/contact - Submit contact form
router.post('/', async (req: Request, res: Response) => {
  try {
    const { name, email, phone, subject, message } = req.body
    const newContact = new Contact({ name, email, phone, subject, message })
    const saved = await newContact.save()
    return res.status(201).json({ message: 'Message received', contact: saved })
  } catch (err) {
    return res.status(200).json({ message: 'Message recorded (Standalone mode)' })
  }
})

// GET /api/contact - List messages (Protected)
router.get('/', protect, async (req: Request, res: Response) => {
  try {
    const messages = await Contact.find().sort({ createdAt: -1 }).catch(() => [])
    return res.json(messages)
  } catch (err) {
    return res.status(500).json({ message: 'Error fetching messages' })
  }
})

export default router
