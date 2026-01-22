import { Router } from 'express'

export const newsRouter = Router()

newsRouter.get('/', async (_req, res) => {
  // MVP: static feed; can be upgraded to real RSS scraping later
  const items = [
    {
      id: '1',
      title: 'Yangi soliq imtiyozlari kichik biznes uchun',
      source: 'soliq.uz',
      date: '2026-01-20',
      excerpt: 'Kichik biznes subyektlari uchun yangi soliq imtiyozlari joriy etildi...',
      url: 'https://soliq.uz'
    },
    {
      id: '2',
      title: 'Elektron xizmatlar yangilanishi',
      source: 'my.gov.uz',
      date: '2026-01-19',
      excerpt: "My.gov.uz platformasida yangi elektron xizmatlar qo'shildi...",
      url: 'https://my.gov.uz'
    },
    {
      id: '3',
      title: 'Biznes uchun yangi qonunchilik',
      source: 'lex.uz',
      date: '2026-01-18',
      excerpt: 'Tadbirkorlik faoliyatini tartibga soluvchi yangi qonunlar...',
      url: 'https://lex.uz'
    }
  ]
  return res.json({ items })
})

