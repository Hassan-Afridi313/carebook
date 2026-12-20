import { Link, NavLink, useNavigate } from 'react-router-dom'

const style = ({ isActive }) => (isActive ? 'font-bold underline underline-offset-4' : 'hover:underline')

export default function Navbar({ session, logout }) {
  const navigate = useNavigate()
  const role = session?.user.role

  return (
    <nav className="bg-blue-600 text-white">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-4">
        <Link to="/" className="text-2xl font-bold">CareBook</Link>
        <div className="flex flex-wrap items-center gap-4">
          <NavLink to="/" className={style}>Home</NavLink>
          <NavLink to="/doctors" className={style}>Doctors</NavLink>
          <NavLink to="/contact" className={style}>Contact</NavLink>
          {role === 'patient' && <NavLink to="/appointments" className={style}>My Appointments</NavLink>}
          {role === 'admin' && <NavLink to="/admin" className={style}>Dashboard</NavLink>}
          {session ? (
            <button
              className="cursor-pointer rounded-lg bg-white px-3 py-1 text-blue-700"
              onClick={() => { navigate('/'); logout() }}
            >
              Logout
            </button>
          ) : (
            <Link to="/login" className="rounded-lg bg-white px-3 py-1 text-blue-700">Login</Link>
          )}
        </div>
      </div>
    </nav>
  )
}
