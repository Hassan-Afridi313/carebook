import { Router } from 'express'
import Appointment from '../models/Appointment.js'
import Doctor from '../models/Doctor.js'
import User from '../models/User.js'
import { protect, adminOnly } from '../middleware/auth.js'
import { slotsFor } from '../slots.js'

const router = Router()
router.use(protect)

router.post('/', async (req, res) => {
  if (req.user.role !== 'patient')
    return res.status(403).json({ message: 'Please use a patient account to book' })
  const { doctorId, date, time } = req.body
  const doctor = await Doctor.findById(doctorId)
  if (!doctor || !slotsFor(doctor, String(date)).includes(time))
    return res.status(400).json({ message: 'This time slot is not available' })
  try {
    const appointment = await Appointment.create({ patient: req.user._id, doctor: doctorId, date, time })
    res.status(201).json(appointment)
  } catch (err) {
    if (err.code === 11000) return res.status(409).json({ message: 'This slot is already booked' })
    throw err
  }
})

router.get('/mine', async (req, res) => {
  res.json(await Appointment.find({ patient: req.user._id }).populate('doctor').sort('-date -time'))
})

router.get('/', adminOnly, async (req, res) => {
  res.json(await Appointment.find().populate('doctor').populate('patient', 'name email').sort('-date -time'))
})

router.get('/stats', adminOnly, async (req, res) => {
  const [doctors, patients, bookings] = await Promise.all([
    Doctor.countDocuments(),
    User.countDocuments({ role: 'patient' }),
    Appointment.countDocuments(),
  ])
  res.json({ doctors, patients, bookings })
})

router.patch('/:id/approve', adminOnly, async (req, res) => {
  const a = await Appointment.findOneAndUpdate(
    { _id: req.params.id, status: 'pending' },
    { status: 'approved' },
    { returnDocument: 'after' }
  )
  if (!a) return res.status(404).json({ message: 'Pending appointment not found' })
  res.json(a)
})

router.patch('/:id/cancel', async (req, res) => {
  const filter = { _id: req.params.id }
  if (req.user.role !== 'admin') filter.patient = req.user._id
  const a = await Appointment.findOneAndUpdate(
    filter,
    { status: 'cancelled', active: false },
    { returnDocument: 'after' }
  )
  if (!a) return res.status(404).json({ message: 'Appointment not found' })
  res.json(a)
})

export default router
