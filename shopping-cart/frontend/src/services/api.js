import axios from 'axios'

const API_BASE = import.meta.env.VITE_API_URL || '/api'

const api = axios.create({
    baseURL: API_BASE,
    headers: { 'Accept': 'application/json' },
})

export const fetchProducts = async () => {
    const res = await api.get('/products')
    return res.data
}

export const fetchProduct = async (id) => {
    const res = await api.get(`/products/${id}`)
    return res.data
}
