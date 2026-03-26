import { useCart } from '../context/CartContext'
import '../styles/CartItem.css'

export default function CartItem({ item }) {
    const { updateQuantity, removeFromCart } = useCart()

    return (
        <div className="cart-item animate-fade-in-up">
            <div className="ci-thumb">
                <img src={item.image} alt={item.name} onError={e => { e.target.style.display = 'none' }} />
                <span className="ci-thumb-fallback">🛍️</span>
            </div>

            <div className="ci-info">
                <p className="ci-category">{item.category}</p>
                <h4 className="ci-name">{item.name}</h4>
                <p className="ci-unit-price">${item.price.toFixed(2)} each</p>
            </div>

            <div className="ci-qty">
                <button
                    className="qty-btn"
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    aria-label="Decrease quantity"
                >−</button>
                <span className="qty-value">{item.quantity}</span>
                <button
                    className="qty-btn"
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    aria-label="Increase quantity"
                >+</button>
            </div>

            <div className="ci-right">
                <span className="ci-subtotal">${(item.price * item.quantity).toFixed(2)}</span>
                <button
                    className="ci-remove"
                    onClick={() => removeFromCart(item.id)}
                    aria-label={`Remove ${item.name} from cart`}
                    title="Remove item"
                >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="3 6 5 6 21 6" />
                        <path d="M19 6l-1 14H6L5 6" />
                        <path d="M10 11v6M14 11v6" />
                        <path d="M9 6V4h6v2" />
                    </svg>
                </button>
            </div>
        </div>
    )
}
