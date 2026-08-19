import React from 'react';
import { useStore } from '../../context/StoreContext';
import { ArrowRight, Sparkles, ShieldCheck, Leaf, Truck } from 'lucide-react';
import { trackHeroCtaClick } from '../../services/analytics';

export const HeroSection: React.FC = () => {
  const { setActiveCategory } = useStore();

  const handleShopBestSellers = () => {
    trackHeroCtaClick('SHOP BEST SELLERS', '#best-sellers-section');
    const el = document.getElementById('best-sellers-section');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleExploreNewArrivals = () => {
    trackHeroCtaClick('EXPLORE NEW ARRIVALS', '#new-arrivals-section');
    const el = document.getElementById('new-arrivals-section');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="gms-hero-section"
      className="relative bg-gradient-to-b from-[#F8F9FA] via-white to-[#F8F9FA] border-b border-[#E8EAED] overflow-hidden pt-8 pb-16 lg:py-20"
      data-analytics-event="hero_section"
    >
      {/* Decorative Subtle Google Dots / Background Blobs */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 pointer-events-none opacity-40 blur-3xl">
        <div className="absolute -top-10 left-1/4 w-72 h-72 bg-[#4285F4]/20 rounded-full" />
        <div className="absolute top-20 right-1/4 w-60 h-60 bg-[#FBBC04]/20 rounded-full" />
        <div className="absolute top-40 left-1/3 w-64 h-64 bg-[#34A853]/15 rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Column: Headlines & Call to Actions */}
          <div className="lg:col-span-7 flex flex-col items-start text-left space-y-6">
            {/* Tag badge */}
            <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-white border border-[#E8EAED] shadow-sm text-xs font-semibold text-[#202124]">
              <span className="w-2 h-2 rounded-full bg-[#1A73E8] animate-pulse" />
              <span className="text-[#1A73E8]">New Season 2026 Collection</span>
              <span className="text-[#BDC1C6]">•</span>
              <span className="text-[#5F6368]">Sustainable & Mountain View Designed</span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#202124] leading-[1.08]">
              WEAR WHAT <br className="hidden sm:inline" />
              <span className="bg-gradient-to-r from-[#4285F4] via-[#EA4335] via-[#FBBC04] to-[#34A853] bg-clip-text text-transparent">
                YOU GOOGLE
              </span>
            </h1>

            {/* Subheadline */}
            <p className="text-lg sm:text-xl text-[#5F6368] max-w-xl leading-relaxed">
              Discover Google's latest collection of apparel, lifestyle products and gifts.
              Crafted from GOTS-certified organic cotton, recycled ocean plastics, and timeless tech aesthetics.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-3 sm:space-y-0 sm:space-x-4 w-full sm:w-auto pt-2">
              <button
                id="hero-primary-cta"
                onClick={handleShopBestSellers}
                className="inline-flex items-center justify-center space-x-2 bg-[#1A73E8] hover:bg-[#1557B0] text-white px-7 py-4 rounded-full font-bold text-sm sm:text-base transition-all shadow-md hover:shadow-lg active:scale-95"
                data-analytics-event="hero_cta_click"
                data-cta-name="SHOP BEST SELLERS"
              >
                <span>SHOP BEST SELLERS</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                id="hero-secondary-cta"
                onClick={handleExploreNewArrivals}
                className="inline-flex items-center justify-center space-x-2 bg-white hover:bg-[#F8F9FA] text-[#202124] border border-[#DADCE0] hover:border-[#BDC1C6] px-7 py-4 rounded-full font-bold text-sm sm:text-base transition-all shadow-sm active:scale-95"
                data-analytics-event="hero_cta_click"
                data-cta-name="EXPLORE NEW ARRIVALS"
              >
                <span>EXPLORE NEW ARRIVALS</span>
              </button>
            </div>

            {/* Key Micro Trust Badges */}
            <div className="pt-4 border-t border-[#E8EAED] grid grid-cols-3 gap-4 w-full max-w-lg text-[#5F6368] text-xs">
              <div className="flex items-center space-x-2">
                <Leaf className="w-4 h-4 text-[#34A853] flex-shrink-0" />
                <span className="font-medium">100% Eco Packaging</span>
              </div>
              <div className="flex items-center space-x-2">
                <Truck className="w-4 h-4 text-[#4285F4] flex-shrink-0" />
                <span className="font-medium">Free US Shipping $50+</span>
              </div>
              <div className="flex items-center space-x-2">
                <ShieldCheck className="w-4 h-4 text-[#EA4335] flex-shrink-0" />
                <span className="font-medium">Authentic Quality</span>
              </div>
            </div>
          </div>

          {/* Right Column: High-Impact Lifestyle Imagery & Product Floats */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Main Feature Lifestyle Image Card */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white aspect-[4/5] bg-[#E8EAED]">
                <img
                  src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=80"
                  alt="Google Merchandise Store Premium Lifestyle Apparel"
                  className="w-full h-full object-cover object-center"
                  loading="eager"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                {/* Bottom Overlay Label */}
                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <span className="text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-white/20 backdrop-blur-md">
                    Featured Drop
                  </span>
                  <p className="text-xl font-bold mt-1">Chrome Dino 404 & Cloud Heavyweights</p>
                  <p className="text-xs text-white/80 mt-0.5">Heavy French Terry Cotton & Minimalist Tech Essentials</p>
                </div>
              </div>

              {/* Floating interactive badge 1: Best Seller pill */}
              <div className="absolute -top-4 -left-4 sm:-left-6 bg-white/95 backdrop-blur-md rounded-2xl p-3 shadow-xl border border-[#E8EAED] flex items-center space-x-3 animate-in fade-in slide-in-from-left duration-700">
                <div className="w-10 h-10 rounded-xl bg-[#E8F0FE] flex items-center justify-center text-[#1A73E8]">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-[#202124]">Organic Heavyweight Hoodie</p>
                  <p className="text-[11px] text-[#34A853] font-semibold">★ 4.9 (340+ Reviews)</p>
                </div>
              </div>

              {/* Floating interactive badge 2: Dino Plush */}
              <div className="absolute -bottom-4 -right-4 sm:-right-6 bg-white/95 backdrop-blur-md rounded-2xl p-3 shadow-xl border border-[#E8EAED] flex items-center space-x-3 animate-in fade-in slide-in-from-right duration-700">
                <div className="w-10 h-10 rounded-xl bg-[#FEF7E0] flex items-center justify-center text-[#B06000] font-bold text-sm">
                  🦖
                </div>
                <div>
                  <p className="text-xs font-bold text-[#202124]">Offline Dino Plush Toy</p>
                  <p className="text-[11px] text-[#EA4335] font-semibold">Limited Stock Remaining</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
