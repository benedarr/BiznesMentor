import { Router } from 'express'
import { z } from 'zod'
import { prisma } from '../prisma.js'
import { requireAuth } from '../auth.js'

export const jobsRouter = Router()

jobsRouter.use(requireAuth)

const createJobSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  salary: z.string().min(1),
  location: z.string().min(1)
})

// Get all jobs (public) - for job search
jobsRouter.get('/all', async (req, res) => {
  const jobs = await prisma.job.findMany({
    orderBy: { createdAt: 'desc' },
    include: {
      user: {
        select: {
          name: true,
          businessType: true
        }
      }
    }
  })
  return res.json({ jobs })
})

// Get user's own jobs
jobsRouter.get('/', async (req, res) => {
  const jobs = await prisma.job.findMany({
    where: { userId: req.auth.userId },
    orderBy: { createdAt: 'desc' }
  })
  return res.json({ jobs })
})

jobsRouter.post('/', async (req, res) => {
  const parsed = createJobSchema.safeParse(req.body)
  if (!parsed.success) return res.status(400).json({ error: 'Invalid input' })

  const job = await prisma.job.create({
    data: {
      userId: req.auth.userId,
      ...parsed.data,
      postedDate: new Date().toISOString().split('T')[0]
    }
  })
  return res.status(201).json({ job })
})

jobsRouter.delete('/:id', async (req, res) => {
  const id = req.params.id
  const job = await prisma.job.findUnique({ where: { id } })
  if (!job || job.userId !== req.auth.userId) return res.status(404).json({ error: 'Not found' })
  await prisma.job.delete({ where: { id } })
  return res.status(204).end()
})

