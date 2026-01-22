
  # BiznesMentor App Development

  This is a code bundle for BiznesMentor App Development. The original project is available at https://www.figma.com/design/bKSbtmH4WWmXonRWMlbM8W/BiznesMentor-App-Development.

  ## Running the code

  Run `npm i` to install the dependencies.

  Run `npm run dev` to start the development server.

## Fullstack (frontend + backend)

1) Backend env fayl:
- `backend/env.example` ni nusxa olib `backend/.env` qiling va `JWT_SECRET` ni o'zgartiring.
- AI yordamchi uchun (ixtiyoriy): `GEMINI_API_KEY` (tavsiya) yoki `OPENAI_API_KEY` qo'shing.

2) Backend dependency + DB:
- `npm run backend:setup`

3) Frontend + backend birga:
- `npm run dev:full`

Backend default: `http://localhost:4000` (frontend `vite` proxy orqali `/api/*` ga so'rov yuboradi).

Eslatma: agar `5173` port band bo'lsa, Vite avtomatik boshqa portga o'tadi (masalan `5174`). Qaysi port ishlayotganini terminaldagi `Local:` satridan ko'rib, aynan o'sha URL'ni brauzerda oching.
  