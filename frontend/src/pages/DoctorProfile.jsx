import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { api } from '../api.js'

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

export default function DoctorProfile() {
  const { id } = useParams()
  const [doctor, setDoctor] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    api(`/doctors/${id}`).then(setDoctor).catch((e) => setError(e.message))
  }, [id])

  if (error) return <p className="page text-red-600">{error}</p>
  if (!doctor) return <p className="page">Loading...</p>

  return (
    <div className="page max-w-2xl">
      <div className="card">
        <h1 className="text-3xl font-bold">{doctor.name}</h1>
        <p className="text-lg text-blue-600">{doctor.speciality}</p>
        <p className="mt-3">{doctor.about}</p>
        <p className="mt-3">Experience: {doctor.experience} years</p>
        <p>Fee: Rs. {doctor.fee}</p>
        <p>Days: {doctor.days.map((d) => DAYS[d]).join(', ')}</p>
        <p>Timings: {doctor.startTime} - {doctor.endTime}</p>
        <Link to={`/book/${doctor._id}`} className="btn mt-5">Book Appointment</Link>
      </div>
    </div>
  )
}
