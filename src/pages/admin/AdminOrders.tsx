import React, { useState } from 'react';
import { ShoppingBag, Search, Calendar, Phone, MapPin, CheckCircle, Clock } from 'lucide-react';
import { useRestaurant } from '../../context/RestaurantContext';
import { Order } from '../../types';

export const AdminOrders: React.FC = () => {
  const { orders, updateOrderStatus } = useRestaurant();
  const [filterStatus, setFilterStatus] = useState<string>('All');
  const [search, setSearch] = useState<string>('');

  const filteredOrders = orders.filter(o => {
    const matchesStatus = filterStatus === 'All' || o.status === filterStatus;
    const matchesSearch = o.order_reference.toLowerCase().includes(search.toLowerCase()) ||
                          o.customer_name.toLowerCase().includes(search.toLowerCase()) ||
                          o.phone_number.includes(search);
    return matchesStatus && matchesSearch;
  });

  return (
    <div className="space-y-6 animate-fadeIn">
      
      {/* Header */}
      <div className="bg-white p-6 rounded-3xl shadow-sm border border-stone-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-['Playfair_Display'] text-2xl font-bold text-[#171717]">Manage Orders</h2>
          <p className="text-xs text-stone-500">Track customer orders, delivery details, and update fulfillment statuses.</p>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {['All', 'Pending', 'Processing', 'Ready', 'Delivered', 'Cancelled'].map(status => (
            <button
              key={status}
              onClick={() => setFilterStatus(status)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                filterStatus === status ? 'bg-[#C62828] text-white' : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
              }`}
            >
              {status}
            </button>
          ))}
        </div>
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
              placeholder="Search by order ref, customer name or phone..."
              className="w-full pl-10 pr-4 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-sm focus:outline-none focus:border-[#C62828]"
            />
          </div>
        </div>

        {filteredOrders.length === 0 ? (
          <div className="p-12 text-center space-y-3">
            <div className="w-12 h-12 bg-orange-100 text-[#F57C00] rounded-full flex items-center justify-center mx-auto">
              <ShoppingBag className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-stone-800">No Orders Found</h3>
            <p className="text-xs text-stone-500">No orders match your current filter or search criteria.</p>
          </div>
        ) : (
          <div className="divide-y divide-stone-200">
            {filteredOrders.map(order => (
              <div key={order.id} className="p-6 hover:bg-stone-50/60 transition-colors flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
                
                <div className="space-y-2 flex-1">
                  <div className="flex items-center gap-3 flex-wrap">
                    <span className="font-bold text-base text-[#171717]">{order.order_reference}</span>
                    <span className={`text-xs font-semibold px-3 py-1 rounded-full ${
                      order.status === 'Delivered' ? 'bg-emerald-100 text-emerald-700' :
                      order.status === 'Processing' ? 'bg-blue-100 text-blue-700' :
                      order.status === 'Ready' ? 'bg-purple-100 text-purple-700' :
                      order.status === 'Cancelled' ? 'bg-rose-100 text-rose-700' :
                      'bg-amber-100 text-amber-700'
                    }`}>
                      {order.status}
                    </span>
                    <span className="text-xs text-stone-400">
                      {new Date(order.created_at).toLocaleString()}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-stone-600 pt-1">
                    <div className="flex items-center gap-1.5">
                      <strong className="text-[#171717]">Customer:</strong> {order.customer_name}
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Phone className="w-3.5 h-3.5 text-[#C62828]" />
                      <span>{order.phone_number}</span>
                    </div>
                    <div className="flex items-center gap-1.5 sm:col-span-2">
                      <MapPin className="w-3.5 h-3.5 text-[#F57C00] shrink-0" />
                      <span>{order.delivery_address}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-stone-400" />
                      <span>Delivery: {order.delivery_date} ({order.delivery_time})</span>
                    </div>
                  </div>

                  {order.items && order.items.length > 0 && (
                    <div className="bg-stone-100/80 p-3 rounded-xl mt-3 space-y-1 text-xs">
                      <strong className="block text-stone-800">Items Ordered:</strong>
                      {order.items.map((i, idx) => (
                        <div key={idx} className="flex justify-between text-stone-600">
                          <span>{i.food_name} × {i.quantity}</span>
                          <span className="font-semibold">₦{i.subtotal.toLocaleString()}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="flex flex-col sm:flex-row items-end lg:items-center gap-4 w-full lg:w-auto justify-between lg:justify-end border-t lg:border-t-0 pt-4 lg:pt-0">
                  <div className="text-right">
                    <span className="text-xs text-stone-400 block">Total Amount</span>
                    <span className="text-lg font-bold text-[#C62828]">₦{order.total_amount.toLocaleString()}</span>
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase font-semibold text-stone-500 mb-1">Update Status</label>
                    <select
                      value={order.status}
                      onChange={(e) => updateOrderStatus(order.id, e.target.value as Order['status'])}
                      className="p-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs font-medium focus:outline-none focus:border-[#C62828]"
                    >
                      <option value="Pending">Pending</option>
                      <option value="Processing">Processing</option>
                      <option value="Ready">Ready</option>
                      <option value="Delivered">Delivered</option>
                      <option value="Cancelled">Cancelled</option>
                    </select>
                  </div>
                </div>

              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
};
