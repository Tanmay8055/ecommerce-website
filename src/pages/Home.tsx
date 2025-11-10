import React from 'react';
import ProductList from '../components/Products/ProductList';
import { useCart } from '../context/CartContext';

const Home: React.FC = () => {
    const { cartItems } = useCart();

    return (
        <div>
            <h1>Welcome to Our E-Commerce Store</h1>
            <h2>Featured Products</h2>
            <ProductList />
            {cartItems.length > 0 && (
                <div>
                    <h3>Your Cart</h3>
                    <p>You have {cartItems.length} items in your cart.</p>
                </div>
            )}
        </div>
    );
};

export default Home;