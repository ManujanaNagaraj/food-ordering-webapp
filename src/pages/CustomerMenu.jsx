import { useState } from 'react';
import FoodCard from '../components/FoodCard';
import CartSummary from '../components/CartSummary';
import { menuItems, categories } from '../data/menuData';

export default function CustomerMenu() {
    const [activeCategory, setActiveCategory] = useState("All");

    const filteredItems = activeCategory === "All"
        ? menuItems
        : menuItems.filter(item => item.category === activeCategory);

    return (
        <div className="pb-24">
            {/* Header */}
            <div className="bg-white sticky top-0 z-10 shadow-sm pt-4 pb-2 px-4">
                <div className="flex justify-between items-center mb-4">
                    <h1 className="text-2xl font-bold text-gray-900">Break Point 🍔</h1>
                </div>

                {/* Category Scroll */}
                <div className="flex overflow-x-auto gap-2 pb-2 hide-scrollbar">
                    {categories.map(cat => (
                        <button
                            key={cat}
                            onClick={() => setActiveCategory(cat)}
                            className={`px-4 py-2 rounded-full whitespace-nowrap text-sm font-medium transition-colors ${activeCategory === cat
                                ? "bg-blue-600 text-white shadow-md"
                                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                                }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
            </div>

            {/* Menu Grid */}
            <div className="p-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredItems.map(item => (
                    <FoodCard key={item.id} item={item} />
                ))}
            </div>

            <CartSummary />
        </div>
    );
}
