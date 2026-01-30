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
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden flex flex-col h-full transform transition-all duration-300 hover:shadow-xl">
            <div className="relative h-48 overflow-hidden">
                <ImageWithFallback
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform hover:scale-105 duration-300"
                />
                {item.isPopular && (
                    <div className="absolute top-3 left-3">
                        <span className="bg-orange-500 text-white text-xs px-3 py-1.5 rounded-full font-medium shadow-lg flex items-center gap-1">
                            ⭐ Popular
                        </span>
                    </div>
                )}
                <div className="absolute bottom-3 left-3">
                    {item.isVeg ? (
                        <span className="bg-white text-green-600 text-xs px-2 py-1 rounded font-bold border-2 border-green-600 shadow-sm">■ VEG</span>
                    ) : (
                        <span className="bg-white text-red-600 text-xs px-2 py-1 rounded font-bold border-2 border-red-600 shadow-sm">■ NON-VEG</span>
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
                        <div className="flex items-center bg-orange-50 rounded-lg border border-orange-200 shadow-sm overflow-hidden">
                            <button
                                onClick={handleRemoveFromCart}
                                className="w-9 h-9 flex items-center justify-center text-orange-600 hover:bg-orange-100 active:bg-orange-200 transition-colors"
                                aria-label="Decrease quantity"
                            >
                                <Minus size={16} />
                            </button>
                            <span className="w-8 text-center font-bold text-orange-800 text-sm">{qty}</span>
                            <button
                                onClick={handleAddToCart}
                                className="w-9 h-9 flex items-center justify-center text-orange-600 hover:bg-orange-100 active:bg-orange-200 transition-colors"
                                aria-label="Increase quantity"
                            >
                                <Plus size={16} />
                            </button>
                        </div>
                    ) : (
                        <button
                            onClick={handleAddToCart}
                            className="bg-orange-500 text-white py-2 px-5 rounded-lg hover:bg-orange-600 active:bg-orange-700 transition-colors flex items-center gap-2 shadow-md hover:shadow-lg transform active:scale-95 font-medium"
                        >
                            <Plus size={18} />
                            <span>Add</span>
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}
