import { useState, useEffect } from 'react'
import { fetchProducts } from '../services/api'
import ProductCard from '../components/ProductCard'

export default function ProductsPage() {
    const [products, setProducts] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        loadProducts()
    }, [])

    const loadProducts = async () => {
        setLoading(true)
        setError(null)
        try {
            const res = await fetchProducts()
            if (res.success) {
                setProducts(res.data)
            } else {
                setError('Failed to fetch products')
            }
        } catch (err) {
            setError('Cannot connect to API.')
        } finally {
            setLoading(false)
        }
    }

    return (
        <main className="container animate-fade-in" style={{ paddingBottom: '4rem' }}>
            <section style={{ padding: '2rem 0' }}>
                {loading ? (
                    <div className="loader-wrap">
                        <div className="spinner"></div>
                        <p>Loading products...</p>
                    </div>
                ) : error ? (
                    <div className="error-wrap">
                        <h2>Oops! Connection Error</h2>
                        <p>{error}</p>
                        <button className="btn btn-outline" onClick={loadProducts}>Try Again</button>
                    </div>
                ) : (
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '2rem' }}>
                        {products.map((product, idx) => (
                            <ProductCard
                                key={product.id}
                                product={product}
                                style={{ animationDelay: `${idx * 0.05}s` }}
                            />
                        ))}
                    </div>
                )}
            </section>
        </main>
    )
}
