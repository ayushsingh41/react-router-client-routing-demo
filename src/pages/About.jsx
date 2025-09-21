export default function About() {
  return (
    <div>
      <h2 className="text-3xl font-bold mb-3">About This Demo</h2>
      <p className="text-gray-700">This small app demonstrates common client-side routing patterns with <strong>react-router-dom</strong>:</p>
      <ul className="list-disc list-inside mt-3 text-gray-600">
        <li>Static routes (About, Contact)</li>
        <li>Dynamic route with parameter (/products/:productId)</li>
        <li>Protected route requiring authentication (Dashboard)</li>
        <li>Lazy loading and suspense for route-based code splitting</li>
      </ul>
    </div>
  )
}