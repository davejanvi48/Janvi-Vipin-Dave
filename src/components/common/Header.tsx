import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import {
  Search,
  ShoppingBag,
  Heart,
  Menu,
  X,
  User,
  Sparkles,
  ChevronDown,
  Globe,
  Tag,
  Check,
} from 'lucide-react';
import { ProductCategory, PersonalizationState } from '../../types/ecommerce';
import { trackCategoryClick, trackHeroCtaClick } from '../../services/analytics';

export const Header: React.FC = () => {
  const {
    cartCount,
    cartSubtotal,
    freeShippingRemaining,
    isFreeShipping,
    setIsCartOpen,
    wishlist,
    setIsWishlistOpen,
    setIsSearchOpen,
    activeCategory,
    setActiveCategory,
    personalizationState,
    setPersonalizationState,
    currency,
    setCurrency,
    formatPrice,
    setSelectedCollection,
  } = useStore();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [personalizationMenuOpen, setPersonalizationMenuOpen] = useState(false);
  const [currencyMenuOpen, setCurrencyMenuOpen] = useState(false);

  const navLinks: { label: string; category: ProductCategory; isCollection?: boolean; collectionName?: string }[] = [
    { label: 'Best Sellers', category: 'all' },
    { label: 'New Arrivals', category: 'all' },
    { label: 'Apparel', category: 'apparel' },
    { label: 'Drinkware', category: 'drinkware' },
    { label: 'Bags', category: 'bags' },
    { label: 'Stationery', category: 'stationery' },
    { label: 'Gifts', category: 'gifts' },
    { label: 'Collections', category: 'collections' },
  ];

  const handleNavClick = (link: typeof navLinks[0]) => {
    setActiveCategory(link.category);
    if (link.isCollection && link.collectionName) {
      setSelectedCollection(link.collectionName);
    } else {
      setSelectedCollection(null);
    }
    trackCategoryClick(link.label);
    setMobileMenuOpen(false);

    // Smooth scroll to relevant section
    if (link.label === 'Best Sellers') {
      const el = document.getElementById('best-sellers-section');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else if (link.label === 'New Arrivals') {
      const el = document.getElementById('new-arrivals-section');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else if (link.label === 'Gifts') {
      const el = document.getElementById('gifts-section');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else if (link.label === 'Collections') {
      const el = document.getElementById('limited-edition-section');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else {
      const el = document.getElementById('category-grid-section');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const personalizationModes: { key: PersonalizationState; label: string; desc: string }[] = [
    { key: 'new', label: 'New Visitor', desc: 'Shows "Explore what\'s trending"' },
    { key: 'returning', label: 'Returning Visitor', desc: 'Shows "Welcome back — continue shopping"' },
    { key: 'viewing', label: 'Product Viewer', desc: 'Shows "You may also like" based on views' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#E8EAED] transition-all">
      {/* 1. Announcement Bar */}
      <div
        id="gms-announcement-bar"
        className="bg-[#202124] text-white text-xs py-2 px-4 transition-colors"
      >
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          {/* Shipping highlight */}
          <div className="flex items-center space-x-2 text-center sm:text-left">
            <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-bold bg-[#34A853] text-white uppercase tracking-wider">
              Carbon Neutral
            </span>
            <span className="text-[#E8EAED]">
              {isFreeShipping ? (
                <span className="text-[#81C995] font-semibold">🎉 You unlocked FREE US Standard Shipping!</span>
              ) : (
                <span>
                  Free US shipping on orders over $50 (Add <strong className="text-white font-bold">{formatPrice(freeShippingRemaining)}</strong> more)
                </span>
              )}
            </span>
          </div>

          {/* Controls: Personalization Tester & Currency */}
          <div className="flex items-center space-x-4">
            {/* Personalization State Switcher for demo */}
            <div className="relative">
              <button
                onClick={() => setPersonalizationMenuOpen(!personalizationMenuOpen)}
                className="flex items-center space-x-1.5 text-xs text-[#BDC1C6] hover:text-white bg-white/10 hover:bg-white/20 px-2 py-0.5 rounded-full transition-colors"
                title="Switch visitor mode to preview dynamic personalized recommendations"
                data-analytics-event="visitor_mode_toggle"
              >
                <Sparkles className="w-3 h-3 text-[#FBBC04]" />
                <span>Mode: <strong className="text-white capitalize">{personalizationState}</strong></span>
                <ChevronDown className="w-3 h-3" />
              </button>

              {personalizationMenuOpen && (
                <>
                  <div
                    className="fixed inset-0 z-10"
                    onClick={() => setPersonalizationMenuOpen(false)}
                  />
                  <div className="absolute right-0 mt-1 w-64 bg-white text-[#202124] rounded-xl shadow-xl border border-[#E8EAED] p-2 z-20">
                    <div className="px-2 py-1 border-b border-[#F1F3F4] mb-1">
                      <p className="text-[11px] font-semibold text-[#5F6368] uppercase tracking-wider">
                        Personalization UX States
                      </p>
                    </div>
                    {personalizationModes.map((mode) => (
                      <button
                        key={mode.key}
                        onClick={() => {
                          setPersonalizationState(mode.key);
                          setPersonalizationMenuOpen(false);
                        }}
                        className={`w-full text-left px-2.5 py-2 rounded-lg text-xs flex items-start justify-between transition-colors ${
                          personalizationState === mode.key
                            ? 'bg-[#E8F0FE] text-[#1A73E8] font-semibold'
                            : 'hover:bg-[#F8F9FA] text-[#3C4043]'
                        }`}
                      >
                        <div>
                          <p className="font-medium">{mode.label}</p>
                          <p className="text-[10px] text-[#5F6368] font-normal">{mode.desc}</p>
                        </div>
                        {personalizationState === mode.key && (
                          <Check className="w-3.5 h-3.5 text-[#1A73E8] mt-0.5 flex-shrink-0" />
                        )}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* Currency selector */}
            <div className="relative hidden md:block">
              <button
                onClick={() => setCurrencyMenuOpen(!currencyMenuOpen)}
                className="flex items-center space-x-1 text-xs text-[#BDC1C6] hover:text-white transition-colors"
              >
                <Globe className="w-3 h-3" />
                <span>{currency}</span>
                <ChevronDown className="w-2.5 h-2.5" />
              </button>
              {currencyMenuOpen && (
                <>
                  <div
                    className="fixed inset-0 z-10"
                    onClick={() => setCurrencyMenuOpen(false)}
                  />
                  <div className="absolute right-0 mt-1 w-28 bg-white text-[#202124] rounded-lg shadow-lg border border-[#E8EAED] py-1 z-20">
                    {(['USD', 'EUR', 'GBP', 'CAD'] as const).map((curr) => (
                      <button
                        key={curr}
                        onClick={() => {
                          setCurrency(curr);
                          setCurrencyMenuOpen(false);
                        }}
                        className={`w-full text-left px-3 py-1.5 text-xs flex items-center justify-between hover:bg-[#F8F9FA] ${
                          currency === curr ? 'font-bold text-[#1A73E8]' : 'text-[#3C4043]'
                        }`}
                      >
                        <span>{curr}</span>
                        {currency === curr && <Check className="w-3 h-3 text-[#1A73E8]" />}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* 2. Main Sticky Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Left: Mobile Hamburger & Logo */}
          <div className="flex items-center space-x-3 sm:space-x-4">
            <button
              id="gms-mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg text-[#5F6368] hover:text-[#202124] hover:bg-[#F1F3F4] transition-colors"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>

            {/* Google Merchandise Store Logo */}
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                setActiveCategory('all');
                setSelectedCollection(null);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="flex items-center space-x-2 group focus:outline-none"
              data-analytics-event="logo_click"
            >
              {/* Google 4-Color Icon Graphic */}
              <div className="w-8 h-8 rounded-full bg-white shadow-sm border border-[#E8EAED] flex items-center justify-center p-1.5 transition-transform group-hover:scale-105">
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

              <div className="flex flex-col">
                <div className="flex items-center space-x-1 leading-none">
                  <span className="font-bold text-lg text-[#202124] tracking-tight">Google</span>
                  <span className="text-xs font-semibold px-1.5 py-0.5 rounded bg-[#E8F0FE] text-[#1A73E8] tracking-wider uppercase">
                    Store
                  </span>
                </div>
                <span className="text-[10px] font-medium text-[#5F6368] tracking-wider uppercase">
                  Merchandise
                </span>
              </div>
            </a>
          </div>

          {/* Center: Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navLinks.map((link) => {
              const isActive = activeCategory === link.category && link.category !== 'all';
              return (
                <button
                  key={link.label}
                  onClick={() => handleNavClick(link)}
                  className={`px-3 py-2 text-sm font-medium rounded-full transition-all relative ${
                    isActive
                      ? 'text-[#1A73E8] bg-[#E8F0FE]'
                      : 'text-[#5F6368] hover:text-[#202124] hover:bg-[#F1F3F4]'
                  }`}
                  data-analytics-event="category_click"
                  data-category={link.label}
                >
                  {link.label}
                  {link.label === 'Best Sellers' && (
                    <span className="absolute -top-1 right-1 w-2 h-2 rounded-full bg-[#EA4335]" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right: Actions (Search, Wishlist, Cart) */}
          <div className="flex items-center space-x-1 sm:space-x-2">
            {/* Search Button */}
            <button
              id="gms-search-trigger"
              onClick={() => setIsSearchOpen(true)}
              className="flex items-center space-x-2 text-[#5F6368] hover:text-[#202124] hover:bg-[#F1F3F4] px-3 py-2 rounded-full text-sm font-medium transition-colors border border-transparent hover:border-[#E8EAED]"
              aria-label="Search products"
              data-analytics-event="search_trigger_click"
            >
              <Search className="w-4 h-4 text-[#5F6368]" />
              <span className="hidden md:inline text-xs text-[#5F6368]">Search store...</span>
              <kbd className="hidden md:inline-flex items-center px-1.5 py-0.5 text-[10px] font-mono text-[#5F6368] bg-[#F1F3F4] border border-[#DADCE0] rounded">
                ⌘K
              </kbd>
            </button>

            {/* Wishlist Button */}
            <button
              id="gms-wishlist-trigger"
              onClick={() => setIsWishlistOpen(true)}
              className="p-2.5 rounded-full text-[#5F6368] hover:text-[#202124] hover:bg-[#F1F3F4] transition-colors relative"
              aria-label={`Wishlist (${wishlist.length} items)`}
              data-analytics-event="wishlist_drawer_click"
            >
              <Heart className={`w-5 h-5 ${wishlist.length > 0 ? 'fill-[#EA4335] text-[#EA4335]' : ''}`} />
              {wishlist.length > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-[#EA4335] text-white text-[10px] font-bold flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </button>

            {/* Shopping Cart Button */}
            <button
              id="gms-cart-trigger"
              onClick={() => setIsCartOpen(true)}
              className="flex items-center space-x-2 bg-[#1A73E8] hover:bg-[#1557B0] text-white px-3.5 py-2 rounded-full transition-all shadow-sm hover:shadow active:scale-95"
              aria-label={`Shopping cart with ${cartCount} items`}
              data-analytics-event="view_cart"
            >
              <div className="relative">
                <ShoppingBag className="w-4 h-4" />
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-[#EA4335] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center ring-2 ring-white">
                    {cartCount}
                  </span>
                )}
              </div>
              <span className="text-xs font-semibold hidden sm:inline">
                {cartCount > 0 ? formatPrice(cartSubtotal) : 'Cart'}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#E8EAED] bg-white px-4 pt-3 pb-6 space-y-2 shadow-xl animate-in slide-in-from-top duration-200">
          <p className="text-xs font-bold text-[#5F6368] uppercase tracking-wider px-3 pt-2">
            Categories & Collections
          </p>
          <div className="grid grid-cols-2 gap-1.5">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => handleNavClick(link)}
                className="w-full text-left px-3 py-2.5 rounded-xl text-sm font-medium text-[#202124] hover:bg-[#F8F9FA] active:bg-[#E8F0FE] flex items-center justify-between"
              >
                <span>{link.label}</span>
                {link.label === 'Best Sellers' && (
                  <span className="text-[10px] bg-[#EA4335] text-white px-1.5 py-0.5 rounded font-bold">
                    HOT
                  </span>
                )}
              </button>
            ))}
          </div>

          <div className="pt-3 border-t border-[#F1F3F4] flex items-center justify-between px-3">
            <span className="text-xs text-[#5F6368]">Currency:</span>
            <div className="flex space-x-1">
              {(['USD', 'EUR', 'GBP', 'CAD'] as const).map((c) => (
                <button
                  key={c}
                  onClick={() => setCurrency(c)}
                  className={`px-2 py-1 text-xs rounded font-medium ${
                    currency === c ? 'bg-[#1A73E8] text-white' : 'bg-[#F1F3F4] text-[#3C4043]'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
