import React from 'react';
import { Link } from 'react-router-dom';
import { Utensils, Heart, Award, CheckCircle, ArrowRight } from 'lucide-react';
import { useRestaurant } from '../context/RestaurantContext';

export const About: React.FC = () => {
  const { siteSettings } = useRestaurant();

  return (
    <div className="min-h-screen bg-[#FFF8F2] pb-20">
      
      {/* Header Banner */}
      <section className="bg-[#171717] text-white py-16 md:py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#C62828_1px,transparent_1px)] [background-size:16px_16px]"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center max-w-3xl space-y-4">
          <span className="text-[#F57C00] text-xs font-bold uppercase tracking-widest">
            Our Story & Passion
          </span>
          <h1 className="font-['Playfair_Display'] text-4xl sm:text-5xl font-extrabold">
            About Oma Kitchen
          </h1>
          <p className="text-stone-300 text-base sm:text-lg leading-relaxed">
            {siteSettings.about_story}
          </p>
        </div>
      </section>

      {/* Main Content Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
            <div className="lg:col-span-6 space-y-6">
              <span className="text-[#C62828] text-xs font-bold uppercase tracking-widest">
                Our Heritage
              </span>
              <h2 className="font-['Playfair_Display'] text-3xl sm:text-4xl font-bold text-[#171717]">
                Rooted in Tradition, Prepared with Excellence
              </h2>
              <p className="text-stone-700 text-base leading-relaxed">
                Founded with a deep love for authentic Nigerian culinary heritage, Oma Kitchen was born out of a desire to provide busy professionals, families, and food lovers with wholesome, hygienically prepared, and mouth-watering local dishes without compromising on traditional taste.
              </p>
              <p className="text-stone-700 text-base leading-relaxed">
                From carefully sourcing fresh ingredients from local markets to maintaining rigorous hygiene standards in our kitchen, every pot of soup and every tray of jollof rice is crafted to perfection.
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-3xl overflow-hidden shadow-xl border-4 border-white aspect-4/3">
                <img
                  src="https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=1000&q=80"
                  alt="Nigerian Food and Ingredients"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Mission & Vision */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
            <div className="bg-white p-8 sm:p-10 rounded-3xl shadow-sm border border-orange-100 space-y-4">
              <div className="w-12 h-12 bg-red-100 text-[#C62828] rounded-xl flex items-center justify-center font-bold">
                <Target className="w-6 h-6" />
              </div>
              <h3 className="font-['Playfair_Display'] text-2xl font-bold text-[#171717]">Our Mission</h3>
              <p className="text-stone-600 text-base leading-relaxed">
                {siteSettings.mission}
              </p>
            </div>

            <div className="bg-white p-8 sm:p-10 rounded-3xl shadow-sm border border-orange-100 space-y-4">
              <div className="w-12 h-12 bg-orange-100 text-[#F57C00] rounded-xl flex items-center justify-center font-bold">
                <Award className="w-6 h-6" />
              </div>
              <h3 className="font-['Playfair_Display'] text-2xl font-bold text-[#171717]">Our Vision</h3>
              <p className="text-stone-600 text-base leading-relaxed">
                {siteSettings.vision}
              </p>
            </div>
          </div>

          {/* What Makes Us Special & Food Philosophy */}
          <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-sm border border-orange-100 space-y-10">
            <div className="text-center max-w-2xl mx-auto space-y-2">
              <h2 className="font-['Playfair_Display'] text-3xl font-bold text-[#171717]">
                What Makes Us Special
              </h2>
              <p className="text-stone-600 text-sm">
                The core principles that guide every meal we serve at Oma Kitchen.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { title: 'Authentic Nigerian Recipes', desc: 'Prepared using time-tested traditional recipes handed down through generations.' },
                { title: 'Quality Ingredients', desc: 'Fresh meats, farm-fresh vegetables, and premium spices sourced directly.' },
                { title: 'Delicious Food', desc: 'Uncompromising focus on taste, aroma, texture, and visual presentation.' },
                { title: 'Customer Satisfaction', desc: 'Your happiness and delightful dining experience are our utmost priority.' },
                { title: 'Convenient Ordering', desc: 'Easy online catalogue browsing and instant WhatsApp order placement.' },
                { title: 'Hygienic Kitchen', desc: 'Prepared in a clean, state-of-the-art culinary environment.' }
              ].map((item, idx) => (
                <div key={idx} className="bg-[#FFF8F2] p-6 rounded-2xl border border-orange-200/60 space-y-2">
                  <div className="flex items-center gap-2 text-[#C62828] font-bold text-base">
                    <CheckCircle className="w-5 h-5 shrink-0" />
                    <h4>{item.title}</h4>
                  </div>
                  <p className="text-stone-600 text-sm pl-7 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="pt-8 border-t border-orange-100 text-center space-y-4">
              <h3 className="font-['Playfair_Display'] text-2xl font-bold text-[#171717]">
                Ready to Enjoy Something Delicious?
              </h3>
              <div>
                <Link
                  to="/menu"
                  className="inline-flex items-center gap-2 bg-[#F57C00] hover:bg-[#E65100] text-white font-medium px-8 py-4 rounded-2xl transition-all shadow"
                >
                  <span>Explore Our Menu</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

          </div>

        </div>
      </section>

    </div>
  );
};

function Target(props: any) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <circle cx="12" cy="12" r="6" />
      <circle cx="12" cy="12" r="2" />
    </svg>
  );
}
