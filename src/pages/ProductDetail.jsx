import { useParams, Link } from 'react-router-dom'
import { PRODUCTS } from '../data/products'

export default function ProductDetail() {
  const { productId } = useParams()
  const product = PRODUCTS.find(p => p.id === productId)

  if (!product) {
    return (
      <div>
        <h2 className="text-2xl font-bold">Product not found</h2>
        <Link to="/products" className="text-blue-600 underline">Back to products</Link>
      </div>
    )
  }

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold">{product.title}</h2>
      <p className="text-gray-600 mt-2">{product.desc}</p>
      <div className="mt-4 flex items-center gap-4">
        <div className="text-2xl font-extrabold text-blue-600">${product.price.toFixed(2)}</div>
        <button className="px-4 py-2 bg-green-600 text-white rounded">Buy Now</button>
      </div>
      <div className="mt-4">
        <Link to="/products" className="text-blue-600 underline">Back to products</Link>
      </div>
    </div>
  )
}