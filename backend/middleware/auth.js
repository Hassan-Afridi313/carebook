import jwt from 'jsonwebtoken'
import User from '../models/User.js'

export async function protect(req, res, next) {
  const token = req.headers.authorization?.split(' ')[1]
  try {
    const { id } = jwt.verify(token, process.env.JWT_SECRET)
    req.user = await User.findById(id).select('-password')
  } catch {
    req.user = null
  }
  if (!req.user) return res.status(401).json({ message: 'Please log in' })
  next()
}

export function adminOnly(req, res, next) {
  if (req.user.role !== 'admin') return res.status(403).json({ message: 'Admin only' })
  next()
}
