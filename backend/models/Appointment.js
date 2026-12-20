import mongoose from 'mongoose'

const appointmentSchema = new mongoose.Schema(
  {
    patient: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    doctor: { type: mongoose.Schema.Types.ObjectId, ref: 'Doctor', required: true },
    date: { type: String, required: true }, // YYYY-MM-DD
    time: { type: String, required: true }, // HH:MM
    status: { type: String, enum: ['pending', 'approved', 'cancelled'], default: 'pending' },
    active: { type: Boolean, default: true }, // false once cancelled
  },
  { timestamps: true }
)

// The database itself blocks two active bookings for the same doctor, date and time
appointmentSchema.index(
  { doctor: 1, date: 1, time: 1 },
  { unique: true, partialFilterExpression: { active: true } }
)

export default mongoose.model('Appointment', appointmentSchema)
