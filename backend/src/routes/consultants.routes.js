import { Router } from 'express'

export const consultantsRouter = Router()

consultantsRouter.get('/', async (_req, res) => {
  // Business consultants list
  const consultants = [
    {
      id: '1',
      name: 'Akmal Karimov',
      specialty: 'Soliq maslahatchi',
      rating: 4.9,
      price: '200,000 so\'m/soat',
      experience: '10 yil',
      description: 'Soliq maslahatlari, buxgalteriya hisobi va soliq optimallashtirish bo\'yicha keng tajribaga ega mutaxassis.',
      phone: '+998 90 123 45 67',
      email: 'akmal.karimov@example.com'
    },
    {
      id: '2',
      name: 'Dilnoza Rahimova',
      specialty: 'Biznes strategiya',
      rating: 4.8,
      price: '250,000 so\'m/soat',
      experience: '8 yil',
      description: 'Biznes strategiyasi, marketing va rivojlanish bo\'yicha maslahatlar beradi.',
      phone: '+998 90 234 56 78',
      email: 'dilnoza.rahimova@example.com'
    },
    {
      id: '3',
      name: 'Sardor Aliyev',
      specialty: 'Yuridik maslahat',
      rating: 4.7,
      price: '180,000 so\'m/soat',
      experience: '12 yil',
      description: 'Yuridik maslahatlar, shartnomalar va qonunchilik bo\'yicha yordam beradi.',
      phone: '+998 90 345 67 89',
      email: 'sardor.aliyev@example.com'
    },
    {
      id: '4',
      name: 'Nigora Toshmatova',
      specialty: 'Marketing strategiya',
      rating: 4.9,
      price: '220,000 so\'m/soat',
      experience: '7 yil',
      description: 'Marketing strategiyasi, brending va mijozlar bazasini kengaytirish bo\'yicha maslahatlar.',
      phone: '+998 90 456 78 90',
      email: 'nigora.toshmatova@example.com'
    }
  ]
  return res.json({ consultants })
})
