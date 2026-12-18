import React, { useState } from 'react';
import { Search, Plus, Trash2, Edit2, CheckCircle2, XCircle, Star, Image as ImageIcon } from 'lucide-react';
import { useRestaurant } from '../../context/RestaurantContext';
import { Link } from 'react-router-dom';
import { FoodItem, FoodCategory } from '../../types';

export const AdminMenu: React.FC = () => {
  const { foodItems, updateFoodItem, deleteFoodItem } = useRestaurant();
  const [search, setSearch] = useState('');
  const [editingFood, setEditingFood] = useState<FoodItem | null>(null);

  const filtered = foodItems.filter(f => 
    f.name.toLowerCase().includes(search.toLowerCase()) || 
    f.category.toLowerCase().includes(search.toLowerCase())
  );

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && editingFood) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setEditingFood({ ...editingFood, image_url: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSaveEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingFood) return;
    await updateFoodItem(editingFood.id, {
      name: editingFood.name,
      description: editingFood.description,
      price: Number(editingFood.price),
      category: editingFood.category,
      image_url: editingFood.image_url,
      is_available: editingFood.is_available,
      is_featured: editingFood.is_featured
    });
    setEditingFood(null);
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl shadow-sm border border-stone-200">
        <div>
          <h2 className="font-['Playfair_Display'] text-2xl font-bold text-[#171717]">Manage Menu</h2>
          <p className="text-xs text-stone-500">Add, edit prices, descriptions, availability, and featured status.</p>
        </div>
        <Link
          to="/admin/add-food"
          className="bg-[#C62828] hover:bg-[#B71C1C] text-white text-xs font-semibold px-5 py-3 rounded-xl transition-all shadow flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Food</span>
        </Link>
      </div>

      {/* Search and Table */}
      <div className="bg-white rounded-3xl shadow-sm border border-stone-200 overflow-hidden">
        <div className="p-6 border-b border-stone-200">
          <div className="relative max-w-md">
            <Search className="absolute left-3.5 top-3 w-4 h-4 text-stone-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search food by name or category..."
              className="w-full pl-10 pr-4 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-sm focus:outline-none focus:border-[#C62828]"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-stone-50 text-stone-700 uppercase tracking-wider text-[11px] border-b border-stone-200">
                <th className="py-4 px-6">Food Item</th>
                <th className="py-4 px-6">Category</th>
                <th className="py-4 px-6">Price</th>
                <th className="py-4 px-6">Status</th>
                <th className="py-4 px-6">Featured</th>
                <th className="py-4 px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-200">
              {filtered.map(food => (
                <tr key={food.id} className="hover:bg-stone-50/80 transition-colors">
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3">
                      <img src={food.image_url} alt={food.name} className="w-12 h-12 rounded-xl object-cover shadow-xs" />
                      <div>
                        <strong className="block text-[#171717] font-semibold">{food.name}</strong>
                        <span className="text-xs text-stone-500 line-clamp-1">{food.description}</span>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-6 text-stone-600 font-medium text-xs">{food.category}</td>
                  <td className="py-4 px-6 font-bold text-[#C62828]">₦{food.price.toLocaleString()}</td>
                  <td className="py-4 px-6">
                    <button
                      onClick={() => updateFoodItem(food.id, { is_available: !food.is_available })}
                      className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold cursor-pointer ${
                        food.is_available ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'
                      }`}
                    >
                      {food.is_available ? <CheckCircle2 className="w-3.5 h-3.5" /> : <XCircle className="w-3.5 h-3.5" />}
                      <span>{food.is_available ? 'Available' : 'Sold Out'}</span>
                    </button>
                  </td>
                  <td className="py-4 px-6">
                    <button
                      onClick={() => updateFoodItem(food.id, { is_featured: !food.is_featured })}
                      className={`p-2 rounded-xl transition-colors cursor-pointer ${food.is_featured ? 'bg-amber-100 text-amber-700' : 'bg-stone-100 text-stone-400'}`}
                      title="Toggle Featured on Home"
                    >
                      <Star className="w-4 h-4 fill-current" />
                    </button>
                  </td>
                  <td className="py-4 px-6 text-right space-x-2">
                    <button
                      onClick={() => setEditingFood(food)}
                      className="p-2 bg-stone-100 hover:bg-stone-200 text-stone-700 rounded-xl transition-colors cursor-pointer"
                      title="Edit Food"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => {
                        if (confirm(`Are you sure you want to delete ${food.name}?`)) {
                          deleteFoodItem(food.id);
                        }
                      }}
                      className="p-2 bg-rose-50 hover:bg-rose-100 text-rose-600 rounded-xl transition-colors cursor-pointer"
                      title="Delete Food"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Edit Modal */}
      {editingFood && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-lg w-full p-8 shadow-2xl border border-orange-100 space-y-6">
            <h3 className="font-['Playfair_Display'] text-2xl font-bold text-[#171717]">Edit Food Item</h3>
            
            <form onSubmit={handleSaveEdit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-1">Food Name</label>
                <input
                  type="text"
                  required
                  value={editingFood.name}
                  onChange={(e) => setEditingFood({ ...editingFood, name: e.target.value })}
                  className="w-full p-3 bg-stone-50 border border-stone-200 rounded-xl text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-1">Description</label>
                <textarea
                  rows={2}
                  required
                  value={editingFood.description}
                  onChange={(e) => setEditingFood({ ...editingFood, description: e.target.value })}
                  className="w-full p-3 bg-stone-50 border border-stone-200 rounded-xl text-sm"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-1">Price (₦)</label>
                  <input
                    type="number"
                    required
                    value={editingFood.price}
                    onChange={(e) => setEditingFood({ ...editingFood, price: Number(e.target.value) })}
                    className="w-full p-3 bg-stone-50 border border-stone-200 rounded-xl text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-1">Category</label>
                  <select
                    value={editingFood.category}
                    onChange={(e) => setEditingFood({ ...editingFood, category: e.target.value })}
                    className="w-full p-3 bg-stone-50 border border-stone-200 rounded-xl text-sm"
                  >
                    <option value="Rice Dishes">Rice Dishes</option>
                    <option value="Beans and Local Dishes">Beans and Local Dishes</option>
                    <option value="Swallow and Soups">Swallow and Soups</option>
                    <option value="Proteins and Sides">Proteins and Sides</option>
                    <option value="Special Combos">Special Combos</option>
                    <option value="Drinks">Drinks</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-1">Upload New Image from PC</label>
                <div className="flex gap-3 items-center">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="w-full p-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs file:mr-4 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-[#C62828] file:text-white hover:file:bg-[#B71C1C] cursor-pointer"
                  />
                  {editingFood.image_url && (
                    <img src={editingFood.image_url} alt="Preview" className="w-12 h-12 rounded-xl object-cover border shrink-0 shadow-xs" />
                  )}
                </div>
              </div>

              <div className="flex gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => setEditingFood(null)}
                  className="flex-1 bg-stone-100 hover:bg-stone-200 text-stone-700 font-medium py-3 rounded-xl transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-[#C62828] hover:bg-[#B71C1C] text-white font-bold py-3 rounded-xl transition-colors shadow"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
