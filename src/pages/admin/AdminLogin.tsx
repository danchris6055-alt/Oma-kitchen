import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, Lock, Eye, EyeOff, UtensilsCrossed, ArrowLeft } from 'lucide-react';
import { useRestaurant } from '../../context/RestaurantContext';

export const AdminLogin: React.FC = () => {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const { adminLogin } = useRestaurant();
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const success = await adminLogin(password);
    setLoading(false);
    if (success) {
      navigate('/admin/overview');
    }
  };

  return (
    <div className="min-h-screen bg-[#FFF8F2] flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="flex justify-center">
          <div className="w-16 h-16 rounded-full bg-[#C62828] flex items-center justify-center text-white shadow-lg">
            <UtensilsCrossed className="w-8 h-8" />
          </div>
        </div>
        <h2 className="mt-6 text-center font-['Playfair_Display'] text-3xl font-extrabold text-[#171717]">
          Oma Kitchen Admin
        </h2>
        <p className="mt-2 text-center text-sm text-stone-600">
          Enter admin password to manage your restaurant
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md px-4">
        <div className="bg-white py-8 px-6 shadow-xl rounded-3xl border border-orange-100 sm:px-10">
          
          <div className="mb-6 bg-orange-50 border border-orange-200 rounded-2xl p-4 text-xs text-orange-900 space-y-1">
            <p className="font-bold flex items-center gap-1.5 text-orange-950">
              <Shield className="w-4 h-4 text-[#C62828]" /> Admin Password:
            </p>
            <p>Password: <code className="bg-white px-1.5 py-0.5 rounded font-mono text-stone-800 font-bold">DANCHRIS605</code></p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-2">
                Admin Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-3.5 w-4 h-4 text-stone-400" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter admin password"
                  className="w-full pl-10 pr-12 py-3.5 bg-stone-50 border border-stone-200 rounded-xl text-sm focus:outline-none focus:border-[#C62828] focus:bg-white transition-all font-mono"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-3.5 text-stone-400 hover:text-stone-600"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#C62828] hover:bg-[#B71C1C] text-white font-bold py-4 rounded-xl transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              <span>{loading ? 'Authenticating...' : 'Sign In to Dashboard'}</span>
            </button>
          </form>

          <div className="mt-6 text-center">
            <button
              onClick={() => navigate('/')}
              className="inline-flex items-center gap-1.5 text-xs text-stone-600 hover:text-[#C62828] transition-colors font-medium"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Oma Kitchen Website</span>
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};
