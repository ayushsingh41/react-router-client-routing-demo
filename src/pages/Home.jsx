import { Link } from 'react-router-dom'
import { PRODUCTS } from '../data/products'

export default function Home() {
  return (
    <div>
      <header className="mb-6">
        <h1 className="text-4xl font-extrabold text-gray-800">Welcome to the React Router Demo</h1>
        <p className="mt-2 text-gray-600">Client-side routing with dynamic routes, protected routes and lazy loading.</p>
      </header>

      <section className="grid sm:grid-cols-2 gap-6">
        {PRODUCTS.map(p => (
          <article key={p.id} className="bg-white p-4 rounded-lg shadow-md">
            <h3 className="font-semibold text-lg">{p.title}</h3>
            <p className="text-sm text-gray-500 mt-1">{p.desc}</p>
            <div className="mt-3 flex items-center justify-between">
              <div className="text-blue-600 font-bold">${p.price.toFixed(2)}</div>
              <Link to={`/products/${p.id}`} className="px-3 py-1 bg-blue-500 text-white rounded-md text-sm">View</Link>
            </div>
          </article>
        ))}
      </section>

      <footer className="mt-8">
        <Link to="/products" className="text-blue-600 underline">See all products</Link>
      </footer>
    </div>
  )
}