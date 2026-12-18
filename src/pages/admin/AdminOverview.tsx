import React from 'react';
import { Utensils, CheckCircle, XCircle, ShoppingBag, Clock, MessageSquare, ArrowUpRight } from 'lucide-react';
import { useRestaurant } from '../../context/RestaurantContext';
import { Link } from 'react-router-dom';

export const AdminOverview: React.FC = () => {
  const { foodItems, orders, messages, isSupabaseActive } = useRestaurant();

  const totalFood = foodItems.length;
  const availableFood = foodItems.filter(f => f.is_available).length;
  const unavailableFood = totalFood - availableFood;
  const totalOrders = orders.length;
  const pendingOrders = orders.filter(o => o.status === 'Pending' || o.status === 'Processing').length;
  const totalMessages = messages.length;
  const unreadMessages = messages.filter(m => !m.is_read).length;

  const stats = [
    { title: 'Total Food Items', value: totalFood, icon: Utensils, color: 'bg-blue-50 text-blue-600 border-blue-200', link: '/admin/menu' },
    { title: 'Available Meals', value: availableFood, icon: CheckCircle, color: 'bg-emerald-50 text-emerald-600 border-emerald-200', link: '/admin/menu' },
    { title: 'Unavailable Meals', value: unavailableFood, icon: XCircle, color: 'bg-rose-50 text-rose-600 border-rose-200', link: '/admin/menu' },
    { title: 'Total Orders', value: totalOrders, icon: ShoppingBag, color: 'bg-purple-50 text-purple-600 border-purple-200', link: '/admin/orders' },
    { title: 'Pending Orders', value: pendingOrders, icon: Clock, color: 'bg-amber-50 text-amber-600 border-amber-200', link: '/admin/orders' },
    { title: 'Customer Messages', value: totalMessages, sub: `${unreadMessages} unread`, icon: MessageSquare, color: 'bg-orange-50 text-[#F57C00] border-orange-200', link: '/admin/messages' },
  ];

  return (
    <div className="space-y-8 animate-fadeIn">
      
      {/* Backend Status Banner */}
      <div className={`p-4 rounded-2xl border flex items-center justify-between text-xs sm:text-sm font-medium ${
        isSupabaseActive 
          ? 'bg-emerald-50 text-emerald-800 border-emerald-200' 
          : 'bg-amber-50 text-amber-900 border-amber-200'
      }`}>
        <div className="flex items-center gap-2">
          <span className={`w-3 h-3 rounded-full ${isSupabaseActive ? 'bg-emerald-500' : 'bg-amber-500 animate-pulse'}`}></span>
          <span>
            {isSupabaseActive 
              ? 'Connected to Supabase Database & Storage.' 
              : 'Running in Local Storage Demo Mode (Supabase environment variables not detected). Data persists locally.'}
          </span>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {stats.map((s, idx) => {
          const Icon = s.icon;
          return (
            <Link
              key={idx}
              to={s.link}
              className="bg-white p-6 rounded-3xl shadow-sm border border-stone-200 hover:shadow-md transition-all flex items-center justify-between group"
            >
              <div className="space-y-1">
                <span className="text-xs font-semibold text-stone-500 uppercase tracking-wider">{s.title}</span>
                <div className="flex items-baseline gap-2">
                  <span className="font-['Playfair_Display'] text-3xl font-extrabold text-[#171717]">{s.value}</span>
                  {s.sub && <span className="text-xs text-orange-600 font-semibold">{s.sub}</span>}
                </div>
              </div>
              <div className={`w-14 h-14 rounded-2xl border flex items-center justify-center ${s.color} group-hover:scale-105 transition-transform`}>
                <Icon className="w-7 h-7" />
              </div>
            </Link>
          );
        })}
      </div>

      {/* Recent Orders & Messages */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-4">
        
        {/* Recent Orders */}
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-stone-200 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-['Playfair_Display'] text-xl font-bold text-[#171717]">Recent Orders</h3>
            <Link to="/admin/orders" className="text-xs font-semibold text-[#C62828] hover:underline flex items-center gap-1">
              <span>View All</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {orders.length === 0 ? (
            <p className="text-xs text-stone-500 py-6 text-center">No orders received yet.</p>
          ) : (
            <div className="space-y-3">
              {orders.slice(0, 5).map(order => (
                <div key={order.id} className="p-4 bg-stone-50 rounded-2xl border border-stone-200 flex items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <strong className="text-sm font-bold text-[#171717]">{order.order_reference}</strong>
                      <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                        order.status === 'Delivered' ? 'bg-emerald-100 text-emerald-700' :
                        order.status === 'Processing' ? 'bg-blue-100 text-blue-700' :
                        order.status === 'Ready' ? 'bg-purple-100 text-purple-700' :
                        order.status === 'Cancelled' ? 'bg-rose-100 text-rose-700' :
                        'bg-amber-100 text-amber-700'
                      }`}>
                        {order.status}
                      </span>
                    </div>
                    <p className="text-xs text-stone-600 mt-0.5">{order.customer_name} • {order.phone_number}</p>
                  </div>
                  <div className="text-right">
                    <span className="text-sm font-bold text-[#C62828]">₦{order.total_amount.toLocaleString()}</span>
                    <span className="block text-[11px] text-stone-400">{new Date(order.created_at).toLocaleDateString()}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Recent Messages */}
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-stone-200 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-['Playfair_Display'] text-xl font-bold text-[#171717]">Customer Messages</h3>
            <Link to="/admin/messages" className="text-xs font-semibold text-[#C62828] hover:underline flex items-center gap-1">
              <span>View All</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {messages.length === 0 ? (
            <p className="text-xs text-stone-500 py-6 text-center">No customer messages received yet.</p>
          ) : (
            <div className="space-y-3">
              {messages.slice(0, 5).map(msg => (
                <div key={msg.id} className="p-4 bg-stone-50 rounded-2xl border border-stone-200 space-y-1">
                  <div className="flex items-center justify-between">
                    <strong className="text-sm font-bold text-[#171717]">{msg.full_name}</strong>
                    <span className="text-[11px] text-stone-500">{new Date(msg.created_at).toLocaleDateString()}</span>
                  </div>
                  <p className="text-xs font-medium text-stone-700">{msg.subject}</p>
                  <p className="text-xs text-stone-500 line-clamp-1">{msg.message}</p>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>

    </div>
  );
};
