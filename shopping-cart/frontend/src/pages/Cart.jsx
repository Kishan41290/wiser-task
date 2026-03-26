import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import CartItem from '../components/CartItem'
import CartSummary from '../components/CartSummary'

export default function CartPage() {
    const { cartItems } = useCart()

    return (
        <main className="container animate-fade-in" style={{ padding: '2rem 0 5rem' }}>
            <div style={{ marginBottom: '2.5rem' }}>

                {cartItems.length === 0 ? (
                    <div className="empty-state animate-fade-in-up">
                        <div className="empty-icon" style={{ fontSize: '5rem' }}>🛒</div>
                        <h2>Your cart is empty</h2>
                        <p>Explore our products and find something you love!</p>
                        <Link to="/" className="btn btn-primary">Start Shopping</Link>
                    </div>
                ) : (
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: '2.5rem', alignItems: 'start' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            {cartItems.map(item => (
                                <CartItem key={item.id} item={item} />
                            ))}
                        </div>
                        <aside style={{ position: 'sticky', top: '100px' }}>
                            <CartSummary />
                        </aside>
                    </div>
                )}
            </div>
        </main>
    )
}
