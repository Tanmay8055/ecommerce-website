import React, { useContext } from 'react';
import { CartContext } from '../../context/CartContext';
import CartItem from './CartItem';

const Cart: React.FC = () => {
    const { cartItems, totalAmount } = useContext(CartContext);

    return (
        <div className="cart">
            <h2>Your Shopping Cart</h2>
            {cartItems.length === 0 ? (
                <p>Your cart is empty.</p>
            ) : (
                <div>
                    {cartItems.map(item => (
                        <CartItem key={item.id} item={item} />
                    ))}
                    <h3>Total Amount: ${totalAmount.toFixed(2)}</h3>
                </div>
            )}
        </div>
    );
};

export default Cart;