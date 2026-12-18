import React, { useState } from 'react';
import { Phone, MapPin, Mail, Send, CheckCircle2, PhoneCall } from 'lucide-react';
import { useRestaurant } from '../context/RestaurantContext';

export const Contact: React.FC = () => {
  const { siteSettings, submitContactMessage } = useRestaurant();
  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
    phone_number: '',
    subject: '',
    message: ''
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.full_name || !formData.email || !formData.message) {
      alert('Please fill in all required fields.');
      return;
    }

    setSubmitting(true);
    try {
      await submitContactMessage(formData);
      setSubmitted(true);
      setFormData({
        full_name: '',
        email: '',
        phone_number: '',
        subject: '',
        message: ''
      });
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FFF8F2] pb-24">
      
      {/* Header Banner */}
      <section className="bg-[#171717] text-white py-16 md:py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#C62828_1px,transparent_1px)] [background-size:16px_16px]"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center max-w-3xl space-y-4">
          <span className="text-[#F57C00] text-xs font-bold uppercase tracking-widest">
            We Would Love To Hear From You
          </span>
          <h1 className="font-['Playfair_Display'] text-4xl sm:text-5xl font-extrabold">
            Get In Touch With Oma Kitchen
          </h1>
          <p className="text-stone-300 text-base leading-relaxed">
            Have questions, special catering requests, or want to place an order? Reach out to us today.
          </p>
        </div>
      </section>

      {/* Main Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Contact Info Sidebar */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white rounded-3xl p-8 shadow-sm border border-orange-100 space-y-6">
              <h3 className="font-['Playfair_Display'] text-2xl font-bold text-[#171717]">
                Contact Information
              </h3>

              <div className="space-y-5 text-sm text-stone-600">
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-red-100 text-[#C62828] flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <strong className="block text-[#171717] mb-0.5">Our Location</strong>
                    <span>{siteSettings.business_address}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-orange-100 text-[#F57C00] flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <strong className="block text-[#171717] mb-0.5">WhatsApp Orders</strong>
                    <a href={`https://wa.me/${siteSettings.whatsapp_number.replace(/[^0-9]/g, '')}`} target="_blank" rel="noreferrer" className="text-[#C62828] font-semibold hover:underline">
                      {siteSettings.whatsapp_number}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <strong className="block text-[#171717] mb-0.5">Email Address</strong>
                    <span>orders@omakitchen.ng</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-orange-100">
                <a
                  href={`https://wa.me/${siteSettings.whatsapp_number.replace(/[^0-9]/g, '')}?text=Hello%20Oma%20Kitchen,%20I%20would%20like%20to%20make%20an%20inquiry.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-medium py-3.5 rounded-2xl transition-all shadow flex items-center justify-center gap-2"
                >
                  <PhoneCall className="w-4 h-4" />
                  <span>Chat on WhatsApp Now</span>
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-8">
            <div className="bg-white rounded-3xl p-8 sm:p-10 shadow-sm border border-orange-100">
              <h3 className="font-['Playfair_Display'] text-2xl font-bold text-[#171717] mb-2">
                Send Us a Message
              </h3>
              <p className="text-stone-600 text-sm mb-8">
                Fill out the form below and our team will get back to you promptly.
              </p>

              {submitted ? (
                <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-8 text-center space-y-4">
                  <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h4 className="font-['Playfair_Display'] text-xl font-bold text-[#171717]">Message Received!</h4>
                  <p className="text-stone-600 text-sm max-w-md mx-auto">
                    Thank you for contacting Oma Kitchen. Your message has been saved and sent successfully. We will respond shortly.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="bg-[#171717] text-white text-xs font-semibold px-6 py-3 rounded-xl transition-colors"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="full_name"
                        required
                        value={formData.full_name}
                        onChange={handleChange}
                        placeholder="e.g. Folake Adebayo"
                        className="w-full p-3.5 bg-stone-50 border border-stone-200 rounded-xl text-sm focus:outline-none focus:border-[#C62828] focus:bg-white transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="e.g. folake@example.com"
                        className="w-full p-3.5 bg-stone-50 border border-stone-200 rounded-xl text-sm focus:outline-none focus:border-[#C62828] focus:bg-white transition-all"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-2">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        name="phone_number"
                        required
                        value={formData.phone_number}
                        onChange={handleChange}
                        placeholder="e.g. 08031234567"
                        className="w-full p-3.5 bg-stone-50 border border-stone-200 rounded-xl text-sm focus:outline-none focus:border-[#C62828] focus:bg-white transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-2">
                        Subject *
                      </label>
                      <input
                        type="text"
                        name="subject"
                        required
                        value={formData.subject}
                        onChange={handleChange}
                        placeholder="e.g. Catering for Party / General Inquiry"
                        className="w-full p-3.5 bg-stone-50 border border-stone-200 rounded-xl text-sm focus:outline-none focus:border-[#C62828] focus:bg-white transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-2">
                      Message *
                    </label>
                    <textarea
                      name="message"
                      rows={5}
                      required
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Type your message, event details, or inquiry here..."
                      className="w-full p-3.5 bg-stone-50 border border-stone-200 rounded-xl text-sm focus:outline-none focus:border-[#C62828] focus:bg-white transition-all"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full bg-[#C62828] hover:bg-[#B71C1C] text-white font-bold py-4 rounded-xl transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    <Send className="w-4 h-4" />
                    <span>{submitting ? 'Sending Message...' : 'Submit Message'}</span>
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>
      </section>

    </div>
  );
};
