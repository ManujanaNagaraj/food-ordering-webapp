import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { ArrowLeft, Plus, Minus, Trash2, ShoppingBag } from 'lucide-react';
import ImageWithFallback from '../components/ImageWithFallback';

export default function Checkout() {
    const navigate = useNavigate();
    const { items, addToCart, removeFromCart, cartTotal, placeOrder } = useCart();
    const [tableNumber, setTableNumber] = useState('');
    const [specialInstructions, setSpecialInstructions] = useState('');
    const [isPlacingOrder, setIsPlacingOrder] = useState(false);
    const [error, setError] = useState('');

    // Calculate charges
    const subtotal = cartTotal;
    const tax = Math.round(subtotal * 0.05); // 5% GST
    const serviceCharge = 20;
    const grandTotal = subtotal + tax + serviceCharge;

    const handlePlaceOrder = async () => {
        setError('');

        // Validation
        if (!tableNumber || tableNumber.trim() === '') {
            setError('Please enter your table number');
            return;
        }

        if (items.length === 0) {
            setError('Your cart is empty');
            return;
        }

        setIsPlacingOrder(true);

        // Simulate API call delay
        await new Promise(resolve => setTimeout(resolve, 1000));

        // Place order and get order ID
        const orderId = placeOrder(tableNumber, specialInstructions);

        // Navigate to success page
        navigate(`/order-success/${orderId}`);
    };

    if (items.length === 0) {
        return (
            <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4">
                <ShoppingBag size={64} className="text-gray-300 mb-4" />
                <h2 className="text-2xl font-bold text-gray-800 mb-2">Your cart is empty</h2>
                <p className="text-gray-500 mb-6">Add some delicious items to get started!</p>
                <button
                    onClick={() => navigate('/')}
                    className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
                >
                    <ArrowLeft size={20} />
                    Back to Menu
                </button>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 pb-8">
            {/* Header */}
            <div className="bg-white sticky top-0 z-10 shadow-sm">
                <div className="max-w-2xl mx-auto px-4 py-4">
                    <div className="flex items-center gap-3">
                        <button
                            onClick={() => navigate('/')}
                            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                        >
                            <ArrowLeft size={24} className="text-gray-700" />
                        </button>
                        <div>
                            <h1 className="text-2xl font-bold text-gray-900">Checkout</h1>
                            <p className="text-sm text-gray-500">{items.length} item(s) in cart</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="max-w-2xl mx-auto px-4 py-6 space-y-6">
                {/* Cart Items */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="p-4 bg-gray-50 border-b border-gray-100">
                        <h2 className="font-bold text-lg text-gray-800">Order Items</h2>
                    </div>
                    <div className="divide-y divide-gray-100">
                        {items.map(item => (
                            <div key={item.id} className="p-4 flex gap-4">
                                <div className="w-20 h-20 rounded-lg overflow-hidden flex-shrink-0">
                                    <ImageWithFallback
                                        src={item.image}
                                        alt={item.name}
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <div className="flex-grow">
                                    <h3 className="font-bold text-gray-800">{item.name}</h3>
                                    <p className="text-sm text-gray-500">₹{item.price} each</p>
                                    <div className="flex items-center justify-between mt-2">
                                        <div className="flex items-center bg-blue-50 rounded-lg border border-blue-100 overflow-hidden">
                                            <button
                                                onClick={() => removeFromCart(item.id)}
                                                className="w-8 h-8 flex items-center justify-center text-blue-600 hover:bg-blue-100 transition-colors"
                                            >
                                                {item.qty === 1 ? <Trash2 size={14} /> : <Minus size={14} />}
                                            </button>
                                            <span className="w-8 text-center font-bold text-blue-800 text-sm">{item.qty}</span>
                                            <button
                                                onClick={() => addToCart(item)}
                                                className="w-8 h-8 flex items-center justify-center text-blue-600 hover:bg-blue-100 transition-colors"
                                            >
                                                <Plus size={14} />
                                            </button>
                                        </div>
                                        <span className="font-bold text-gray-900">₹{item.price * item.qty}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Bill Details */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
                    <h2 className="font-bold text-lg text-gray-800 mb-4">Bill Details</h2>
                    <div className="space-y-2">
                        <div className="flex justify-between text-gray-600">
                            <span>Subtotal</span>
                            <span>₹{subtotal}</span>
                        </div>
                        <div className="flex justify-between text-gray-600">
                            <span>GST (5%)</span>
                            <span>₹{tax}</span>
                        </div>
                        <div className="flex justify-between text-gray-600">
                            <span>Service Charge</span>
                            <span>₹{serviceCharge}</span>
                        </div>
                        <div className="border-t border-gray-200 pt-2 mt-2">
                            <div className="flex justify-between font-bold text-lg text-gray-900">
                                <span>Grand Total</span>
                                <span>₹{grandTotal}</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Order Details */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
                    <h2 className="font-bold text-lg text-gray-800 mb-4">Order Details</h2>
                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Table Number <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="text"
                                value={tableNumber}
                                onChange={(e) => setTableNumber(e.target.value)}
                                placeholder="e.g., 5"
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Special Instructions (Optional)
                            </label>
                            <textarea
                                value={specialInstructions}
                                onChange={(e) => setSpecialInstructions(e.target.value)}
                                placeholder="e.g., No onions, extra spicy, etc."
                                rows={3}
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                            />
                        </div>
                    </div>
                </div>

                {/* Error Message */}
                {error && (
                    <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
                        {error}
                    </div>
                )}

                {/* Place Order Button */}
                <button
                    onClick={handlePlaceOrder}
                    disabled={isPlacingOrder}
                    className={`w-full py-4 rounded-xl font-bold text-lg shadow-lg transition-all ${isPlacingOrder
                            ? 'bg-gray-400 cursor-not-allowed'
                            : 'bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 active:scale-95'
                        } text-white`}
                >
                    {isPlacingOrder ? 'Placing Order...' : `Place Order - ₹${grandTotal}`}
                </button>
            </div>
        </div>
    );
}
