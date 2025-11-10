// src/utils/helpers.ts

export const formatPrice = (price: number): string => {
    return `$${price.toFixed(2)}`;
};

export const calculateTotal = (items: { price: number; quantity: number }[]): number => {
    return items.reduce((total, item) => total + item.price * item.quantity, 0);
};

export const isInCart = (id: number, cartItems: { id: number }[]): boolean => {
    return cartItems.some(item => item.id === id);
};