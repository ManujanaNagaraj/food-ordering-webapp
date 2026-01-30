import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { CheckCircle, Clock, ShoppingBag, Home } from 'lucide-react';

export default function OrderSuccess() {
    const navigate = useNavigate();
    const { orderId } = useParams();
    const [orderDetails, setOrderDetails] = useState(null);

    useEffect(() => {
        // Retrieve order details from sessionStorage
        const storedOrder = sessionStorage.getItem('lastOrder');
        if (storedOrder) {
            const order = JSON.parse(storedOrder);
            setOrderDetails(order);
        } else {
            // If no order found, redirect to home
            navigate('/');
        }
    }, [navigate]);

    if (!orderDetails) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
            <div className="max-w-md w-full">
                {/* Success Animation */}
                <div className="text-center mb-8">
                    <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-4 animate-bounce">
                        <CheckCircle size={48} className="text-green-600" />
                    </div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">Order Placed!</h1>
                    <p className="text-gray-600">Your order has been successfully placed</p>
                </div>

                {/* Order Details Card */}
                <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden mb-6">
                    {/* Order ID */}
                    <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-6 text-center">
                        <p className="text-sm font-medium opacity-90 mb-1">Order ID</p>
                        <p className="text-2xl font-bold tracking-wide">{orderDetails.orderId}</p>
                    </div>

                    {/* Estimated Time */}
                    <div className="p-6 border-b border-gray-100">
                        <div className="flex items-center gap-3">
                            <div className="bg-orange-100 p-3 rounded-full">
                                <Clock size={24} className="text-orange-600" />
                            </div>
                            <div>
                                <p className="text-sm text-gray-500">Estimated Time</p>
                                <p className="font-bold text-gray-900">15-30 minutes</p>
                            </div>
                        </div>
                    </div>

                    {/* Table Number */}
                    <div className="px-6 py-4 bg-gray-50 border-b border-gray-100">
                        <div className="flex justify-between items-center">
                            <span className="text-gray-600">Table Number</span>
                            <span className="font-bold text-gray-900">#{orderDetails.tableNumber}</span>
                        </div>
                    </div>

                    {/* Order Items */}
                    <div className="p-6 border-b border-gray-100">
                        <h3 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
                            <ShoppingBag size={18} />
                            Order Summary
                        </h3>
                        <div className="space-y-2">
                            {orderDetails.items.map((item, index) => (
                                <div key={index} className="flex justify-between text-sm">
                                    <span className="text-gray-600">
                                        {item.name} × {item.qty}
                                    </span>
                                    <span className="text-gray-900 font-medium">₹{item.price * item.qty}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Bill Summary */}
                    <div className="p-6">
                        <div className="space-y-2">
                            <div className="flex justify-between text-sm text-gray-600">
                                <span>Subtotal</span>
                                <span>₹{orderDetails.subtotal}</span>
                            </div>
                            <div className="flex justify-between text-sm text-gray-600">
                                <span>GST (5%)</span>
                                <span>₹{orderDetails.tax}</span>
                            </div>
                            <div className="flex justify-between text-sm text-gray-600">
                                <span>Service Charge</span>
                                <span>₹{orderDetails.serviceCharge}</span>
                            </div>
                            <div className="border-t border-gray-200 pt-2 mt-2">
                                <div className="flex justify-between font-bold text-lg">
                                    <span className="text-gray-900">Total Paid</span>
                                    <span className="text-green-600">₹{orderDetails.grandTotal}</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Special Instructions */}
                    {orderDetails.instructions && (
                        <div className="px-6 pb-6">
                            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
                                <p className="text-xs font-medium text-yellow-800 mb-1">Special Instructions</p>
                                <p className="text-sm text-yellow-900">{orderDetails.instructions}</p>
                            </div>
                        </div>
                    )}
                </div>

                {/* Action Buttons */}
                <div className="space-y-3">
                    <button
                        onClick={() => navigate('/')}
                        className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-4 rounded-xl font-bold hover:from-blue-700 hover:to-blue-800 transition-all shadow-lg hover:shadow-xl active:scale-95 flex items-center justify-center gap-2"
                    >
                        <Home size={20} />
                        Order More
                    </button>
                    <button
                        onClick={() => alert('Track order feature coming soon!')}
                        className="w-full bg-white text-gray-700 py-4 rounded-xl font-bold border-2 border-gray-300 hover:border-blue-600 hover:text-blue-600 transition-all active:scale-95"
                    >
                        Track Order
                    </button>
                </div>

                {/* Footer Note */}
                <p className="text-center text-sm text-gray-500 mt-6">
                    Your food will be served at your table soon. Thank you for ordering! 🍽️
                </p>
            </div>
        </div>
    );
}
