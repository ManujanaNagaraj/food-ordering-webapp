import { useState } from 'react';
import { Search } from 'lucide-react';
import FoodCard from '../components/FoodCard';
import CartSummary from '../components/CartSummary';
import { menuItems, categories } from '../data/menuData';

export default function CustomerMenu() {
    const [activeCategory, setActiveCategory] = useState("All");
    const [searchQuery, setSearchQuery] = useState("");

    const categoryIcons = {
        "All": "🍽️",
        "Burger": "🍔",
        "Pizza": "🍕",
        "Fries": "🍟",
        "Drinks": "🥤",
        "Desserts": "🍰",
        "Sides": "🍟",
        "Beverages": "🥤"
    };

    const filteredItems = menuItems.filter(item => {
        const matchesCategory = activeCategory === "All" || item.category === activeCategory;
        const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    return (
        <div className="pb-24 bg-white min-h-screen">
            {/* Header */}
            <div className="bg-white sticky top-0 z-10 shadow-sm pt-6 pb-4 px-6">
                <div className="flex justify-between items-start mb-4">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">Break Point Café</h1>
                        <p className="text-sm text-gray-500 flex items-center gap-1 mt-1">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                            Table 12
                        </p>
                    </div>
                    <span className="bg-green-100 text-green-700 text-xs font-medium px-3 py-1.5 rounded-full flex items-center gap-1">
                        ✦ Open Now
                    </span>
                </div>

                {/* Search Bar */}
                <div className="relative mb-4">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                        type="text"
                        placeholder="Search for dishes..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-10 pr-4 py-3 bg-gray-50 border-none rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm"
                    />
                </div>

                {/* Category Scroll */}
                <div className="flex overflow-x-auto gap-2 pb-2 hide-scrollbar">
                    {categories.map(cat => (
                        <button
                            key={cat}
                            onClick={() => setActiveCategory(cat)}
                            className={`px-4 py-2 rounded-full whitespace-nowrap text-sm font-medium transition-all flex items-center gap-2 ${activeCategory === cat
                                    ? "bg-orange-500 text-white shadow-lg"
                                    : "bg-white text-gray-700 border border-gray-200 hover:border-orange-300"
                                }`}
                        >
                            <span>{categoryIcons[cat] || "🍽️"}</span>
                            {cat}
                        </button>
                    ))}
                </div>
            </div>

            {/* Menu Grid */}
            <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredItems.map(item => (
                    <FoodCard key={item.id} item={item} />
                ))}
            </div>

            {filteredItems.length === 0 && (
                <div className="text-center py-12">
                    <p className="text-gray-400 text-lg">No items found</p>
                </div>
            )}

            <CartSummary />
        </div>
    );
}
