import cors from 'cors'
import dotenv from 'dotenv'
import express from 'express'
import morgan from 'morgan'

import { connectDB } from './config/db'
import authRoutes from './routes/authRoutes'
import contactRoutes from './routes/contactRoutes'
import galleryRoutes from './routes/galleryRoutes'
import postRoutes from './routes/postRoutes'
import statsRoutes from './routes/statsRoutes'
import volunteerRoutes from './routes/volunteerRoutes'

dotenv.config()

const app = express()
const allowedOrigins = (process.env.FRONTEND_URL || '')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean)

app.use(cors({
  origin(origin, callback) {
    // Allow non-browser requests and all origins until FRONTEND_URL is configured.
    if (!origin || allowedOrigins.length === 0 || allowedOrigins.includes(origin)) {
      callback(null, true)
      return
    }

    callback(new Error('Origin not allowed by CORS'))
  },
}))
app.use(express.json())
app.use(morgan('dev'))

// Mongoose reuses its existing connection on warm serverless invocations.
void connectDB()

app.use('/api/auth', authRoutes)
app.use('/api/posts', postRoutes)
app.use('/api/contact', contactRoutes)
app.use('/api/stats', statsRoutes)
app.use('/api/gallery', galleryRoutes)
app.use('/api/volunteer', volunteerRoutes)

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'HopeHarbor Backend API', timestamp: new Date() })
})

export default app
