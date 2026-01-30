import { ShoppingBag, ChevronRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';

export default function CartSummary() {
    const { cartCount, cartTotal } = useCart();
    const navigate = useNavigate();

    if (cartCount === 0) return null;

    return (
        <div className="fixed bottom-0 left-0 right-0 p-4 pb-6 bg-gradient-to-t from-white via-white to-transparent z-50">
            <div
                onClick={() => navigate('/checkout')}
                className="max-w-3xl mx-auto bg-gray-900 text-white rounded-2xl shadow-xl p-4 flex items-center justify-between cursor-pointer hover:bg-gray-800 transition-colors active:scale-95 transform"
            >
                <div className="flex items-center gap-3">
                    <div className="relative">
                        <div className="bg-gray-700 p-2 rounded-lg">
                            <ShoppingBag size={20} className="text-white" />
                        </div>
                        <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center border border-gray-900">{cartCount}</span>
                    </div>
                    <div className="flex flex-col">
                        <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Total</span>
                        <span className="font-bold text-lg leading-none">₹{cartTotal}</span>
                    </div>
                </div>

                <div className="flex items-center gap-2">
                    <span className="font-bold text-sm">Checkout</span>
                    <ChevronRight size={18} className="text-gray-400" />
                </div>
            </div>
        </div>
    );
}
