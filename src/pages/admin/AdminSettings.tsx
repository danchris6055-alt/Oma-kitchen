import React, { useState, useEffect } from 'react';
import { Settings, Save } from 'lucide-react';
import { useRestaurant } from '../../context/RestaurantContext';

export const AdminSettings: React.FC = () => {
  const { siteSettings, updateSiteSettings } = useRestaurant();
  const [formData, setFormData] = useState({
    restaurant_name: siteSettings.restaurant_name,
    whatsapp_number: siteSettings.whatsapp_number,
    business_address: siteSettings.business_address,
    delivery_fee: siteSettings.delivery_fee
  });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setFormData({
      restaurant_name: siteSettings.restaurant_name || '',
      whatsapp_number: siteSettings.whatsapp_number || '',
      business_address: siteSettings.business_address || '',
      delivery_fee: siteSettings.delivery_fee || 0
    });
  }, [siteSettings]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: name === 'delivery_fee' ? Number(value) : value }));
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    await updateSiteSettings(formData);
    setSaving(false);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-fadeIn">
      
      <div className="bg-white p-6 rounded-3xl shadow-sm border border-stone-200">
        <h2 className="font-['Playfair_Display'] text-2xl font-bold text-[#171717]">Restaurant Settings</h2>
        <p className="text-xs text-stone-500">Configure business WhatsApp number, address, and default delivery fee.</p>
      </div>

      <div className="bg-white rounded-3xl p-8 shadow-sm border border-stone-200">
        <form onSubmit={handleSave} className="space-y-6">
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-2">
                Restaurant Name
              </label>
              <input
                type="text"
                name="restaurant_name"
                required
                value={formData.restaurant_name}
                onChange={handleChange}
                className="w-full p-3.5 bg-stone-50 border border-stone-200 rounded-xl text-sm focus:outline-none focus:border-[#C62828]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-2">
                WhatsApp Ordering Number *
              </label>
              <input
                type="text"
                name="whatsapp_number"
                required
                value={formData.whatsapp_number}
                onChange={handleChange}
                placeholder="e.g. +2348146186937"
                className="w-full p-3.5 bg-stone-50 border border-stone-200 rounded-xl text-sm focus:outline-none focus:border-[#C62828]"
              />
              <span className="text-[11px] text-stone-500 mt-1 block">Used for WhatsApp order dispatches and contact links.</span>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-2">
              Business Address *
            </label>
            <input
              type="text"
              name="business_address"
              required
              value={formData.business_address}
              onChange={handleChange}
              className="w-full p-3.5 bg-stone-50 border border-stone-200 rounded-xl text-sm focus:outline-none focus:border-[#C62828]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-2">
              Standard Delivery Fee (₦) *
            </label>
            <input
              type="number"
              name="delivery_fee"
              required
              min={0}
              value={formData.delivery_fee}
              onChange={handleChange}
              className="w-full p-3.5 bg-stone-50 border border-stone-200 rounded-xl text-sm focus:outline-none focus:border-[#C62828]"
            />
          </div>

          <div className="pt-4 border-t border-stone-200">
            <button
              type="submit"
              disabled={saving}
              className="w-full bg-[#C62828] hover:bg-[#B71C1C] text-white font-bold py-4 rounded-xl transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              <Save className="w-5 h-5" />
              <span>{saving ? 'Saving Settings...' : 'Save Restaurant Settings'}</span>
            </button>
          </div>

        </form>
      </div>

    </div>
  );
};
