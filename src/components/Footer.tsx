import React from 'react';
import { Link } from 'react-router-dom';
import { UtensilsCrossed, Phone, MapPin, Mail, Instagram, Facebook, Twitter, Shield } from 'lucide-react';
import { useRestaurant } from '../context/RestaurantContext';

export const Footer: React.FC = () => {
  const { siteSettings } = useRestaurant();

  return (
    <footer className="bg-[#171717] text-stone-300 pt-16 pb-12 border-t-4 border-[#C62828]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          
          {/* Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-full bg-[#C62828] flex items-center justify-center text-white">
                <UtensilsCrossed className="w-5 h-5" />
              </div>
              <span className="font-['Playfair_Display'] text-2xl font-bold tracking-tight text-white">
                OMA<span className="text-[#C62828]"> KITCHEN</span>
              </span>
            </div>
            <p className="text-stone-400 text-sm leading-relaxed">
              Bringing the rich, authentic, and unforgettable taste of traditional Nigerian meals straight to your home, office, and events.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a href={siteSettings.social_links?.instagram || '#'} target="_blank" rel="noreferrer" className="w-9 h-9 rounded-full bg-stone-800 hover:bg-[#C62828] text-white flex items-center justify-center transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href={siteSettings.social_links?.facebook || '#'} target="_blank" rel="noreferrer" className="w-9 h-9 rounded-full bg-stone-800 hover:bg-[#C62828] text-white flex items-center justify-center transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
              <a href={siteSettings.social_links?.twitter || '#'} target="_blank" rel="noreferrer" className="w-9 h-9 rounded-full bg-stone-800 hover:bg-[#C62828] text-white flex items-center justify-center transition-colors">
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-['Playfair_Display'] text-lg font-semibold mb-4 border-b border-stone-800 pb-2">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="hover:text-[#F57C00] transition-colors">Home</Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#F57C00] transition-colors">About Us</Link>
              </li>
              <li>
                <Link to="/menu" className="hover:text-[#F57C00] transition-colors">Our Menu & Prices</Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#F57C00] transition-colors">Contact Us</Link>
              </li>
            </ul>
          </div>

          {/* Popular Categories */}
          <div>
            <h3 className="text-white font-['Playfair_Display'] text-lg font-semibold mb-4 border-b border-stone-800 pb-2">
              Our Specialities
            </h3>
            <ul className="space-y-2.5 text-sm text-stone-400">
              <li>Nigerian Party Jollof Rice</li>
              <li>Ewa Agoyin & Pepper Sauce</li>
              <li>Ofada Rice & Ayamase</li>
              <li>Pounded Yam & Egusi Soup</li>
              <li>Fried Rice & Grilled Chicken</li>
            </ul>
          </div>

          {/* Contact & Admin Access */}
          <div>
            <h3 className="text-white font-['Playfair_Display'] text-lg font-semibold mb-4 border-b border-stone-800 pb-2">
              Contact & Management
            </h3>
            <ul className="space-y-3 text-sm text-stone-400 mb-6">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-5 h-5 text-[#C62828] shrink-0 mt-0.5" />
                <span>{siteSettings.business_address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-5 h-5 text-[#F57C00] shrink-0" />
                <a href={`https://wa.me/${siteSettings.whatsapp_number.replace(/[^0-9]/g, '')}`} target="_blank" rel="noreferrer" className="hover:text-white transition-colors font-medium text-white">
                  WhatsApp: {siteSettings.whatsapp_number}
                </a>
              </li>
            </ul>

            {/* Prominent Footer Admin Button */}
            <div>
              <Link
                to="/admin"
                className="inline-flex items-center gap-2 bg-[#C62828] hover:bg-[#B71C1C] text-white text-xs font-semibold px-5 py-3 rounded-xl transition-all shadow-md group"
              >
                <Shield className="w-4 h-4 text-white group-hover:scale-110 transition-transform" />
                <span>Admin Dashboard Login</span>
              </Link>
            </div>
          </div>

        </div>

        <div className="pt-8 border-t border-stone-800 flex flex-col sm:flex-row items-center justify-between text-xs text-stone-500">
          <p>© {new Date().getFullYear()} Oma Kitchen. All rights reserved. Authentic Nigerian Cuisine.</p>
          <div className="flex gap-4 mt-4 sm:mt-0">
            <span className="hover:text-stone-400 cursor-pointer">Privacy Policy</span>
            <span>•</span>
            <span className="hover:text-stone-400 cursor-pointer">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
