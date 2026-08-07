import { Router, Request, Response } from 'express'
import rateLimit from 'express-rate-limit'
import { createAuthClient } from '../config/supabase'

const router = Router()

// Rate limit: max 5 login attempts per IP per 15 minutes
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  message: { message: 'Too many login attempts. Please try again after 15 minutes.' },
  standardHeaders: true,
  legacyHeaders: false,
})

router.post('/login', loginLimiter, async (req: Request, res: Response) => {
  const { email, password } = req.body

  try {
    const supabase = createAuthClient()
    const { data, error } = await supabase.auth.signInWithPassword({ email, password })

    if (error || !data.session || !data.user) {
      return res.status(401).json({ message: 'Invalid email or password' })
    }

    const { data: profile } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', data.user.id)
      .maybeSingle()

    if (profile?.role !== 'admin') {
      return res.status(403).json({ message: 'Admin access required' })
    }

    return res.json({
      token: data.session.access_token,
      user: { email: data.user.email, role: 'admin' },
    })
  } catch {
    return res.status(500).json({ message: 'Authentication service unavailable' })
  }
})

export default router
