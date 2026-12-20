import { Router } from 'express'
import Doctor from '../models/Doctor.js'
import Appointment from '../models/Appointment.js'
import { protect, adminOnly } from '../middleware/auth.js'
import { slotsFor } from '../slots.js'

const router = Router()

router.get('/', async (req, res) => {
  res.json(await Doctor.find().sort('name'))
})

router.get('/:id', async (req, res) => {
  const doctor = await Doctor.findById(req.params.id)
  if (!doctor) return res.status(404).json({ message: 'Doctor not found' })
  res.json(doctor)
})

// Free time slots on a date
router.get('/:id/slots', async (req, res) => {
  const doctor = await Doctor.findById(req.params.id)
  if (!doctor) return res.status(404).json({ message: 'Doctor not found' })
  const date = String(req.query.date || '')
  const taken = await Appointment.find({ doctor: doctor._id, date, active: true })
  const booked = new Set(taken.map((a) => a.time))
  res.json(slotsFor(doctor, date).filter((t) => !booked.has(t)))
})

router.post('/', protect, adminOnly, async (req, res) => {
  res.status(201).json(await Doctor.create(req.body))
})

router.put('/:id', protect, adminOnly, async (req, res) => {
  const doctor = await Doctor.findByIdAndUpdate(req.params.id, req.body, {
    returnDocument: 'after',
    runValidators: true,
  })
  if (!doctor) return res.status(404).json({ message: 'Doctor not found' })
  res.json(doctor)
})

router.delete('/:id', protect, adminOnly, async (req, res) => {
  await Doctor.findByIdAndDelete(req.params.id)
  await Appointment.updateMany({ doctor: req.params.id }, { status: 'cancelled', active: false })
  res.json({ message: 'Doctor removed' })
})

export default router
