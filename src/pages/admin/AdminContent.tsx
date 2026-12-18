import React, { useState, useEffect } from 'react';
import { Globe, Save } from 'lucide-react';
import { useRestaurant } from '../../context/RestaurantContext';

export const AdminContent: React.FC = () => {
  const { siteSettings, updateSiteSettings } = useRestaurant();
  const [formData, setFormData] = useState(siteSettings);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setFormData(siteSettings);
  }, [siteSettings]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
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
        <h2 className="font-['Playfair_Display'] text-2xl font-bold text-[#171717]">Manage Website Content</h2>
        <p className="text-xs text-stone-500">Update homepage headings, about story, mission, and vision statements.</p>
      </div>

      <div className="bg-white rounded-3xl p-8 shadow-sm border border-stone-200">
        <form onSubmit={handleSave} className="space-y-6">
          
          <div>
            <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-2">
              Homepage Hero Heading
            </label>
            <input
              type="text"
              name="hero_heading"
              value={formData.hero_heading || ''}
              onChange={handleChange}
              className="w-full p-3.5 bg-stone-50 border border-stone-200 rounded-xl text-sm focus:outline-none focus:border-[#C62828]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-2">
              Homepage Hero Subheading
            </label>
            <textarea
              name="hero_subheading"
              rows={3}
              value={formData.hero_subheading || ''}
              onChange={handleChange}
              className="w-full p-3.5 bg-stone-50 border border-stone-200 rounded-xl text-sm focus:outline-none focus:border-[#C62828]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-2">
              About Us Story
            </label>
            <textarea
              name="about_story"
              rows={4}
              value={formData.about_story || ''}
              onChange={handleChange}
              className="w-full p-3.5 bg-stone-50 border border-stone-200 rounded-xl text-sm focus:outline-none focus:border-[#C62828]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-2">
                Mission Statement
              </label>
              <textarea
                name="mission"
                rows={3}
                value={formData.mission || ''}
                onChange={handleChange}
                className="w-full p-3.5 bg-stone-50 border border-stone-200 rounded-xl text-sm focus:outline-none focus:border-[#C62828]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-2">
                Vision Statement
              </label>
              <textarea
                name="vision"
                rows={3}
                value={formData.vision || ''}
                onChange={handleChange}
                className="w-full p-3.5 bg-stone-50 border border-stone-200 rounded-xl text-sm focus:outline-none focus:border-[#C62828]"
              />
            </div>
          </div>

          <div className="pt-4 border-t border-stone-200">
            <button
              type="submit"
              disabled={saving}
              className="w-full bg-[#C62828] hover:bg-[#B71C1C] text-white font-bold py-4 rounded-xl transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              <Save className="w-5 h-5" />
              <span>{saving ? 'Saving Content...' : 'Save Website Content Changes'}</span>
            </button>
          </div>

        </form>
      </div>

    </div>
  );
};
