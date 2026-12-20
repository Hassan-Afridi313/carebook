import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { api } from '../api.js'

export default function Auth({ login }) {
  const [signup, setSignup] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()
  const location = useLocation()

  const submit = async (e) => {
    e.preventDefault()
    setError('')
    const body = Object.fromEntries(new FormData(e.target))
    try {
      const data = await api(signup ? '/auth/signup' : '/auth/login', 'POST', body)
      login(data)
      navigate(data.user.role === 'admin' ? '/admin' : location.state?.from || '/doctors')
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <div className="page max-w-md">
      <form onSubmit={submit} className="card space-y-4">
        <h1 className="text-2xl font-bold">{signup ? 'Sign Up' : 'Login'}</h1>
        {signup && <input name="name" placeholder="Full name" required className="input" />}
        <input name="email" type="email" placeholder="Email" required className="input" />
        <input name="password" type="password" placeholder="Password" minLength={6} required className="input" />
        {error && <p className="text-red-600">{error}</p>}
        <button className="btn w-full">{signup ? 'Create account' : 'Login'}</button>
        <button type="button" className="cursor-pointer text-blue-600" onClick={() => setSignup(!signup)}>
          {signup ? 'Already have an account? Login' : 'New patient? Sign up'}
        </button>
      </form>
    </div>
  )
}
