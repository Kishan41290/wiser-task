import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import '../styles/CartSummary.css'

export default function CartSummary() {
    const { cartItems, cartTotal, cartCount, clearCart } = useCart()
    const grandTotal = cartTotal

    return (
        <div className="summary-card">
            <h2 className="summary-title">Order Summary</h2>

            <div className="summary-lines">
                {cartItems.map(item => (
                    <div className="summary-line" key={item.id}>
                        <span className="sl-name">
                            {item.name}
                            <em> × {item.quantity}</em>
                        </span>
                        <span className="sl-price">${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                ))}
            </div>

            <div className="summary-divider" />

            <div className="total-row grand-total">
                <span>Total</span>
                <span>${grandTotal.toFixed(2)}</span>
            </div>

            <div className="summary-actions">
                <button
                    className="btn btn-primary checkout-btn"
                    onClick={() => { clearCart() }}
                    disabled={cartCount === 0}
                    id="checkout-btn"
                >
                    Place Order ({cartCount} item{cartCount !== 1 ? 's' : ''})
                </button>
                <Link to="/" className="btn btn-outline continue-btn">
                    Continue Shopping
                </Link>
            </div>
        </div>
    )
}
