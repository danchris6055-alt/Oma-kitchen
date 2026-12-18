import React, { useState } from 'react';
import { useRestaurant } from '../context/RestaurantContext';
import { X, Trash2, Plus, Minus, ShoppingBag, PhoneCall, Calendar, Clock, MapPin, User, CheckCircle } from 'lucide-react';

export const OrderModal: React.FC = () => {
  const { 
    isOrderModalOpen, 
    closeOrderModal, 
    cart, 
    updateCartQuantity, 
    removeFromCart, 
    clearCart, 
    siteSettings, 
    placeOrder 
  } = useRestaurant();

  const [formData, setFormData] = useState({
    customer_name: '',
    phone_number: '',
    whatsapp_number: '',
    delivery_address: '',
    delivery_date: new Date(Date.now() + 86400000).toISOString().split('T')[0],
    delivery_time: '1:00 PM - 3:00 PM',
    additional_requests: '',
    order_notes: ''
  });

  const [submitting, setSubmitting] = useState(false);
  const [successOrderRef, setSuccessOrderRef] = useState<string | null>(null);

  if (!isOrderModalOpen) return null;

  const subtotal = cart.reduce((sum, item) => sum + (item.food.price * item.quantity), 0);
  const delivery_fee = siteSettings.delivery_fee || 1500;
  const total_amount = subtotal + (cart.length > 0 ? delivery_fee : 0);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmitOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) {
      alert('Your order is empty. Please select at least one meal.');
      return;
    }

    if (!formData.customer_name || !formData.phone_number || !formData.delivery_address) {
      alert('Please fill in all required contact and delivery address fields.');
      return;
    }

    setSubmitting(true);
    try {
      const orderRef = await placeOrder({
        customer_name: formData.customer_name,
        phone_number: formData.phone_number,
        whatsapp_number: formData.whatsapp_number || formData.phone_number,
        delivery_address: formData.delivery_address,
        delivery_date: formData.delivery_date,
        delivery_time: formData.delivery_time,
        additional_requests: formData.additional_requests,
        order_notes: formData.order_notes
      });

      if (orderRef) {
        setSuccessOrderRef(orderRef);
        
        // Build WhatsApp message
        const itemsText = cart.map(item => 
          `- ${item.food.name} (Qty: ${item.quantity}) - ₦${(item.food.price * item.quantity).toLocaleString()}`
        ).join('\n');

        const message = `OMA KITCHEN — NEW FOOD ORDER (${orderRef})

Customer Name: ${formData.customer_name}
Phone Number: ${formData.phone_number}
Delivery Address: ${formData.delivery_address}
Preferred Delivery Date: ${formData.delivery_date}
Preferred Delivery Time: ${formData.delivery_time}

ORDER DETAILS:
${itemsText}

Subtotal: ₦${subtotal.toLocaleString()}
Delivery Fee: ₦${delivery_fee.toLocaleString()}
Estimated Total: ₦${total_amount.toLocaleString()}

Additional Requests: ${formData.additional_requests || 'None'}
Order Notes: ${formData.order_notes || 'None'}

Hello Oma Kitchen, I would like to confirm this order. Thank you.`;

        const encodedMessage = encodeURIComponent(message);
        const whatsappNum = siteSettings.whatsapp_number.replace(/[^0-9]/g, '');
        const whatsappUrl = `https://wa.me/${whatsappNum}?text=${encodedMessage}`;

        // Clear cart after short delay and open WhatsApp
        setTimeout(() => {
          window.open(whatsappUrl, '_blank');
          clearCart();
        }, 1500);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-orange-100 my-8 animate-fadeIn">
        
        {/* Modal Header */}
        <div className="bg-[#171717] text-white px-6 py-5 flex items-center justify-between border-b-4 border-[#C62828]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#C62828] flex items-center justify-center text-white">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-['Playfair_Display'] text-xl font-bold">Complete Your Order</h2>
              <p className="text-stone-400 text-xs">Oma Kitchen Secure Checkout & WhatsApp Dispatch</p>
            </div>
          </div>
          <button
            onClick={closeOrderModal}
            className="w-9 h-9 rounded-full bg-stone-800 hover:bg-stone-700 text-stone-300 flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {successOrderRef ? (
          <div className="p-8 text-center space-y-6">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
              <CheckCircle className="w-10 h-10" />
            </div>
            <div className="space-y-2">
              <h3 className="font-['Playfair_Display'] text-2xl font-bold text-[#171717]">
                Order Saved Successfully!
              </h3>
              <p className="text-stone-600 text-sm max-w-md mx-auto">
                Your order reference is <strong className="text-[#C62828]">{successOrderRef}</strong>. We are redirecting you to WhatsApp to send your order and confirm with our kitchen team.
              </p>
            </div>
            <div className="pt-4">
              <button
                onClick={closeOrderModal}
                className="bg-[#171717] hover:bg-stone-800 text-white font-medium px-6 py-3 rounded-xl transition-colors"
              >
                Return to Website
              </button>
            </div>
          </div>
        ) : (
          <div className="p-6 sm:p-8 max-h-[80vh] overflow-y-auto space-y-6">
            
            {/* Selected Items Summary */}
            <div>
              <h3 className="font-['Playfair_Display'] text-lg font-bold text-[#171717] mb-3">
                Selected Meals ({cart.reduce((sum, i) => sum + i.quantity, 0)})
              </h3>

              {cart.length === 0 ? (
                <div className="bg-stone-50 rounded-2xl p-6 text-center border border-stone-200">
                  <p className="text-stone-500 text-sm">Your order list is empty. Please select meals from the menu.</p>
                </div>
              ) : (
                <div className="space-y-3 bg-stone-50/70 p-4 rounded-2xl border border-stone-200">
                  {cart.map((item) => (
                    <div key={item.food.id} className="flex items-center justify-between gap-4 py-2 border-b border-stone-200/60 last:border-0">
                      <div className="flex items-center gap-3">
                        <img src={item.food.image_url} alt={item.food.name} className="w-12 h-12 rounded-xl object-cover shadow-xs" />
                        <div>
                          <h4 className="font-semibold text-sm text-[#171717]">{item.food.name}</h4>
                          <span className="text-xs text-[#C62828] font-medium">₦{item.food.price.toLocaleString()} each</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <div className="flex items-center bg-white rounded-lg border border-stone-200 shadow-xs">
                          <button
                            type="button"
                            onClick={() => updateCartQuantity(item.food.id, item.quantity - 1)}
                            className="p-1.5 hover:bg-stone-100 text-stone-600 rounded-l-lg transition-colors"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="px-3 text-sm font-bold text-[#171717]">{item.quantity}</span>
                          <button
                            type="button"
                            onClick={() => updateCartQuantity(item.food.id, item.quantity + 1)}
                            className="p-1.5 hover:bg-stone-100 text-stone-600 rounded-r-lg transition-colors"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        
                        <span className="text-sm font-bold text-[#171717] w-20 text-right">
                          ₦{(item.food.price * item.quantity).toLocaleString()}
                        </span>

                        <button
                          type="button"
                          onClick={() => removeFromCart(item.food.id)}
                          className="text-stone-400 hover:text-rose-600 p-1 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}

                  <div className="pt-3 border-t border-stone-200 space-y-1.5 text-sm">
                    <div className="flex justify-between text-stone-600">
                      <span>Subtotal:</span>
                      <span className="font-medium">₦{subtotal.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-stone-600">
                      <span>Estimated Delivery Fee:</span>
                      <span className="font-medium">₦{delivery_fee.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-lg font-bold text-[#171717] pt-2 border-t border-stone-200">
                      <span>Total Estimate:</span>
                      <span className="text-[#C62828]">₦{total_amount.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Order Form */}
            {cart.length > 0 && (
              <form onSubmit={handleSubmitOrder} className="space-y-4 pt-2">
                <h3 className="font-['Playfair_Display'] text-lg font-bold text-[#171717]">
                  Delivery Information
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-1">
                      Full Name *
                    </label>
                    <div className="relative">
                      <User className="absolute left-3.5 top-3.5 w-4 h-4 text-stone-400" />
                      <input
                        type="text"
                        name="customer_name"
                        required
                        value={formData.customer_name}
                        onChange={handleInputChange}
                        placeholder="e.g. Oluwaseun Adeleke"
                        className="w-full pl-10 pr-4 py-3 bg-stone-50 border border-stone-200 rounded-xl text-sm focus:outline-none focus:border-[#C62828] focus:bg-white transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-1">
                      Phone Number *
                    </label>
                    <div className="relative">
                      <PhoneCall className="absolute left-3.5 top-3.5 w-4 h-4 text-stone-400" />
                      <input
                        type="tel"
                        name="phone_number"
                        required
                        value={formData.phone_number}
                        onChange={handleInputChange}
                        placeholder="e.g. 08031234567"
                        className="w-full pl-10 pr-4 py-3 bg-stone-50 border border-stone-200 rounded-xl text-sm focus:outline-none focus:border-[#C62828] focus:bg-white transition-all"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-1">
                    Delivery Full Address *
                  </label>
                  <div className="relative">
                    <MapPin className="absolute left-3.5 top-3.5 w-4 h-4 text-stone-400" />
                    <input
                      type="text"
                      name="delivery_address"
                      required
                      value={formData.delivery_address}
                      onChange={handleInputChange}
                      placeholder="e.g. 12 Adeola Odeku Street, Victoria Island, Lagos"
                      className="w-full pl-10 pr-4 py-3 bg-stone-50 border border-stone-200 rounded-xl text-sm focus:outline-none focus:border-[#C62828] focus:bg-white transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-1">
                      Preferred Delivery Date *
                    </label>
                    <div className="relative">
                      <Calendar className="absolute left-3.5 top-3.5 w-4 h-4 text-stone-400" />
                      <input
                        type="date"
                        name="delivery_date"
                        required
                        value={formData.delivery_date}
                        onChange={handleInputChange}
                        className="w-full pl-10 pr-4 py-3 bg-stone-50 border border-stone-200 rounded-xl text-sm focus:outline-none focus:border-[#C62828] focus:bg-white transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-1">
                      Preferred Delivery Time *
                    </label>
                    <div className="relative">
                      <Clock className="absolute left-3.5 top-3.5 w-4 h-4 text-stone-400" />
                      <select
                        name="delivery_time"
                        value={formData.delivery_time}
                        onChange={handleInputChange}
                        className="w-full pl-10 pr-4 py-3 bg-stone-50 border border-stone-200 rounded-xl text-sm focus:outline-none focus:border-[#C62828] focus:bg-white transition-all"
                      >
                        <option value="11:00 AM - 1:00 PM">11:00 AM - 1:00 PM (Lunch)</option>
                        <option value="1:00 PM - 3:00 PM">1:00 PM - 3:00 PM (Afternoon)</option>
                        <option value="4:00 PM - 6:00 PM">4:00 PM - 6:00 PM (Evening)</option>
                        <option value="6:00 PM - 8:00 PM">6:00 PM - 8:00 PM (Dinner)</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-1">
                    Additional Requests / Order Notes (Optional)
                  </label>
                  <textarea
                    name="additional_requests"
                    rows={2}
                    value={formData.additional_requests}
                    onChange={handleInputChange}
                    placeholder="e.g. Less pepper, extra plantain, etc."
                    className="w-full p-3 bg-stone-50 border border-stone-200 rounded-xl text-sm focus:outline-none focus:border-[#C62828] focus:bg-white transition-all"
                  />
                </div>

                <div className="pt-4">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-4 rounded-xl transition-all shadow-lg flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    <PhoneCall className="w-5 h-5" />
                    <span>{submitting ? 'Processing Order...' : 'PLACE ORDER ON WHATSAPP'}</span>
                  </button>
                  <p className="text-center text-xs text-stone-500 mt-2">
                    Clicking this will save your order and open WhatsApp to send your pre-filled order message to Oma Kitchen.
                  </p>
                </div>
              </form>
            )}

          </div>
        )}

      </div>
    </div>
  );
};
