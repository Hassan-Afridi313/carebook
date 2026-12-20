import { Router } from 'express'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import User from '../models/User.js'

const router = Router()

const session = (user) => ({
  token: jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' }),
  user: { id: user._id, name: user.name, email: user.email, role: user.role },
})

router.post('/signup', async (req, res) => {
  const { name, email, password } = req.body
  if (!name || !email || !password || String(password).length < 6)
    return res.status(400).json({ message: 'Name, email and a 6+ character password are required' })
  if (await User.findOne({ email: String(email).toLowerCase().trim() }))
    return res.status(409).json({ message: 'Email already registered' })
  const user = await User.create({ name, email, password: await bcrypt.hash(String(password), 10) })
  res.status(201).json(session(user))
})

router.post('/login', async (req, res) => {
  const user = await User.findOne({ email: String(req.body.email || '').toLowerCase().trim() })
  if (!user || !(await bcrypt.compare(String(req.body.password || ''), user.password)))
    return res.status(401).json({ message: 'Wrong email or password' })
  res.json(session(user))
})

export default router
