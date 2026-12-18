import React, { useState } from 'react';
import { Outlet, Link, useNavigate, useLocation, Navigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  UtensilsCrossed, 
  PlusCircle, 
  ShoppingBag, 
  MessageSquare, 
  Settings, 
  LogOut, 
  Menu as MenuIcon, 
  X, 
  ShieldCheck,
  Globe
} from 'lucide-react';
import { useRestaurant } from '../../context/RestaurantContext';

export const AdminLayout: React.FC = () => {
  const { isAdminLoggedIn, adminLogout, adminEmail } = useRestaurant();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  if (!isAdminLoggedIn) {
    return <Navigate to="/admin/login" replace />;
  }

  const handleLogout = () => {
    adminLogout();
    navigate('/admin/login');
  };

  const navItems = [
    { name: 'Overview', path: '/admin/overview', icon: LayoutDashboard },
    { name: 'Manage Menu', path: '/admin/menu', icon: UtensilsCrossed },
    { name: 'Add New Food', path: '/admin/add-food', icon: PlusCircle },
    { name: 'Manage Orders', path: '/admin/orders', icon: ShoppingBag },
    { name: 'Customer Messages', path: '/admin/messages', icon: MessageSquare },
    { name: 'Website Content', path: '/admin/content', icon: Globe },
    { name: 'Restaurant Settings', path: '/admin/settings', icon: Settings },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="min-h-screen bg-stone-100 flex flex-col md:flex-row">
      
      {/* Mobile Header */}
      <div className="md:hidden bg-[#171717] text-white px-4 py-3 flex items-center justify-between border-b border-stone-800">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-[#C62828] flex items-center justify-center text-white">
            <ShieldCheck className="w-4 h-4" />
          </div>
          <span className="font-['Playfair_Display'] font-bold text-lg">Oma Admin</span>
        </div>
        <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-2 text-white">
          {sidebarOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
        </button>
      </div>

      {/* Sidebar */}
      <aside className={`
        fixed inset-y-0 left-0 z-50 w-72 bg-[#171717] text-stone-300 flex flex-col transition-transform duration-300 md:static md:translate-x-0
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        {/* Brand Header */}
        <div className="p-6 border-b border-stone-800 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-full bg-[#C62828] flex items-center justify-center text-white">
              <UtensilsCrossed className="w-5 h-5" />
            </div>
            <div>
              <span className="font-['Playfair_Display'] text-xl font-bold text-white tracking-tight">
                OMA<span className="text-[#C62828]"> KITCHEN</span>
              </span>
              <span className="block text-[10px] uppercase text-stone-400 font-semibold tracking-wider">
                Admin Dashboard
              </span>
            </div>
          </Link>
          <button onClick={() => setSidebarOpen(false)} className="md:hidden text-stone-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Admin Profile Info */}
        <div className="px-6 py-4 bg-stone-900/50 border-b border-stone-800 text-xs">
          <span className="text-stone-400">Signed in as:</span>
          <strong className="block text-white truncate">{adminEmail}</strong>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.path);
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                  active
                    ? 'bg-[#C62828] text-white shadow-md'
                    : 'text-stone-300 hover:bg-stone-800 hover:text-white'
                }`}
              >
                <Icon className="w-5 h-5 shrink-0" />
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>

        {/* Footer / Logout */}
        <div className="p-4 border-t border-stone-800 space-y-2">
          <Link
            to="/"
            className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm text-stone-400 hover:text-white hover:bg-stone-800 transition-colors"
          >
            <Globe className="w-4 h-4" />
            <span>View Public Website</span>
          </Link>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium text-rose-400 hover:bg-rose-950/40 hover:text-rose-300 transition-colors cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        <header className="hidden md:flex bg-white border-b border-stone-200 h-20 px-8 items-center justify-between shadow-xs">
          <div>
            <h1 className="font-['Playfair_Display'] text-2xl font-bold text-[#171717]">
              Restaurant Administration
            </h1>
            <p className="text-xs text-stone-500">Manage menu items, track customer orders, and update site content.</p>
          </div>
          <div className="flex items-center gap-3">
            <Link
              to="/"
              target="_blank"
              rel="noreferrer"
              className="bg-stone-100 hover:bg-stone-200 text-stone-800 text-xs font-semibold px-4 py-2.5 rounded-xl transition-colors flex items-center gap-2 border border-stone-200"
            >
              <Globe className="w-4 h-4 text-[#C62828]" />
              <span>Preview Website</span>
            </Link>
          </div>
        </header>

        <div className="p-6 sm:p-8 flex-1">
          <Outlet />
        </div>
      </main>

    </div>
  );
};
