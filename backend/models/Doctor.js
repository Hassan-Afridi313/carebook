import mongoose from 'mongoose'

const time = { type: String, match: [/^([01]\d|2[0-3]):[0-5]\d$/, 'Time must be HH:MM'] }

const doctorSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    speciality: { type: String, required: true, trim: true },
    experience: { type: Number, required: true, min: 0 },
    fee: { type: Number, required: true, min: 0 },
    about: { type: String, default: '' },
    days: { type: [Number], default: [1, 2, 3, 4, 5, 6] }, // 0 = Sunday
    startTime: { ...time, default: '10:00' },
    endTime: { ...time, default: '16:00' },
  },
  { timestamps: true }
)

export default mongoose.model('Doctor', doctorSchema)
