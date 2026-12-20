import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import mongoose from 'mongoose'
import bcrypt from 'bcryptjs'
import { existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import User from './models/User.js'
import Appointment from './models/Appointment.js'
import auth from './routes/auth.js'
import doctors from './routes/doctors.js'
import appointments from './routes/appointments.js'

const { MONGO_URI, JWT_SECRET, ADMIN_EMAIL, ADMIN_PASSWORD, PORT = 5000 } = process.env
if (!MONGO_URI || !JWT_SECRET) {
  console.error('backend/.env file is missing MONGO_URI or JWT_SECRET')
  process.exit(1)
}

const app = express()
app.use(cors())
app.use(express.json())
app.use('/api/auth', auth)
app.use('/api/doctors', doctors)
app.use('/api/appointments', appointments)

// After "npm run build" in frontend, this server also shows the website
const dist = fileURLToPath(new URL('../frontend/dist', import.meta.url))
if (existsSync(dist)) {
  app.use(express.static(dist))
  app.use((req, res, next) => {
    if (req.method !== 'GET' || req.path.startsWith('/api')) return next()
    res.sendFile('index.html', { root: dist })
  })
}

app.use((err, req, res, next) => {
  if (err.name === 'ValidationError' || err.name === 'CastError')
    return res.status(400).json({ message: 'Please check the entered details' })
  console.error(err)
  res.status(500).json({ message: 'Server error' })
})

await mongoose.connect(MONGO_URI)
await Appointment.init()

if (ADMIN_EMAIL && ADMIN_PASSWORD && !(await User.findOne({ role: 'admin' }))) {
  await User.create({
    name: 'Admin',
    email: ADMIN_EMAIL,
    password: await bcrypt.hash(ADMIN_PASSWORD, 10),
    role: 'admin',
  })
  console.log('Admin account created:', ADMIN_EMAIL)
}

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`))
