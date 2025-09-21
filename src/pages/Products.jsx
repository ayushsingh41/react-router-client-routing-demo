import { Link } from 'react-router-dom'
import { PRODUCTS } from '../data/products'

export default function Products() {
  return (
    <div>
      <h2 className="text-3xl font-bold mb-4">All Products</h2>
      <div className="grid sm:grid-cols-2 gap-6">
        {PRODUCTS.map(p => (
          <div key={p.id} className="bg-white p-4 rounded shadow-sm">
            <h3 className="text-lg font-semibold">{p.title}</h3>
            <p className="text-gray-500 text-sm">{p.desc}</p>
            <div className="mt-3 flex justify-between items-center">
              <div className="text-lg font-bold">${p.price.toFixed(2)}</div>
              <Link to={`/products/${p.id}`} className="px-3 py-1 bg-blue-600 text-white rounded">Details</Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}