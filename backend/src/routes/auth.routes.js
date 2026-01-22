import { Router } from 'express'
import bcrypt from 'bcryptjs'
import { z } from 'zod'
import { prisma } from '../prisma.js'
import { signAccessToken, requireAuth } from '../auth.js'

export const authRouter = Router()

const registerSchema = z.object({
  fullName: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(6),
  businessType: z.string().min(1)
})

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1)
})

authRouter.post('/register', async (req, res) => {
  const parsed = registerSchema.safeParse(req.body)
  if (!parsed.success) return res.status(400).json({ error: 'Invalid input' })

  const { fullName, email, password, businessType } = parsed.data
  const existing = await prisma.user.findUnique({ where: { email } })
  if (existing) return res.status(409).json({ error: 'Email already in use' })

  const passwordHash = await bcrypt.hash(password, 10)
  const user = await prisma.user.create({
    data: { email, passwordHash, name: fullName, businessType }
  })

  const token = signAccessToken({ userId: user.id })
  return res.json({
    token,
    user: { name: user.name, email: user.email, businessType: user.businessType }
  })
})

authRouter.post('/login', async (req, res) => {
  const parsed = loginSchema.safeParse(req.body)
  if (!parsed.success) return res.status(400).json({ error: 'Invalid input' })

  const { email, password } = parsed.data
  const user = await prisma.user.findUnique({ where: { email } })
  if (!user) return res.status(401).json({ error: 'Invalid credentials' })

  const ok = await bcrypt.compare(password, user.passwordHash)
  if (!ok) return res.status(401).json({ error: 'Invalid credentials' })

  const token = signAccessToken({ userId: user.id })
  return res.json({
    token,
    user: { name: user.name, email: user.email, businessType: user.businessType }
  })
})

authRouter.get('/me', requireAuth, async (req, res) => {
  const user = await prisma.user.findUnique({ where: { id: req.auth.userId } })
  if (!user) return res.status(404).json({ error: 'Not found' })
  return res.json({ name: user.name, email: user.email, businessType: user.businessType })
})

