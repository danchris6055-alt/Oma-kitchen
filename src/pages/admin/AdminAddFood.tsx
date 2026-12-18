import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PlusCircle, Image as ImageIcon, ArrowLeft } from 'lucide-react';
import { useRestaurant } from '../../context/RestaurantContext';

export const AdminAddFood: React.FC = () => {
  const { addFoodItem } = useRestaurant();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: 3500,
    category: 'Rice Dishes',
    image_url: 'https://images.unsplash.com/photo-1594998893017-36147fc3e01a?auto=format&fit=crop&w=800&q=80',
    is_available: true,
    is_featured: false
  });

  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      const { checked } = e.target as HTMLInputElement;
      setFormData(prev => ({ ...prev, [name]: checked }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, image_url: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.description || !formData.price || !formData.image_url) {
      alert('Please fill in all required fields.');
      return;
    }

    setSubmitting(true);
    await addFoodItem({
      ...formData,
      price: Number(formData.price)
    });
    setSubmitting(false);
    navigate('/admin/menu');
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-fadeIn">
      
      <div className="flex items-center justify-between">
        <button
          onClick={() => navigate('/admin/menu')}
          className="inline-flex items-center gap-1.5 text-xs text-stone-600 hover:text-[#C62828] font-medium"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Manage Menu</span>
        </button>
        <h2 className="font-['Playfair_Display'] text-2xl font-bold text-[#171717]">Add New Food Item</h2>
      </div>

      <div className="bg-white rounded-3xl p-8 shadow-sm border border-stone-200">
        <form onSubmit={handleSubmit} className="space-y-6">
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-2">
                Food Name *
              </label>
              <input
                type="text"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g. Gizdodo Special"
                className="w-full p-3.5 bg-stone-50 border border-stone-200 rounded-xl text-sm focus:outline-none focus:border-[#C62828]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-2">
                Category *
              </label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full p-3.5 bg-stone-50 border border-stone-200 rounded-xl text-sm focus:outline-none focus:border-[#C62828]"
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
            <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-2">
              Price (₦) *
            </label>
            <input
              type="number"
              name="price"
              required
              min={100}
              value={formData.price}
              onChange={handleChange}
              className="w-full p-3.5 bg-stone-50 border border-stone-200 rounded-xl text-sm focus:outline-none focus:border-[#C62828]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-2">
              Food Description *
            </label>
            <textarea
              name="description"
              rows={3}
              required
              value={formData.description}
              onChange={handleChange}
              placeholder="Describe ingredients, taste, and serving details..."
              className="w-full p-3.5 bg-stone-50 border border-stone-200 rounded-xl text-sm focus:outline-none focus:border-[#C62828]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-2">
              Upload Food Image from PC *
            </label>
            <div className="flex flex-col sm:flex-row gap-4 items-center">
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="w-full p-3.5 bg-stone-50 border border-stone-200 rounded-xl text-sm focus:outline-none file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-[#C62828] file:text-white hover:file:bg-[#B71C1C] cursor-pointer"
              />
              {formData.image_url && (
                <img src={formData.image_url} alt="Preview" className="w-16 h-16 rounded-2xl object-cover border-2 border-orange-200 shrink-0 shadow-sm" />
              )}
            </div>
            <p className="text-[11px] text-stone-500 mt-1">Select an image file (JPG, PNG, WEBP) directly from your computer.</p>
          </div>

          <div className="flex gap-6 pt-2">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                name="is_available"
                checked={formData.is_available}
                onChange={handleChange}
                className="w-4 h-4 text-[#C62828] rounded border-stone-300 focus:ring-[#C62828]"
              />
              <span className="text-sm font-medium text-stone-700">Available for ordering</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                name="is_featured"
                checked={formData.is_featured}
                onChange={handleChange}
                className="w-4 h-4 text-[#C62828] rounded border-stone-300 focus:ring-[#C62828]"
              />
              <span className="text-sm font-medium text-stone-700">Feature on Homepage</span>
            </label>
          </div>

          <div className="pt-4 border-t border-stone-200">
            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-[#C62828] hover:bg-[#B71C1C] text-white font-bold py-4 rounded-xl transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              <PlusCircle className="w-5 h-5" />
              <span>{submitting ? 'Saving Food Item...' : 'Save Food Item to Menu'}</span>
            </button>
          </div>

        </form>
      </div>

    </div>
  );
};
