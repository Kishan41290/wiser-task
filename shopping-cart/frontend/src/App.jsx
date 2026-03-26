import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { CartProvider } from './context/CartContext'
import { ToastProvider } from './context/ToastContext'
import Navbar from './components/Navbar'
import Products from './pages/Products'
import Cart from './pages/Cart'

function App() {
    return (
        <Router>
            <ToastProvider>
                <CartProvider>
                    <div className="app">
                        <Navbar />
                        <Routes>
                            <Route path="/" element={<Products />} />
                            <Route path="/cart" element={<Cart />} />
                        </Routes>
                    </div>
                </CartProvider>
            </ToastProvider>
        </Router>
    )
}

export default App
