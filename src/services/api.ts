import axios from 'axios';
import { Product, CartItem } from '../types';

const API_URL = 'https://api.example.com/products';

export const fetchProducts = async (): Promise<Product[]> => {
    const response = await axios.get<Product[]>(API_URL);
    return response.data;
};

export const fetchProductById = async (id: string): Promise<Product> => {
    const response = await axios.get<Product>(`${API_URL}/${id}`);
    return response.data;
};

export const addToCart = async (cartItem: CartItem): Promise<void> => {
    // Logic to add item to cart (e.g., save to local storage or send to backend)
};

export const removeFromCart = async (id: string): Promise<void> => {
    // Logic to remove item from cart (e.g., update local storage or send to backend)
};