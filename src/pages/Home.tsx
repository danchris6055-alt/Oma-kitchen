import React from 'react';
import { Link } from 'react-router-dom';
import { Utensils, ShieldCheck, Heart, Sparkles, ArrowRight, Star, PhoneCall } from 'lucide-react';
import { useRestaurant } from '../context/RestaurantContext';
import { FoodCard } from '../components/FoodCard';

export const Home: React.FC = () => {
  const { foodItems, siteSettings, openOrderModal } = useRestaurant();

  // Get 6 featured or popular food items
  const popularMeals = foodItems.filter(f => f.is_featured).slice(0, 6);
  const displayMeals = popularMeals.length > 0 ? popularMeals : foodItems.slice(0, 6);

  const testimonials = [
    {
      name: 'Dr. Adebayo Salami',
      role: 'Lagos Resident',
      comment: 'The Jollof rice from Oma Kitchen tastes exactly like authentic Nigerian party jollof! Absolutely delicious and delivered right on time.',
      rating: 5
    },
    {
      name: 'Ngozi Okafor',
      role: 'Banker & Food Lover',
      comment: 'Their Ewa Agoyin with the special sauce is second to none. The packaging is neat and the taste is remarkably homemade.',
      rating: 5
    },
    {
      name: 'Tunde Bakare',
      role: 'Tech Entrepreneur',
      comment: 'Ordering via WhatsApp was so seamless. Received my Ofada rice hot and well-prepared. Highly recommended!',
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen bg-[#FFF8F2]">
      
      {/* Hero Section with Food & People Aligned to the Right */}
      <section className="relative overflow-hidden pt-20 pb-24 md:pt-32 md:pb-36 bg-[#171717] text-white">
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent z-10"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 bg-[#C62828] text-white px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider shadow">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Authentic Nigerian Flavours</span>
              </div>
              
              <h1 className="font-['Playfair_Display'] text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight">
                {siteSettings.hero_heading}
              </h1>

              <p className="text-stone-300 text-lg leading-relaxed max-w-xl mx-auto lg:mx-0">
                {siteSettings.hero_subheading}
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
                <Link
                  to="/menu"
                  className="w-full sm:w-auto bg-[#C62828] hover:bg-[#B71C1C] text-white font-medium px-8 py-4 rounded-2xl transition-all shadow-lg flex items-center justify-center gap-2"
                >
                  <span>Explore Our Menu</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <button
                  onClick={() => openOrderModal()}
                  className="w-full sm:w-auto bg-[#F57C00] hover:bg-[#E65100] text-white font-medium px-8 py-4 rounded-2xl transition-all shadow-lg flex items-center justify-center gap-2"
                >
                  <PhoneCall className="w-4 h-4" />
                  <span>Order Your Favourite Meal</span>
                </button>
              </div>

              <div className="pt-6 flex items-center justify-center lg:justify-start gap-6 text-xs text-stone-300 font-medium flex-wrap">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                  <span>Freshly Prepared Daily</span>
                </div>
                <span>•</span>
                <div>Fast WhatsApp Ordering</div>
                <span>•</span>
                <div>Lagos Delivery</div>
              </div>
            </div>

            {/* Right Food & People Picture Aligned to Right */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-lg lg:max-w-none">
                <div className="absolute -inset-2 bg-gradient-to-r from-[#C62828] to-[#F57C00] rounded-3xl blur-xl opacity-40 animate-pulse"></div>
                <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-stone-800 bg-stone-900 aspect-4/3">
                  <img
                    src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=80"
                    alt="People enjoying delicious food together at Oma Kitchen"
                    className="w-full h-full object-cover object-right"
                  />
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Popular Meals Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <span className="text-[#C62828] text-xs font-bold uppercase tracking-widest">
              Our Tasty Selection
            </span>
            <h2 className="font-['Playfair_Display'] text-3xl sm:text-4xl font-bold text-[#171717]">
              Customer Favourites
            </h2>
            <p className="text-stone-600 text-base">
              Discover some of the delicious meals our customers love and order every day.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {displayMeals.map(food => (
              <FoodCard key={food.id} food={food} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/menu"
              className="inline-flex items-center gap-2 bg-[#171717] hover:bg-stone-800 text-white font-medium px-8 py-4 rounded-2xl transition-all shadow"
            >
              <span>View Full Menu & Prices</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Oma Kitchen */}
      <section className="py-20 bg-[#FFF8F2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <span className="text-[#F57C00] text-xs font-bold uppercase tracking-widest">
              The Oma Kitchen Promise
            </span>
            <h2 className="font-['Playfair_Display'] text-3xl sm:text-4xl font-bold text-[#171717]">
              Why Customers Love Our Kitchen
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-orange-100 text-center space-y-4 hover:-translate-y-1 transition-transform">
              <div className="w-14 h-14 bg-red-100 text-[#C62828] rounded-2xl flex items-center justify-center mx-auto">
                <Utensils className="w-7 h-7" />
              </div>
              <h3 className="font-['Playfair_Display'] text-xl font-bold text-[#171717]">Freshly Prepared</h3>
              <p className="text-stone-600 text-sm leading-relaxed">
                Delicious meals prepared with quality ingredients, organic spices, and utmost hygiene.
              </p>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-sm border border-orange-100 text-center space-y-4 hover:-translate-y-1 transition-transform">
              <div className="w-14 h-14 bg-orange-100 text-[#F57C00] rounded-2xl flex items-center justify-center mx-auto">
                <Heart className="w-7 h-7" />
              </div>
              <h3 className="font-['Playfair_Display'] text-xl font-bold text-[#171717]">Authentic Taste</h3>
              <p className="text-stone-600 text-sm leading-relaxed">
                Enjoy the rich, traditional, and unforgettable flavors of authentic Nigerian cuisine.
              </p>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-sm border border-orange-100 text-center space-y-4 hover:-translate-y-1 transition-transform">
              <div className="w-14 h-14 bg-amber-100 text-amber-600 rounded-2xl flex items-center justify-center mx-auto">
                <ShieldCheck className="w-7 h-7" />
              </div>
              <h3 className="font-['Playfair_Display'] text-xl font-bold text-[#171717]">Affordable Meals</h3>
              <p className="text-stone-600 text-sm leading-relaxed">
                Delicious food at reasonable prices, offering great value for students, families, and professionals.
              </p>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-sm border border-orange-100 text-center space-y-4 hover:-translate-y-1 transition-transform">
              <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center mx-auto">
                <PhoneCall className="w-7 h-7" />
              </div>
              <h3 className="font-['Playfair_Display'] text-xl font-bold text-[#171717]">Easy Ordering</h3>
              <p className="text-stone-600 text-sm leading-relaxed">
                Place your orders conveniently through our online menu and complete instantly via WhatsApp.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Promotional Experience Section */}
      <section className="py-20 bg-[#171717] text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#C62828_1px,transparent_1px)] [background-size:16px_16px]"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <span className="text-[#F57C00] text-xs font-bold uppercase tracking-widest">
                Unforgettable Experience
              </span>
              <h2 className="font-['Playfair_Display'] text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
                Good Food. Great Taste. Unforgettable Experience.
              </h2>
              <p className="text-stone-300 text-base leading-relaxed">
                Every meal tells a story, and at Oma Kitchen, we make every bite memorable. Whether you are craving party jollof, soft pounded yam, or local delicacies, we serve perfection on every plate.
              </p>
              <div>
                <Link
                  to="/menu"
                  className="inline-flex items-center gap-2 bg-[#C62828] hover:bg-[#B71C1C] text-white font-medium px-8 py-4 rounded-2xl transition-all shadow-lg"
                >
                  <span>View Our Menu</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-stone-800 aspect-4/3">
                <img
                  src="https://images.unsplash.com/photo-1541544741938-0af808871cc0?auto=format&fit=crop&w=1000&q=80"
                  alt="Nigerian Food Delicacies"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <span className="text-[#C62828] text-xs font-bold uppercase tracking-widest">
              Customer Reviews
            </span>
            <h2 className="font-['Playfair_Display'] text-3xl sm:text-4xl font-bold text-[#171717]">
              What Our Customers Say
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, idx) => (
              <div key={idx} className="bg-[#FFF8F2] p-8 rounded-3xl border border-orange-100 flex flex-col justify-between shadow-xs">
                <div className="space-y-4">
                  <div className="flex gap-1 text-amber-500">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <p className="text-stone-700 text-sm leading-relaxed italic">
                    "{t.comment}"
                  </p>
                </div>
                <div className="pt-6 mt-6 border-t border-orange-200/50 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#C62828] text-white flex items-center justify-center font-bold text-sm">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-[#171717]">{t.name}</h4>
                    <span className="text-xs text-stone-500">{t.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
};
