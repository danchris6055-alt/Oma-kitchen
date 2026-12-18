import React from 'react';
import { FoodItem } from '../types';
import { ShoppingBag, CheckCircle2, XCircle } from 'lucide-react';
import { useRestaurant } from '../context/RestaurantContext';

interface FoodCardProps {
  food: FoodItem;
}

export const FoodCard: React.FC<FoodCardProps> = ({ food }) => {
  const { openOrderModal, addToCart } = useRestaurant();

  const formatNaira = (amount: number) => {
    return `₦${amount.toLocaleString()}`;
  };

  const handleOrderClick = () => {
    if (!food.is_available) return;
    openOrderModal(food);
  };

  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-stone-100 flex flex-col group">
      {/* Food Image Container */}
      <div className="relative h-52 overflow-hidden bg-stone-100">
        <img
          src={food.image_url}
          alt={food.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute top-3 left-3">
          <span className="bg-white/90 backdrop-blur-xs text-[#171717] text-xs font-semibold px-3 py-1 rounded-full shadow-xs">
            {food.category}
          </span>
        </div>
        <div className="absolute top-3 right-3">
          {food.is_available ? (
            <span className="bg-emerald-600/90 text-white text-[11px] font-medium px-2.5 py-0.5 rounded-full flex items-center gap-1 shadow-xs">
              <CheckCircle2 className="w-3 h-3" /> Available
            </span>
          ) : (
            <span className="bg-rose-600/90 text-white text-[11px] font-medium px-2.5 py-0.5 rounded-full flex items-center gap-1 shadow-xs">
              <XCircle className="w-3 h-3" /> Sold Out
            </span>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-start justify-between gap-2 mb-2">
            <h3 className="font-['Playfair_Display'] text-xl font-bold text-[#171717] group-hover:text-[#C62828] transition-colors">
              {food.name}
            </h3>
            <span className="text-lg font-bold text-[#C62828] shrink-0">
              {formatNaira(food.price)}
            </span>
          </div>
          <p className="text-stone-600 text-sm line-clamp-2 leading-relaxed mb-4">
            {food.description}
          </p>
        </div>

        {/* Action Button */}
        <div className="pt-3 border-t border-stone-100 flex items-center justify-between gap-3">
          <button
            onClick={() => addToCart(food, 1)}
            disabled={!food.is_available}
            className="text-xs font-semibold text-[#171717] hover:text-[#C62828] transition-colors disabled:opacity-40 cursor-pointer"
          >
            + Add to Order
          </button>
          
          <button
            onClick={handleOrderClick}
            disabled={!food.is_available}
            className="bg-[#F57C00] hover:bg-[#E65100] text-white text-xs font-medium px-4 py-2 rounded-xl transition-all shadow-xs flex items-center gap-1.5 disabled:bg-stone-300 disabled:cursor-not-allowed cursor-pointer"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>Order Now</span>
          </button>
        </div>
      </div>
    </div>
  );
};
