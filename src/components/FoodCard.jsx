import { Plus, Minus } from 'lucide-react';
import ImageWithFallback from './ImageWithFallback';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';

export default function FoodCard({ item }) {
    const { addToCart, removeFromCart, getItemQty } = useCart();
    const { showToast } = useToast();
    const qty = getItemQty(item.id);

    const handleAddToCart = () => {
        addToCart(item);
        if (qty === 0) {
            showToast(`${item.name} added to cart!`, 'success');
        }
    };

    const handleRemoveFromCart = () => {
        removeFromCart(item.id);
        if (qty === 1) {
            showToast(`${item.name} removed from cart`, 'info');
        }
    };

    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden flex flex-col h-full transform transition-all duration-300 hover:shadow-md">
            <div className="relative h-48 overflow-hidden">
                <ImageWithFallback
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform hover:scale-105 duration-300"
                />
                <div className="absolute top-2 right-2">
                    {item.isVeg ? (
                        <span className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded-full font-medium border border-green-200 shadow-sm">Veg</span>
                    ) : (
                        <span className="bg-red-100 text-red-700 text-xs px-2 py-1 rounded-full font-medium border border-red-200 shadow-sm">Non-Veg</span>
                    )}
                </div>
            </div>

            <div className="p-4 flex flex-col flex-grow">
                <div className="flex justify-between items-start mb-2">
                    <h3 className="font-bold text-gray-800 text-lg leading-tight">{item.name}</h3>
                </div>
                <p className="text-gray-500 text-sm mb-4 line-clamp-2 flex-grow">{item.description}</p>

                <div className="flex items-center justify-between mt-auto">
                    <span className="font-bold text-lg text-gray-900">₹{item.price}</span>

                    {qty > 0 ? (
                        <div className="flex items-center bg-blue-50 rounded-lg border border-blue-100 shadow-sm overflow-hidden">
                            <button
                                onClick={handleRemoveFromCart}
                                className="w-9 h-9 flex items-center justify-center text-blue-600 hover:bg-blue-100 active:bg-blue-200 transition-colors"
                                aria-label="Decrease quantity"
                            >
                                <Minus size={16} />
                            </button>
                            <span className="w-8 text-center font-bold text-blue-800 text-sm">{qty}</span>
                            <button
                                onClick={handleAddToCart}
                                className="w-9 h-9 flex items-center justify-center text-blue-600 hover:bg-blue-100 active:bg-blue-200 transition-colors"
                                aria-label="Increase quantity"
                            >
                                <Plus size={16} />
                            </button>
                        </div>
                    ) : (
                        <button
                            onClick={handleAddToCart}
                            className="bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 active:bg-blue-800 transition-colors flex items-center gap-2 shadow-md hover:shadow-lg transform active:scale-95"
                        >
                            <Plus size={18} />
                            <span className="font-medium">Add</span>
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}
