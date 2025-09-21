import { useLocation, useNavigate } from 'react-router-dom'

export default function Login() {
  const navigate = useNavigate()
  const location = useLocation()

  const from = location.state?.from?.pathname || '/'

  function handleLogin(e) {
    e.preventDefault()
    // set demo auth
    localStorage.setItem('demo_auth', '1')
    navigate(from, { replace: true })
  }

  return (
    <div className="max-w-md bg-white p-6 rounded shadow-md">
      <h2 className="text-2xl font-bold mb-3">Login</h2>
      <form onSubmit={handleLogin} className="space-y-4">
        <div>
          <label className="block text-sm text-gray-700">Email</label>
          <input className="w-full border px-3 py-2 rounded" defaultValue="user@example.com" />
        </div>
        <div>
          <label className="block text-sm text-gray-700">Password</label>
          <input type="password" className="w-full border px-3 py-2 rounded" defaultValue="password" />
        </div>
        <div className="flex justify-between items-center">
          <button className="px-4 py-2 bg-blue-600 text-white rounded">Sign in</button>
        </div>
      </form>
    </div>
  )
}