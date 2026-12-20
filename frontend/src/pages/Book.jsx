import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { api } from '../api.js'

const today = new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Karachi' })

export default function Book() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [doctor, setDoctor] = useState(null)
  const [date, setDate] = useState('')
  const [slots, setSlots] = useState([])
  const [time, setTime] = useState('')
  const [error, setError] = useState('')
  const [reload, setReload] = useState(0)

  useEffect(() => {
    api(`/doctors/${id}`).then(setDoctor).catch((e) => setError(e.message))
  }, [id])

  useEffect(() => {
    setTime('')
    setSlots([])
    if (!date) return
    let current = true
    api(`/doctors/${id}/slots?date=${date}`)
      .then((s) => current && setSlots(s))
      .catch((e) => current && setError(e.message))
    return () => { current = false }
  }, [id, date, reload])

  const book = async () => {
    try {
      await api('/appointments', 'POST', { doctorId: id, date, time })
      navigate('/appointments')
    } catch (e) {
      setError(e.message)
      setReload((n) => n + 1)
    }
  }

  return (
    <div className="page max-w-2xl">
      <div className="card">
        <h1 className="text-2xl font-bold">Book Appointment</h1>
        <p className="text-gray-600">{doctor?.name} - {doctor?.speciality}</p>
        <label className="mt-4 block font-medium">Select date</label>
        <input type="date" min={today} value={date} className="input"
          onChange={(e) => { setError(''); setDate(e.target.value) }} />
        {date && slots.length === 0 && <p className="mt-4 text-gray-500">No free slot on this date.</p>}
        <div className="mt-4 flex flex-wrap gap-2">
          {slots.map((s) => (
            <button key={s} onClick={() => setTime(s)}
              className={`cursor-pointer rounded-lg border px-3 py-1 ${time === s ? 'bg-blue-600 text-white' : 'bg-white'}`}>
              {s}
            </button>
          ))}
        </div>
        {error && <p className="mt-3 text-red-600">{error}</p>}
        <button className="btn mt-5" disabled={!time} onClick={book}>Confirm Booking</button>
      </div>
    </div>
  )
}
