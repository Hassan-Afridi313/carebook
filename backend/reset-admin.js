import 'dotenv/config'
import mongoose from 'mongoose'
import bcrypt from 'bcryptjs'
import User from './models/User.js'

const { MONGO_URI, ADMIN_EMAIL, ADMIN_PASSWORD } = process.env

await mongoose.connect(MONGO_URI)
await User.findOneAndUpdate(
  { role: 'admin' },
  { name: 'Admin', email: ADMIN_EMAIL.toLowerCase(), password: await bcrypt.hash(ADMIN_PASSWORD, 10) },
  { upsert: true }
)
console.log('Password reset ho gaya. Email:', ADMIN_EMAIL, '| Password ki lambai:', ADMIN_PASSWORD.length)
await mongoose.disconnect()