import { Link } from 'react-router-dom'

const steps = [
  ['1. Find a doctor', 'Search by speciality and view the profile.'],
  ['2. Pick a time', 'Choose a date and a free time slot.'],
  ['3. Get confirmed', 'The clinic approves your appointment.'],
]

export default function Home() {
  return (
    <>
      <section className="bg-blue-50 px-4 py-24 text-center">
        <h1 className="text-4xl font-bold">Book Your Doctor Online</h1>
        <p className="mt-4 text-lg text-gray-600">Find a doctor and book an appointment at any time.</p>
        <Link to="/doctors" className="btn mt-8 px-6 py-3">Find a Doctor</Link>
      </section>
      <section className="page grid gap-6 md:grid-cols-3">
        {steps.map(([title, text]) => (
          <div key={title} className="card">
            <h2 className="text-lg font-bold">{title}</h2>
            <p className="mt-2 text-gray-600">{text}</p>
          </div>
        ))}
      </section>
    </>
  )
}
