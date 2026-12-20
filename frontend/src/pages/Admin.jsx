import { useEffect, useState } from 'react'
import { api } from '../api.js'

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const empty = {
  name: '', speciality: '', experience: '', fee: '', about: '',
  days: [1, 2, 3, 4, 5, 6], startTime: '10:00', endTime: '16:00',
}
const fields = [
  ['name', 'Name', 'text'],
  ['speciality', 'Speciality', 'text'],
  ['experience', 'Experience (years)', 'number'],
  ['fee', 'Fee (Rs.)', 'number'],
  ['startTime', 'Start time', 'time'],
  ['endTime', 'End time', 'time'],
]

export default function Admin() {
  const [stats, setStats] = useState({})
  const [doctors, setDoctors] = useState([])
  const [appointments, setAppointments] = useState([])
  const [form, setForm] = useState(empty)
  const [error, setError] = useState('')

  const load = () =>
    Promise.all([api('/appointments/stats'), api('/doctors'), api('/appointments')])
      .then(([s, d, a]) => { setStats(s); setDoctors(d); setAppointments(a) })
      .catch((e) => setError(e.message))

  useEffect(() => { load() }, [])

  const run = async (action) => {
    setError('')
    try {
      await action()
      await load()
    } catch (e) {
      setError(e.message)
    }
  }

  const save = (e) => {
    e.preventDefault()
    run(async () => {
      const { _id, ...body } = form
      await api(_id ? `/doctors/${_id}` : '/doctors', _id ? 'PUT' : 'POST', body)
      setForm(empty)
    })
  }

  const toggleDay = (day) =>
    setForm({
      ...form,
      days: form.days.includes(day) ? form.days.filter((d) => d !== day) : [...form.days, day].sort(),
    })

  return (
    <div className="page space-y-8">
      <h1 className="text-3xl font-bold">Admin Dashboard</h1>
      {error && <p className="text-red-600">{error}</p>}

      <div className="grid gap-4 sm:grid-cols-3">
        {[['Doctors', stats.doctors], ['Patients', stats.patients], ['Bookings', stats.bookings]].map(([label, n]) => (
          <div key={label} className="card">
            <p className="text-gray-500">{label}</p>
            <p className="text-3xl font-bold">{n ?? '-'}</p>
          </div>
        ))}
      </div>

      <form onSubmit={save} className="card grid gap-3 sm:grid-cols-2">
        <h2 className="text-xl font-bold sm:col-span-2">{form._id ? 'Edit Doctor' : 'Add Doctor'}</h2>
        {fields.map(([key, label, type]) => (
          <label key={key}>
            {label}
            <input type={type} min={type === 'number' ? 0 : undefined} required className="input"
              value={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.value })} />
          </label>
        ))}
        <label className="sm:col-span-2">
          About
          <textarea className="input" value={form.about} onChange={(e) => setForm({ ...form, about: e.target.value })} />
        </label>
        <div className="flex flex-wrap gap-3 sm:col-span-2">
          {DAYS.map((d, i) => (
            <label key={d}>
              <input type="checkbox" checked={form.days.includes(i)} onChange={() => toggleDay(i)} /> {d}
            </label>
          ))}
        </div>
        <div className="flex gap-3 sm:col-span-2">
          <button className="btn">{form._id ? 'Update' : 'Add'}</button>
          {form._id && <button type="button" className="cursor-pointer" onClick={() => setForm(empty)}>Cancel edit</button>}
        </div>
      </form>

      <section>
        <h2 className="mb-3 text-xl font-bold">Doctors</h2>
        <div className="space-y-2">
          {doctors.map((d) => (
            <div key={d._id} className="card flex flex-wrap items-center justify-between gap-3">
              <span>{d.name} - {d.speciality} ({d.startTime} - {d.endTime})</span>
              <span className="flex gap-2">
                <button className="btn px-3 py-1 text-sm" onClick={() => { setForm(d); window.scrollTo(0, 0) }}>Edit</button>
                <button className="btn-red"
                  onClick={() => window.confirm(`Remove ${d.name}?`) && run(() => api(`/doctors/${d._id}`, 'DELETE'))}>
                  Remove
                </button>
              </span>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-3 text-xl font-bold">Appointments</h2>
        {appointments.length === 0 && <p>No appointments yet.</p>}
        <div className="space-y-2">
          {appointments.map((a) => (
            <div key={a._id} className="card flex flex-wrap items-center justify-between gap-3">
              <span>
                {a.patient?.name} with {a.doctor?.name || 'removed doctor'}, {a.date} {a.time}{' '}
                <b className="capitalize">({a.status})</b>
              </span>
              <span className="flex gap-2">
                {a.status === 'pending' && (
                  <button className="btn px-3 py-1 text-sm" onClick={() => run(() => api(`/appointments/${a._id}/approve`, 'PATCH'))}>
                    Approve
                  </button>
                )}
                {a.status !== 'cancelled' && (
                  <button className="btn-red" onClick={() => run(() => api(`/appointments/${a._id}/cancel`, 'PATCH'))}>Cancel</button>
                )}
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
