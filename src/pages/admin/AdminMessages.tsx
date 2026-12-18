import React, { useState } from 'react';
import { MessageSquare, Trash2, Mail, Phone, CheckCircle2, User } from 'lucide-react';
import { useRestaurant } from '../../context/RestaurantContext';
import { ContactMessage } from '../../types';

export const AdminMessages: React.FC = () => {
  const { messages, deleteMessage, markMessageAsRead } = useRestaurant();
  const [selectedMsg, setSelectedMsg] = useState<ContactMessage | null>(null);

  const handleOpenMsg = (msg: ContactMessage) => {
    setSelectedMsg(msg);
    if (!msg.is_read) {
      markMessageAsRead(msg.id);
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      
      {/* Header */}
      <div className="bg-white p-6 rounded-3xl shadow-sm border border-stone-200">
        <h2 className="font-['Playfair_Display'] text-2xl font-bold text-[#171717]">Customer Messages</h2>
        <p className="text-xs text-stone-500">Inquiries and messages submitted through the contact page.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Messages List */}
        <div className={`lg:col-span-5 bg-white rounded-3xl shadow-sm border border-stone-200 overflow-hidden ${selectedMsg ? 'hidden lg:block' : 'block'}`}>
          <div className="p-4 border-b border-stone-200 bg-stone-50 font-semibold text-xs uppercase tracking-wider text-stone-600">
            Inbox ({messages.length})
          </div>

          {messages.length === 0 ? (
            <div className="p-12 text-center space-y-2">
              <MessageSquare className="w-8 h-8 text-stone-300 mx-auto" />
              <p className="text-xs text-stone-500">No messages in your inbox.</p>
            </div>
          ) : (
            <div className="divide-y divide-stone-200 overflow-y-auto max-h-[600px]">
              {messages.map(msg => (
                <div
                  key={msg.id}
                  onClick={() => handleOpenMsg(msg)}
                  className={`p-4 cursor-pointer transition-colors hover:bg-stone-50 ${
                    selectedMsg?.id === msg.id ? 'bg-orange-50/80 border-l-4 border-[#C62828]' : ''
                  } ${!msg.is_read ? 'bg-orange-50/30 font-semibold' : ''}`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-bold text-[#171717]">{msg.full_name}</span>
                    <span className="text-[11px] text-stone-400">{new Date(msg.created_at).toLocaleDateString()}</span>
                  </div>
                  <p className="text-xs font-medium text-stone-800 line-clamp-1">{msg.subject}</p>
                  <p className="text-xs text-stone-500 line-clamp-1 mt-0.5">{msg.message}</p>
                  {!msg.is_read && (
                    <span className="inline-block mt-2 bg-[#C62828] text-white text-[10px] px-2 py-0.5 rounded-full">New</span>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Message Details */}
        <div className={`lg:col-span-7 bg-white rounded-3xl shadow-sm border border-stone-200 p-8 ${!selectedMsg ? 'hidden lg:flex lg:items-center lg:justify-center' : 'block'}`}>
          {!selectedMsg ? (
            <div className="text-center space-y-2 text-stone-400 py-20">
              <MessageSquare className="w-12 h-12 mx-auto text-stone-300" />
              <p className="text-sm">Select a message from the list to view full details.</p>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-stone-200 pb-4">
                <div>
                  <h3 className="font-['Playfair_Display'] text-2xl font-bold text-[#171717]">{selectedMsg.subject}</h3>
                  <span className="text-xs text-stone-400">Received on {new Date(selectedMsg.created_at).toLocaleString()}</span>
                </div>
                <button
                  onClick={() => {
                    if (confirm('Delete this message?')) {
                      deleteMessage(selectedMsg.id);
                      setSelectedMsg(null);
                    }
                  }}
                  className="p-2 bg-rose-50 text-rose-600 hover:bg-rose-100 rounded-xl transition-colors cursor-pointer"
                  title="Delete Message"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-3 bg-stone-50 p-4 rounded-2xl border border-stone-200 text-xs">
                <div className="flex items-center gap-2 text-stone-700">
                  <User className="w-4 h-4 text-[#C62828]" />
                  <span><strong>Name:</strong> {selectedMsg.full_name}</span>
                </div>
                <div className="flex items-center gap-2 text-stone-700">
                  <Mail className="w-4 h-4 text-stone-500" />
                  <span><strong>Email:</strong> {selectedMsg.email}</span>
                </div>
                <div className="flex items-center gap-2 text-stone-700">
                  <Phone className="w-4 h-4 text-emerald-600" />
                  <span><strong>Phone:</strong> {selectedMsg.phone_number}</span>
                </div>
              </div>

              <div className="space-y-2 pt-2">
                <strong className="text-xs uppercase tracking-wider text-stone-500 block">Message Content:</strong>
                <p className="text-sm text-stone-700 leading-relaxed bg-white p-6 rounded-2xl border border-stone-200 whitespace-pre-wrap">
                  {selectedMsg.message}
                </p>
              </div>

              <div className="pt-4 flex justify-end">
                <a
                  href={`https://wa.me/${selectedMsg.phone_number.replace(/[^0-9]/g, '')}?text=Hello%20${encodeURIComponent(selectedMsg.full_name)},%20regarding%20your%20message%20to%20Oma%20Kitchen...`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold px-6 py-3 rounded-xl transition-colors shadow"
                >
                  Reply via WhatsApp
                </a>
              </div>
            </div>
          )}
        </div>

      </div>

    </div>
  );
};
