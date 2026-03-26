import { createContext, useContext, useReducer, useEffect, useMemo } from 'react'
import { useToast } from './ToastContext'

const CartContext = createContext()

const cartReducer = (state, action) => {
    switch (action.type) {
        case 'ADD_TO_CART': {
            const existing = state.find(item => item.id === action.payload.id)
            if (existing) {
                return state.map(item =>
                    item.id === action.payload.id ? { ...item, quantity: item.quantity + 1 } : item
                )
            }
            return [...state, { ...action.payload, quantity: 1 }]
        }
        case 'REMOVE_FROM_CART':
            return state.filter(item => item.id !== action.payload)
        case 'UPDATE_QUANTITY':
            return state.map(item =>
                item.id === action.payload.id ? { ...item, quantity: Math.max(1, action.payload.quantity) } : item
            )
        case 'CLEAR_CART':
            return []
        case 'SET_CART':
            return action.payload
        default:
            return state
    }
}

export const CartProvider = ({ children }) => {
    const [cartItems, dispatch] = useReducer(cartReducer, [], () => {
        const localData = localStorage.getItem('cart')
        return localData ? JSON.parse(localData) : []
    })

    const { showToast } = useToast()

    useEffect(() => {
        localStorage.setItem('cart', JSON.stringify(cartItems))
    }, [cartItems])

    const cartCount = useMemo(() => cartItems.reduce((acc, item) => acc + item.quantity, 0), [cartItems])
    const cartTotal = useMemo(() => cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0), [cartItems])

    const addToCart = (product) => {
        dispatch({ type: 'ADD_TO_CART', payload: product })
        showToast(`${product.name} added to cart!`, 'success')
    }

    const removeFromCart = (id) => {
        dispatch({ type: 'REMOVE_FROM_CART', payload: id })
        showToast('Item removed from cart', 'info')
    }

    const updateQuantity = (id, quantity) => {
        dispatch({ type: 'UPDATE_QUANTITY', payload: { id, quantity } })
    }

    const clearCart = () => {
        dispatch({ type: 'CLEAR_CART' })
        showToast('Ordered placed successfully!', 'success')
    }

    const isInCart = (id) => cartItems.some(item => item.id === id)

    return (
        <CartContext.Provider value={{
            cartItems,
            cartCount,
            cartTotal,
            addToCart,
            removeFromCart,
            updateQuantity,
            clearCart,
            isInCart
        }}>
            {children}
        </CartContext.Provider>
    )
}

export const useCart = () => {
    const context = useContext(CartContext)
    if (!context) throw new Error('useCart must be used within a CartProvider')
    return context
}
