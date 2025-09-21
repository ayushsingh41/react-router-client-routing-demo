export default function Dashboard() {
  return (
    <div>
      <h2 className="text-3xl font-bold mb-4">Dashboard</h2>
      <p className="text-gray-700">This route is protected. Only visible when "logged in".</p>

      <div className="mt-6 grid sm:grid-cols-2 gap-4">
        <div className="bg-white p-4 rounded shadow-sm">
          <h3 className="font-semibold">Account Overview</h3>
          <p className="text-gray-600 text-sm mt-2">Last sign-in: just now</p>
        </div>
        <div className="bg-white p-4 rounded shadow-sm">
          <h3 className="font-semibold">Orders</h3>
          <p className="text-gray-600 text-sm mt-2">No recent orders.</p>
        </div>
      </div>

      <div className="mt-6">
        <button
          className="px-3 py-2 bg-red-500 text-white rounded"
          onClick={() => { localStorage.removeItem('demo_auth'); window.location.href = '/' }}
        >
          Log out
        </button>
      </div>
    </div>
  )
}