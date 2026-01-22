import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import { authRouter } from './routes/auth.routes.js'
import { jobsRouter } from './routes/jobs.routes.js'
import { newsRouter } from './routes/news.routes.js'
import { aiRouter } from './routes/ai.routes.js'
import { consultantsRouter } from './routes/consultants.routes.js'
import { prisma } from './prisma.js'

const app = express()

app.use(cors({ origin: true, credentials: true }))
app.use(express.json({ limit: '1mb' }))

app.get('/api/health', (_req, res) => res.json({ ok: true }))

app.use('/api/auth', authRouter)
app.use('/api/jobs', jobsRouter)
app.use('/api/news', newsRouter)
app.use('/api/ai', aiRouter)
app.use('/api/consultants', consultantsRouter)

// Basic error handler
app.use((err, _req, res, _next) => {
  console.error(err)
  res.status(500).json({ error: 'Internal server error' })
})

const port = Number(process.env.PORT || 4000)
app.listen(port, () => {
  console.log(`[backend] listening on http://localhost:${port}`)
})

// Graceful shutdown (and avoid prisma open handles)
process.on('SIGINT', async () => {
  await prisma.$disconnect()
  process.exit(0)
})

