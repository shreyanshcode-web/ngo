import cors from 'cors'
import dotenv from 'dotenv'
import express from 'express'
import morgan from 'morgan'

import authRoutes from './routes/authRoutes'
import contactRoutes from './routes/contactRoutes'
import galleryRoutes from './routes/galleryRoutes'
import postRoutes from './routes/postRoutes'
import reviewRoutes from './routes/reviewRoutes'
import statsRoutes from './routes/statsRoutes'
import volunteerRoutes from './routes/volunteerRoutes'

dotenv.config()

const app = express()
app.set('trust proxy', 1)

const allowedOrigins = [
  ...(process.env.FRONTEND_URL || '').split(','),
  ...(process.env.ALLOWED_ORIGINS || '').split(','),
]
  .map((origin) => origin.trim())
  .filter(Boolean)

const LOCAL_ORIGIN_REGEX = /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/
const VERCEL_ORIGIN_REGEX = /^https:\/\/.*\.vercel\.app$/

app.use(cors({
  origin(origin, callback) {
    if (
      !origin ||
      LOCAL_ORIGIN_REGEX.test(origin) ||
      VERCEL_ORIGIN_REGEX.test(origin) ||
      allowedOrigins.includes(origin)
    ) {
      callback(null, true)
      return
    }

    callback(new Error('Origin not allowed by CORS'))
  },
  credentials: true,
}))
app.use(express.json())
app.use(morgan('dev'))

app.use('/api/auth', authRoutes)
app.use('/api/posts', postRoutes)
app.use('/api/contact', contactRoutes)
app.use('/api/stats', statsRoutes)
app.use('/api/gallery', galleryRoutes)
app.use('/api/volunteer', volunteerRoutes)
app.use('/api/reviews', reviewRoutes)

const buildHealthPayload = () => ({
  status: 'ok',
  service: 'HopeHarbor Backend API',
  timestamp: new Date().toISOString(),
})

app.get('/health', (_req, res) => {
  res.status(200).json(buildHealthPayload())
})

app.get('/api/health', (_req, res) => {
  res.status(200).json(buildHealthPayload())
})

export default app
