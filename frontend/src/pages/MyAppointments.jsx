import { useEffect, useState } from 'react'
import { api } from '../api.js'

export default function MyAppointments() {
  const [list, setList] = useState(null)
  const [error, setError] = useState('')
  const load = () => api('/appointments/mine').then(setList).catch((e) => setError(e.message))

  useEffect(() => { load() }, [])

  const cancel = async (id) => {
    if (!window.confirm('Cancel this appointment?')) return
    try {
      await api(`/appointments/${id}/cancel`, 'PATCH')
      load()
    } catch (e) {
      setError(e.message)
    }
  }

  return (
    <div className="page max-w-3xl">
      <h1 className="mb-4 text-3xl font-bold">My Appointments</h1>
      {error && <p className="text-red-600">{error}</p>}
      {list?.length === 0 && <p>No appointments yet.</p>}
      <div className="space-y-3">
        {list?.map((a) => (
          <div key={a._id} className="card flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-bold">{a.doctor?.name || 'Doctor removed'}</p>
              <p className="text-gray-600">{a.date} at {a.time}</p>
              <p className="capitalize text-blue-600">{a.status}</p>
            </div>
            {a.status !== 'cancelled' && <button className="btn-red" onClick={() => cancel(a._id)}>Cancel</button>}
          </div>
        ))}
      </div>
    </div>
  )
}
