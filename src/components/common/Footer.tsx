import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { Check, Mail, Globe, Shield, Terminal, ArrowUp } from 'lucide-react';
import { ProductCategory } from '../../types/ecommerce';

export const Footer: React.FC = () => {
  const {
    setActiveCategory,
    currency,
    setCurrency,
    setIsAnalyticsOpen,
    setIsGtmConfigOpen,
    showToast,
  } = useStore();

  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail || !newsletterEmail.includes('@')) {
      showToast('Please enter a valid email address', 'warning');
      return;
    }
    setSubscribed(true);
    showToast('Subscribed to Google Merchandise Store updates!', 'success');
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="gms-footer" className="bg-white border-t border-[#E8EAED] pt-16 pb-24 md:pb-12 text-[#202124]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Newsletter & Sustainability Pledge Card */}
        <div className="bg-[#F8F9FA] rounded-3xl p-8 sm:p-10 border border-[#E8EAED] mb-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <span className="text-xs font-bold text-[#1A73E8] uppercase tracking-wider">
              Google Store Insiders
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-[#202124] tracking-tight mt-1">
              Be first in line for limited drops
            </h3>
            <p className="text-sm text-[#5F6368] mt-2 max-w-md">
              Receive early access to Google I/O merchandise, Chrome Dino capsules, and exclusive promo codes.
            </p>
          </div>

          <div className="lg:col-span-5">
            {subscribed ? (
              <div className="bg-[#E6F4EA] border border-[#CEEAD6] text-[#137333] p-4 rounded-2xl flex items-center space-x-3 text-sm font-semibold">
                <Check className="w-5 h-5 text-[#137333]" />
                <span>You're subscribed! Check your inbox for 10% off.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2">
                <div className="relative flex-grow">
                  <Mail className="w-4 h-4 text-[#5F6368] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="Enter your work or personal email"
                    className="w-full pl-10 pr-4 py-3 bg-white text-sm rounded-full border border-[#DADCE0] text-[#202124] placeholder-[#5F6368] focus:outline-none focus:ring-2 focus:ring-[#1A73E8]"
                    required
                  />
                </div>
                <button
                  type="submit"
                  className="bg-[#1A73E8] hover:bg-[#1557B0] text-white px-6 py-3 rounded-full text-xs font-bold transition-all shadow-sm active:scale-95 whitespace-nowrap"
                  data-analytics-event="newsletter_signup"
                >
                  Join Insiders
                </button>
              </form>
            )}
            <p className="text-[11px] text-[#5F6368] mt-2">
              Unsubscribe anytime. We respect your privacy according to Google Privacy Policy.
            </p>
          </div>
        </div>

        {/* Footer Navigation Columns */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-12">
          {/* Brand Col */}
          <div className="col-span-2 md:col-span-4 lg:col-span-1 space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-7 h-7 rounded-full bg-white shadow-xs border border-[#E8EAED] flex items-center justify-center p-1">
                <svg viewBox="0 0 24 24" className="w-full h-full">
                  <path
                    fill="#4285F4"
                    d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.26 21.36 7.34 24 12 24z"
                  />
                  <path
                    fill="#FBBC04"
                    d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.25C.45 8.18 0 9.99 0 12s.45 3.82 1.25 5.42l4.03-3.15z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.34 0 3.26 2.64 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98z"
                  />
                </svg>
              </div>
              <span className="font-bold text-base text-[#202124]">Google Merchandise</span>
            </div>
            <p className="text-xs text-[#5F6368] leading-relaxed">
              Official merchandise from Mountain View, CA. Sustainable apparel, drinkware, and collector tech.
            </p>
            <div className="flex items-center space-x-2 pt-2">
              <button
                onClick={() => setIsAnalyticsOpen(true)}
                className="inline-flex items-center space-x-1.5 text-xs text-[#1A73E8] hover:text-[#1557B0] font-semibold bg-[#E8F0FE] px-2.5 py-1 rounded-md"
                title="Open live GA4/GTM dataLayer inspector"
                data-analytics-event="analytics_debugger_toggle"
              >
                <Terminal className="w-3.5 h-3.5" />
                <span>GA4 Console</span>
              </button>
              <button
                onClick={() => setIsGtmConfigOpen(true)}
                className="inline-flex items-center space-x-1 text-xs text-[#5F6368] hover:text-[#202124] border border-[#DADCE0] px-2 py-1 rounded-md"
                title="Configure Google Analytics 4 Measurement ID or GTM"
              >
                <span>Config</span>
              </button>
            </div>
          </div>

          {/* Col 1: Shop */}
          <div>
            <h4 className="text-xs font-bold text-[#202124] uppercase tracking-wider mb-3">
              Shop Categories
            </h4>
            <ul className="space-y-2 text-xs text-[#5F6368]">
              {([
                ['Apparel & Hoodies', 'apparel'],
                ['Drinkware & Tumblers', 'drinkware'],
                ['Bags & Backpacks', 'bags'],
                ['Stationery & Desks', 'stationery'],
                ['Gifts & Collectibles', 'gifts'],
              ] as const).map(([label, cat]) => (
                <li key={label}>
                  <button
                    onClick={() => {
                      setActiveCategory(cat as ProductCategory);
                      const el = document.getElementById('all-products-browser');
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="hover:text-[#1A73E8] transition-colors"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 2: Collections */}
          <div>
            <h4 className="text-xs font-bold text-[#202124] uppercase tracking-wider mb-3">
              Special Drops
            </h4>
            <ul className="space-y-2 text-xs text-[#5F6368]">
              <li>
                <a href="#limited-edition-section" className="hover:text-[#1A73E8]">
                  Chrome Dino 404
                </a>
              </li>
              <li>
                <a href="#limited-edition-section" className="hover:text-[#1A73E8]">
                  Google Cloud Next Series
                </a>
              </li>
              <li>
                <a href="#best-sellers-section" className="hover:text-[#1A73E8]">
                  Android 15 Bot Edition
                </a>
              </li>
              <li>
                <a href="#campaign-banner-section" className="hover:text-[#1A73E8]">
                  Mountain View Heritage
                </a>
              </li>
              <li>
                <a href="#best-sellers-section" className="hover:text-[#1A73E8]">
                  Organic French Terry
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Customer Care */}
          <div>
            <h4 className="text-xs font-bold text-[#202124] uppercase tracking-wider mb-3">
              Customer Care
            </h4>
            <ul className="space-y-2 text-xs text-[#5F6368]">
              <li>
                <a href="#trust-section" className="hover:text-[#1A73E8]">
                  Shipping & Delivery
                </a>
              </li>
              <li>
                <a href="#trust-section" className="hover:text-[#1A73E8]">
                  Returns & Exchanges (30 Days)
                </a>
              </li>
              <li>
                <button
                  onClick={() => showToast('Promo codes available: GOOGLE10 (10% off), FREESHIP (Free shipping)', 'info')}
                  className="hover:text-[#1A73E8]"
                >
                  Promo Codes & Discounts
                </button>
              </li>
              <li>
                <a href="#trust-section" className="hover:text-[#1A73E8]">
                  Sustainability Report
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Region & Compliance */}
          <div>
            <h4 className="text-xs font-bold text-[#202124] uppercase tracking-wider mb-3">
              Region & Currency
            </h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-2 text-xs text-[#5F6368]">
                <Globe className="w-4 h-4 text-[#1A73E8]" />
                <span>United States (USD $)</span>
              </div>
              <div className="flex space-x-1">
                {(['USD', 'EUR', 'GBP', 'CAD'] as const).map((curr) => (
                  <button
                    key={curr}
                    onClick={() => setCurrency(curr)}
                    className={`px-2 py-1 text-[11px] rounded font-bold transition-colors ${
                      currency === curr
                        ? 'bg-[#1A73E8] text-white'
                        : 'bg-[#F1F3F4] text-[#3C4043] hover:bg-[#E8EAED]'
                    }`}
                  >
                    {curr}
                  </button>
                ))}
              </div>
              <button
                onClick={scrollToTop}
                className="inline-flex items-center space-x-1 text-xs text-[#5F6368] hover:text-[#202124] pt-2"
              >
                <ArrowUp className="w-3.5 h-3.5" />
                <span>Back to top</span>
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Sub-footer */}
        <div className="pt-8 border-t border-[#E8EAED] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#5F6368]">
          <div className="flex flex-wrap items-center gap-4">
            <span>© {new Date().getFullYear()} Google Merchandise Store Redesign. All rights reserved.</span>
            <span className="text-[#BDC1C6]">•</span>
            <span className="text-[#34A853] font-medium flex items-center space-x-1">
              <Shield className="w-3 h-3 text-[#34A853]" />
              <span>100% Carbon Neutral Delivery</span>
            </span>
          </div>

          <div className="flex items-center space-x-4">
            <span className="text-[#5F6368]">Privacy</span>
            <span className="text-[#5F6368]">Terms of Service</span>
            <span className="text-[#5F6368]">Mountain View, CA</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
