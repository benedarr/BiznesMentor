import jwt from 'jsonwebtoken'

export function signAccessToken({ userId }) {
  const secret = process.env.JWT_SECRET
  if (!secret) throw new Error('JWT_SECRET is not set')
  return jwt.sign({ sub: userId }, secret, { expiresIn: '7d' })
}

export function requireAuth(req, res, next) {
  const header = req.headers.authorization || ''
  const [type, token] = header.split(' ')
  if (type !== 'Bearer' || !token) {
    return res.status(401).json({ error: 'Unauthorized' })
  }

  const secret = process.env.JWT_SECRET
  if (!secret) return res.status(500).json({ error: 'Server misconfigured' })

  try {
    const payload = jwt.verify(token, secret)
    req.auth = { userId: payload.sub }
    next()
  } catch {
    return res.status(401).json({ error: 'Unauthorized' })
  }
}

