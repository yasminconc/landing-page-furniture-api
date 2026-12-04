import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import { env } from './config/env'

export const app = express()

app.use(helmet())
app.use(cors({ origin: env.CORS_ORIGIN }))
app.use(express.json())

app.get('/api/v1/health', (_req, res) => {
  res.json({ data: { status: 'ok', uptime: process.uptime() } })
})

app.use('/files', express.static(env.UPLOADS_DIR, { maxAge: '1y', immutable: true }))