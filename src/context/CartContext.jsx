import { createContext, useContext, useState } from 'react';

const CartContext = createContext();

export function CartProvider({ children }) {
    const [items, setItems] = useState([]);

    const addToCart = (item) => {
        setItems(prev => {
            const existing = prev.find(i => i.id === item.id);
            if (existing) {
                return prev.map(i => i.id === item.id ? { ...i, qty: i.qty + 1 } : i);
            }
            return [...prev, { ...item, qty: 1 }];
        });
    };

    const removeFromCart = (itemId) => {
        setItems(prev => {
            const existing = prev.find(i => i.id === itemId);
            if (!existing) return prev;

            if (existing.qty > 1) {
                return prev.map(i => i.id === itemId ? { ...i, qty: i.qty - 1 } : i);
            }
            return prev.filter(i => i.id !== itemId);
        });
    };

    const getItemQty = (itemId) => {
        return items.find(i => i.id === itemId)?.qty || 0;
    };

    const cartTotal = items.reduce((sum, item) => sum + (item.price * item.qty), 0);
    const cartCount = items.reduce((sum, item) => sum + item.qty, 0);

    const clearCart = () => {
        setItems([]);
    };

    const placeOrder = (tableNumber, instructions) => {
        // Generate a random order ID
        const orderId = 'ORD' + Date.now().toString().slice(-8);

        // Store order details (in a real app, this would go to a backend)
        const orderDetails = {
            orderId,
            items: [...items],
            tableNumber,
            instructions,
            subtotal: cartTotal,
            tax: Math.round(cartTotal * 0.05),
            serviceCharge: 20,
            grandTotal: cartTotal + Math.round(cartTotal * 0.05) + 20,
            timestamp: new Date().toISOString(),
            status: 'pending'
        };

        // Store in sessionStorage for the success page
        sessionStorage.setItem('lastOrder', JSON.stringify(orderDetails));

        // Clear the cart
        clearCart();

        return orderId;
    };

    return (
        <CartContext.Provider value={{ items, addToCart, removeFromCart, getItemQty, cartTotal, cartCount, clearCart, placeOrder }}>
            {children}
        </CartContext.Provider>
    );
}

export const useCart = () => useContext(CartContext);
