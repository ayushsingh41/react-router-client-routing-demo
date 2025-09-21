import { Navigate, useLocation } from 'react-router-dom'

// Very small auth mock using localStorage
const isAuthenticated = () => !!localStorage.getItem('demo_auth')

export default function ProtectedRoute({ children }) {
  const location = useLocation()
  if (!isAuthenticated()) {
    return <Navigate to="/login" replace state={{ from: location }} />
  }
  return children
}