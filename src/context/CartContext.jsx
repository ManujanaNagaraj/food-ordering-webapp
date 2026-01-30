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

    return (
        <CartContext.Provider value={{ items, addToCart, removeFromCart, getItemQty, cartTotal, cartCount }}>
            {children}
        </CartContext.Provider>
    );
}

export const useCart = () => useContext(CartContext);
