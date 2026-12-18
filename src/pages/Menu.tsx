import React, { useState, useMemo } from 'react';
import { Search, Utensils, Filter } from 'lucide-react';
import { useRestaurant } from '../context/RestaurantContext';
import { FoodCard } from '../components/FoodCard';
import { FoodCategory } from '../types';

const categories: FoodCategory[] = [
  'All',
  'Rice Dishes',
  'Beans and Local Dishes',
  'Swallow and Soups',
  'Proteins and Sides',
  'Special Combos',
  'Drinks'
];

export const Menu: React.FC = () => {
  const { foodItems } = useRestaurant();
  const [selectedCategory, setSelectedCategory] = useState<FoodCategory>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredFood = useMemo(() => {
    return foodItems.filter(item => {
      const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
      const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            item.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [foodItems, selectedCategory, searchQuery]);

  return (
    <div className="min-h-screen bg-[#FFF8F2] pb-24">
      
      {/* Header Banner */}
      <section className="bg-[#171717] text-white py-16 md:py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#C62828_1px,transparent_1px)] [background-size:16px_16px]"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center max-w-3xl space-y-4">
          <span className="text-[#F57C00] text-xs font-bold uppercase tracking-widest">
            Our Food Catalogue
          </span>
          <h1 className="font-['Playfair_Display'] text-4xl sm:text-5xl font-extrabold">
            Explore Our Delicious Menu
          </h1>
          <p className="text-stone-300 text-base leading-relaxed">
            Your favourite Nigerian meals, prepared with love, rich spices, and served with unbeatable flavor.
          </p>
        </div>
      </section>

      {/* Search and Category Filter Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-20 mb-12">
        <div className="bg-white rounded-3xl p-6 shadow-lg border border-orange-100 space-y-6">
          
          {/* Search Bar */}
          <div className="relative max-w-2xl mx-auto">
            <Search className="absolute left-4 top-3.5 w-5 h-5 text-stone-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search for your favourite Nigerian meal (e.g. Jollof, Ewa Agoyin, Pounded Yam)..."
              className="w-full pl-12 pr-4 py-3.5 bg-stone-50 border border-stone-200 rounded-2xl text-sm focus:outline-none focus:border-[#C62828] focus:bg-white transition-all shadow-xs"
            />
          </div>

          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none justify-start lg:justify-center">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-5 py-2.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all shadow-xs cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[#C62828] text-white shadow-md'
                    : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

        </div>
      </section>

      {/* Food Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <h2 className="font-['Playfair_Display'] text-2xl font-bold text-[#171717]">
            {selectedCategory} <span className="text-sm font-normal text-stone-500">({filteredFood.length} items)</span>
          </h2>
        </div>

        {filteredFood.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center max-w-md mx-auto border border-stone-200 shadow-sm space-y-4">
            <div className="w-16 h-16 bg-orange-100 text-[#F57C00] rounded-full flex items-center justify-center mx-auto">
              <Utensils className="w-8 h-8" />
            </div>
            <h3 className="font-['Playfair_Display'] text-xl font-bold text-[#171717]">No Meals Found</h3>
            <p className="text-stone-600 text-sm">
              We couldn't find any meals matching your search or category filter. Try clearing your search.
            </p>
            <button
              onClick={() => { setSearchQuery(''); setSelectedCategory('All'); }}
              className="bg-[#C62828] text-white text-xs font-semibold px-6 py-3 rounded-xl transition-colors"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredFood.map(food => (
              <FoodCard key={food.id} food={food} />
            ))}
          </div>
        )}
      </section>

    </div>
  );
};
