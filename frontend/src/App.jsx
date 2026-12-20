import { useState } from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Home from './pages/Home.jsx'
import Doctors from './pages/Doctors.jsx'
import DoctorProfile from './pages/DoctorProfile.jsx'
import Book from './pages/Book.jsx'
import Auth from './pages/Auth.jsx'
import MyAppointments from './pages/MyAppointments.jsx'
import Contact from './pages/Contact.jsx'
import Admin from './pages/Admin.jsx'
import { getUser } from './api.js'

function Private({ session, role, children }) {
  const location = useLocation()
  if (!session) return <Navigate to="/login" state={{ from: location.pathname }} replace />
  if (session.user.role !== role) return <Navigate to="/" replace />
  return children
}

export default function App() {
  const [session, setSession] = useState(getUser)

  const login = (data) => {
    localStorage.setItem('session', JSON.stringify(data))
    setSession(data)
  }
  const logout = () => {
    localStorage.removeItem('session')
    setSession(null)
  }

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      <Navbar session={session} logout={logout} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/doctors" element={<Doctors />} />
        <Route path="/doctors/:id" element={<DoctorProfile />} />
        <Route path="/book/:id" element={<Private session={session} role="patient"><Book /></Private>} />
        <Route path="/appointments" element={<Private session={session} role="patient"><MyAppointments /></Private>} />
        <Route path="/admin" element={<Private session={session} role="admin"><Admin /></Private>} />
        <Route path="/login" element={<Auth login={login} />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  )
}
