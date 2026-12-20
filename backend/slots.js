// All times are Pakistan time
function now() {
  const s = new Date().toLocaleString('sv-SE', { timeZone: 'Asia/Karachi' })
  return { date: s.slice(0, 10), time: s.slice(11, 16) }
}

const toMinutes = (t) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3))
const toTime = (m) => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`

// 30 minute slots for a doctor on a date, without past times
export function slotsFor(doctor, date) {
  const today = now()
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || date < today.date) return []
  const day = new Date(`${date}T00:00:00Z`).getUTCDay()
  if (!doctor.days.includes(day)) return []
  const slots = []
  for (let m = toMinutes(doctor.startTime); m + 30 <= toMinutes(doctor.endTime); m += 30) {
    const t = toTime(m)
    if (date > today.date || t > today.time) slots.push(t)
  }
  return slots
}
