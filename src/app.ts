import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import { env } from './config/env'
import { errorHandler, notFound } from './middlewares/error-handler'
import { routes } from './routes'

export const app = express()

// "cross-origin" deixa o site (outra origem) exibir as fotos servidas por esta API.
// Sem isso, o helmet bloqueia as imagens no navegador.
app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }))

// Aceita uma ou mais origens separadas por vírgula
app.use(cors({ origin: env.CORS_ORIGIN.split(',').map((origin) => origin.trim()) }))
app.use(express.json())

app.use('/files', express.static(env.UPLOADS_DIR, { maxAge: '1y', immutable: true }))

app.get('/api/v1/health', (_req, res) => {
  res.json({ data: { status: 'ok', uptime: process.uptime() } })
})

app.use('/api/v1', routes)

app.use(notFound)
app.use(errorHandler)