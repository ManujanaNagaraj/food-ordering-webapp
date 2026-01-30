import { Plus } from 'lucide-react';
import ImageWithFallback from './ImageWithFallback';

export default function FoodCard({ item }) {
    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden flex flex-col h-full">
            <div className="relative h-48 overflow-hidden">
                <ImageWithFallback
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform hover:scale-105 duration-300"
                />
                <div className="absolute top-2 right-2">
                    {item.isVeg ? (
                        <span className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded-full font-medium border border-green-200">Veg</span>
                    ) : (
                        <span className="bg-red-100 text-red-700 text-xs px-2 py-1 rounded-full font-medium border border-red-200">Non-Veg</span>
                    )}
                </div>
            </div>

            <div className="p-4 flex flex-col flex-grow">
                <div className="flex justify-between items-start mb-2">
                    <h3 className="font-bold text-gray-800 text-lg leading-tight">{item.name}</h3>
                </div>
                <p className="text-gray-500 text-sm mb-4 line-clamp-2 flex-grow">{item.description}</p>

                <div className="flex items-center justify-between mt-auto">
                    <span className="font-bold text-lg">₹{item.price}</span>
                    <button className="bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2 px-4 shadow-md active:scale-95 transform">
                        <Plus size={18} /> Add
                    </button>
                </div>
            </div>
        </div>
    );
}
