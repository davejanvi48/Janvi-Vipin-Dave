import React from 'react';
import { useStore } from '../../context/StoreContext';
import { ArrowRight, Sparkles } from 'lucide-react';
import { trackHeroCtaClick, trackCategoryClick } from '../../services/analytics';

export const CampaignSection: React.FC = () => {
  const { setActiveCategory } = useStore();

  const handleShopApparel = () => {
    trackHeroCtaClick('SHOP APPAREL', '#all-products-browser');
    trackCategoryClick('Apparel');
    setActiveCategory('apparel');
    const el = document.getElementById('all-products-browser');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="campaign-banner-section"
      className="py-16 sm:py-24 bg-[#202124] text-white relative overflow-hidden"
      data-analytics-event="campaign_banner"
    >
      {/* Subtle Google Colors background glow */}
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-[#4285F4]/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-[#EA4335]/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Image Collage / Lifestyle */}
          <div className="lg:col-span-6 order-2 lg:order-1">
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-2xl overflow-hidden shadow-2xl border border-white/10 aspect-[3/4] bg-neutral-800 transform -rotate-1 hover:rotate-0 transition-transform duration-500">
                <img
                  src="https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=800&q=80"
                  alt="Google Heavyweight French Terry Hoodie"
                  className="w-full h-full object-cover object-center"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="rounded-2xl overflow-hidden shadow-2xl border border-white/10 aspect-[3/4] bg-neutral-800 transform rotate-1 translate-y-6 hover:rotate-0 transition-transform duration-500">
                <img
                  src="https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=800&q=80"
                  alt="Android Minimalist Supima Cotton Tee"
                  className="w-full h-full object-cover object-center"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>

          {/* Right Column: Campaign Typography & CTA */}
          <div className="lg:col-span-6 order-1 lg:order-2 flex flex-col items-start space-y-6">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-semibold text-[#FBBC04]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Limited Release Apparel Drop</span>
            </div>

            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.05]">
              GOOGLE IT. <br />
              <span className="text-[#4285F4]">WEAR IT.</span>
            </h2>

            <p className="text-lg sm:text-xl text-[#BDC1C6] max-w-lg leading-relaxed">
              Your Google obsession doesn't have to stay on the screen.
            </p>

            <p className="text-sm text-[#9AA0A6] max-w-md">
              From heavy French terry hoodies with embroidered Google eyelets to silky US-grown Supima cotton tees. Built for engineers, creators, and everyday visionaries.
            </p>

            <div className="pt-2">
              <button
                id="campaign-shop-apparel-cta"
                onClick={handleShopApparel}
                className="inline-flex items-center space-x-3 bg-white hover:bg-[#F8F9FA] text-[#202124] hover:text-[#1A73E8] px-8 py-4 rounded-full font-extrabold text-sm sm:text-base transition-all shadow-lg active:scale-95 group"
                data-analytics-event="hero_cta_click"
                data-cta-name="SHOP APPAREL"
              >
                <span>SHOP APPAREL</span>
                <ArrowRight className="w-4 h-4 text-[#1A73E8] group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
