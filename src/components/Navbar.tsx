import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { UtensilsCrossed, ShoppingBag, Menu as MenuIcon, X, PhoneCall } from 'lucide-react';
import { useRestaurant } from '../context/RestaurantContext';

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { cart, openOrderModal, siteSettings } = useRestaurant();

  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Menu', path: '/menu' },
    { name: 'Contact', path: '/contact' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="sticky top-0 z-40 bg-[#FFF8F2]/95 backdrop-blur-md border-b border-orange-100 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Brand Logo */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-11 h-11 rounded-full bg-[#C62828] flex items-center justify-center text-white shadow-md group-hover:scale-105 transition-transform">
              <UtensilsCrossed className="w-6 h-6" />
            </div>
            <div>
              <span className="font-['Playfair_Display'] text-2xl font-bold tracking-tight text-[#171717]">
                OMA<span className="text-[#C62828]"> KITCHEN</span>
              </span>
              <span className="block text-[10px] tracking-widest text-[#F57C00] font-semibold uppercase">
                Authentic Nigerian Taste
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-base font-medium transition-colors hover:text-[#C62828] relative py-2 ${
                  isActive(link.path)
                    ? 'text-[#C62828] font-semibold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-[#C62828]'
                    : 'text-[#171717]/80'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Right Action Buttons */}
          <div className="hidden md:flex items-center gap-4">
            {/* Order/Cart Button */}
            <button
              onClick={() => openOrderModal()}
              className="relative bg-[#F57C00] hover:bg-[#E65100] text-white px-6 py-2.5 rounded-full font-medium transition-all shadow-sm hover:shadow flex items-center gap-2 cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Order Now</span>
              {totalCartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-[#C62828] text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold shadow">
                  {totalCartCount}
                </span>
              )}
            </button>
          </div>

          {/* Mobile menu & cart buttons */}
          <div className="flex items-center gap-3 md:hidden">
            <button
              onClick={() => openOrderModal()}
              className="relative bg-[#F57C00] text-white p-2.5 rounded-full flex items-center justify-center"
            >
              <ShoppingBag className="w-5 h-5" />
              {totalCartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#C62828] text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                  {totalCartCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-[#171717] p-2 focus:outline-none"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-7 h-7" /> : <MenuIcon className="w-7 h-7" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#FFF8F2] border-b border-orange-100 px-6 py-5 space-y-4 shadow-lg animate-fadeIn">
          <nav className="flex flex-col space-y-3">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`text-lg font-medium py-2 px-3 rounded-lg transition-colors ${
                  isActive(link.path)
                    ? 'bg-[#C62828] text-white font-semibold'
                    : 'text-[#171717] hover:bg-orange-100/50'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>
          
          <div className="pt-3 border-t border-orange-200/50 flex flex-col gap-3">
            <a
              href={`https://wa.me/${siteSettings.whatsapp_number.replace(/[^0-9]/g, '')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white py-3 rounded-xl font-medium shadow"
            >
              <PhoneCall className="w-4 h-4" />
              <span>WhatsApp: {siteSettings.whatsapp_number}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
