import { useEffect, useState } from 'react'
import DoctorCard from '../components/DoctorCard.jsx'
import { api } from '../api.js'

export default function Doctors() {
  const [doctors, setDoctors] = useState(null)
  const [search, setSearch] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    api('/doctors').then(setDoctors).catch((e) => setError(e.message))
  }, [])

  const filtered = (doctors || []).filter((d) =>
    d.speciality.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="page">
      <h1 className="text-3xl font-bold">Our Doctors</h1>
      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search by speciality..."
        className="input mt-4 max-w-md bg-white"
      />
      {error && <p className="mt-4 text-red-600">{error}</p>}
      {!doctors && !error && <p className="mt-4">Loading...</p>}
      {doctors && filtered.length === 0 && <p className="mt-6 text-gray-500">No doctor found.</p>}
      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {filtered.map((d) => <DoctorCard key={d._id} doctor={d} />)}
      </div>
    </div>
  )
}
