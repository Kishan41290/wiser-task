import { useState } from 'react'
import { useCart } from '../context/CartContext'
import '../styles/ProductCard.css'

const BADGE_CLASS = {
    'Best Seller': 'badge-orange',
    'Top Rated': 'badge-green',
    'New': 'badge-purple',
    'Popular': 'badge-purple',
    'Sale': 'badge-red',
}

export default function ProductCard({ product, style }) {
    const { addToCart, isInCart } = useCart()
    const [adding, setAdding] = useState(false)
    const [imgError, setImgError] = useState(false)

    const handleAdd = () => {
        addToCart(product)
        setAdding(true)
        setTimeout(() => setAdding(false), 1200)
    }

    const inCart = isInCart(product.id)

    return (
        <article className="product-card animate-fade-in-up" style={style}>
            <div className="card-image-wrap">
                {!imgError ? (
                    <img
                        src={product.image}
                        alt={product.name}
                        className="card-image"
                        loading="lazy"
                        onError={() => setImgError(true)}
                    />
                ) : (
                    <div className="card-image-fallback">🛍️</div>
                )}

                {product.badge && (
                    <span className={`badge ${BADGE_CLASS[product.badge] || 'badge-purple'} card-badge`}>
                        {product.badge}
                    </span>
                )}

                {product.stock <= 5 && (
                    <span className="badge badge-red card-badge-stock">
                        Only {product.stock} left
                    </span>
                )}
            </div>

            <div className="card-body">
                <p className="card-category">{product.category}</p>
                <h3 className="card-title">{product.name}</h3>
                <p className="card-desc">{product.description}</p>

                <div className="card-footer">
                    <span className="card-price">${product.price.toFixed(2)}</span>

                    <button
                        className={`btn btn-primary card-add-btn ${adding ? 'adding' : ''} ${inCart ? 'in-cart' : ''}`}
                        onClick={handleAdd}
                        disabled={product.stock === 0}
                        aria-label={`Add ${product.name} to cart`}
                        id={`add-to-cart-${product.id}`}
                    >
                        {product.stock === 0
                            ? 'Out of Stock'
                            : adding
                                ? ' Added!'
                                : inCart
                                    ? '+ Add Again'
                                    : 'Add to Cart'}
                    </button>
                </div>
            </div>
        </article>
    )
}
