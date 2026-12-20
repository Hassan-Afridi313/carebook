import { Link } from 'react-router-dom'

export default function DoctorCard({ doctor }) {
  return (
    <div className="card">
      <h2 className="text-xl font-bold">{doctor.name}</h2>
      <p className="text-blue-600">{doctor.speciality}</p>
      <p className="mt-2 text-gray-600">{doctor.experience} years experience</p>
      <p className="mb-4 text-gray-600">Fee: Rs. {doctor.fee}</p>
      <Link to={`/doctors/${doctor._id}`} className="btn w-full text-center">View Profile</Link>
    </div>
  )
}
