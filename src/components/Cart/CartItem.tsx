import React from 'react';

interface CartItemProps {
    id: number;
    name: string;
    price: number;
    quantity: number;
    onRemove: (id: number) => void;
    onQuantityChange: (id: number, quantity: number) => void;
}

const CartItem: React.FC<CartItemProps> = ({ id, name, price, quantity, onRemove, onQuantityChange }) => {
    const handleQuantityChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
        onQuantityChange(id, Number(event.target.value));
    };

    return (
        <div className="cart-item">
            <h3>{name}</h3>
            <p>Price: ${price.toFixed(2)}</p>
            <select value={quantity} onChange={handleQuantityChange}>
                {[...Array(10).keys()].map((num) => (
                    <option key={num} value={num + 1}>{num + 1}</option>
                ))}
            </select>
            <button onClick={() => onRemove(id)}>Remove</button>
        </div>
    );
};

export default CartItem;