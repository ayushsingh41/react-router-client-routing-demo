import { NavLink } from 'react-router-dom'

function ActiveLink({ to, children }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        isActive
          ? 'text-white bg-blue-600 px-3 py-2 rounded-md text-sm font-medium'
          : 'text-gray-700 hover:text-white hover:bg-blue-500 px-3 py-2 rounded-md text-sm font-medium'
      }
    >
      {children}
    </NavLink>
  )
}

export default function Navbar() {
  return (
    <nav className="bg-white shadow-sm">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-4">
            <div className="text-2xl font-semibold text-blue-600">RouterDemo</div>
            <div className="hidden md:flex items-center gap-2">
              <ActiveLink to="/">Home</ActiveLink>
              <ActiveLink to="/products">Products</ActiveLink>
              <ActiveLink to="/about">About</ActiveLink>
              <ActiveLink to="/contact">Contact</ActiveLink>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <ActiveLink to="/dashboard">Dashboard</ActiveLink>
            <ActiveLink to="/login">Login</ActiveLink>
          </div>
        </div>
      </div>
    </nav>
  )
}