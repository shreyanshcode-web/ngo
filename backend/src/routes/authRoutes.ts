import { Router, Request, Response } from 'express'
import jwt from 'jsonwebtoken'
import rateLimit from 'express-rate-limit'

const router = Router()

// Rate limit: max 5 login attempts per IP per 15 minutes
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  message: { message: 'Too many login attempts. Please try again after 15 minutes.' },
  standardHeaders: true,
  legacyHeaders: false,
})

router.post('/login', loginLimiter, (req: Request, res: Response) => {
  const { email, password } = req.body

  const adminEmail = process.env.ADMIN_EMAIL || 'admin@trivenisansthan.org'
  const adminPassword = process.env.ADMIN_PASSWORD || 'Triveni@2026'

  if (email === adminEmail && password === adminPassword) {
    const secret = process.env.JWT_SECRET || 'triveni_sansthan_jwt_secret_2026_secure_key'
    const token = jwt.sign({ email, role: 'admin' }, secret, { expiresIn: '7d' })
    return res.json({ token, user: { email, role: 'admin' } })
  }

  return res.status(401).json({ message: 'Invalid email or password' })
})

export default router

