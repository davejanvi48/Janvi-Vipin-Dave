import React, { useState, useEffect, useRef } from 'react';
import { useStore } from '../../context/StoreContext';
import { Search, X, TrendingUp, Sparkles, ArrowRight, CornerDownLeft } from 'lucide-react';
import { ProductCard } from '../common/ProductCard';
import { trackSearch } from '../../services/analytics';

export const SearchOverlay: React.FC = () => {
  const {
    isSearchOpen,
    setIsSearchOpen,
    searchQuery,
    setSearchQuery,
    products,
    openProductDetail,
    formatPrice,
  } = useStore();

  const inputRef = useRef<HTMLInputElement>(null);
  const [activeCategoryFilter, setActiveCategoryFilter] = useState<string>('all');

  const suggestedSearches = [
    'Google hoodie',
    'Google T-shirt',
    'Google mug',
    'Google gifts',
    'Best sellers',
    'New arrivals',
  ];

  useEffect(() => {
    if (isSearchOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isSearchOpen]);

  // Keyboard shortcut listener (Cmd+K / Ctrl+K / Escape)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsSearchOpen(!isSearchOpen);
      } else if (e.key === 'Escape' && isSearchOpen) {
        setIsSearchOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isSearchOpen, setIsSearchOpen]);

  if (!isSearchOpen) return null;

  const handleQueryChange = (q: string) => {
    setSearchQuery(q);
    if (q.trim().length > 1) {
      trackSearch(q, filteredResults.length);
    }
  };

  const cleanQuery = searchQuery.trim().toLowerCase();

  const filteredResults = products.filter((p) => {
    if (activeCategoryFilter !== 'all' && p.category !== activeCategoryFilter) {
      return false;
    }

    if (!cleanQuery) return true;

    // Smart search logic
    if (cleanQuery === 'best sellers' || cleanQuery === 'best seller') {
      return p.isBestSeller;
    }
    if (cleanQuery === 'new arrivals' || cleanQuery === 'new arrival') {
      return p.isNewArrival;
    }
    if (cleanQuery === 'gifts' || cleanQuery === 'gift') {
      return p.isGiftPick || p.category === 'gifts';
    }

    const inName = p.name.toLowerCase().includes(cleanQuery);
    const inBrand = p.brand.toLowerCase().includes(cleanQuery);
    const inCategory = p.category.toLowerCase().includes(cleanQuery);
    const inSubcategory = p.subcategory.toLowerCase().includes(cleanQuery);
    const inDescription = p.description.toLowerCase().includes(cleanQuery);
    const inCollection = p.collection?.toLowerCase().includes(cleanQuery);

    return inName || inBrand || inCategory || inSubcategory || inDescription || inCollection;
  });

  return (
    <div
      id="gms-search-overlay"
      className="fixed inset-0 z-50 overflow-y-auto bg-black/65 backdrop-blur-md p-2 sm:p-4 lg:p-6 flex items-start justify-center pt-8 sm:pt-16"
    >
      <div className="relative bg-white rounded-3xl shadow-2xl border border-[#E8EAED] max-w-4xl w-full max-h-[88vh] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        {/* Search Input Bar */}
        <div className="p-4 sm:p-6 border-b border-[#E8EAED] bg-white sticky top-0 z-20">
          <div className="flex items-center space-x-3 bg-[#F8F9FA] rounded-2xl px-4 py-3 border border-[#DADCE0] focus-within:border-[#1A73E8] focus-within:ring-2 focus-within:ring-[#1A73E8]/20 transition-all">
            <Search className="w-5 h-5 text-[#5F6368] flex-shrink-0" />
            <input
              ref={inputRef}
              type="text"
              value={searchQuery}
              onChange={(e) => handleQueryChange(e.target.value)}
              placeholder="Search by product, collection, material, or keyword..."
              className="w-full bg-transparent text-sm sm:text-base font-medium text-[#202124] placeholder-[#5F6368] focus:outline-none"
              data-analytics-event="search_input"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="p-1 text-[#5F6368] hover:text-[#202124] rounded-full"
              >
                <X className="w-4 h-4" />
              </button>
            )}
            <kbd className="hidden sm:inline-flex items-center px-2 py-0.5 text-xs font-mono text-[#5F6368] bg-white border border-[#DADCE0] rounded-md shadow-xs">
              ESC
            </kbd>
          </div>

          {/* Suggested Searches Chips */}
          <div className="mt-4 flex items-center space-x-2 overflow-x-auto no-scrollbar pb-1">
            <span className="text-xs font-bold text-[#5F6368] flex items-center space-x-1 flex-shrink-0">
              <TrendingUp className="w-3.5 h-3.5 text-[#1A73E8]" />
              <span>Suggested:</span>
            </span>
            {suggestedSearches.map((s) => (
              <button
                key={s}
                onClick={() => handleQueryChange(s)}
                className={`px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
                  cleanQuery === s.toLowerCase()
                    ? 'bg-[#1A73E8] text-white font-bold'
                    : 'bg-[#F1F3F4] text-[#3C4043] hover:bg-[#E8EAED]'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* Results Body */}
        <div className="overflow-y-auto p-6 flex-1 space-y-6">
          <div className="flex items-center justify-between">
            <p className="text-xs font-bold text-[#5F6368] uppercase tracking-wider">
              {cleanQuery ? `Results for "${searchQuery}" (${filteredResults.length})` : 'Popular Store Items'}
            </p>
            <div className="flex space-x-1 text-xs">
              {['all', 'apparel', 'drinkware', 'bags', 'stationery', 'gifts'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategoryFilter(cat)}
                  className={`px-2.5 py-0.5 rounded-md font-semibold capitalize ${
                    activeCategoryFilter === cat
                      ? 'bg-[#202124] text-white'
                      : 'text-[#5F6368] hover:text-[#202124]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {filteredResults.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-sm font-bold text-[#202124]">No products match "{searchQuery}"</p>
              <p className="text-xs text-[#5F6368] mt-1">
                Try searching for "hoodie", "mug", "dino", or "organic".
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredResults.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  listName="Search Results"
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
