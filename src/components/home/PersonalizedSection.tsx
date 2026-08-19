import React from 'react';
import { useStore } from '../../context/StoreContext';
import { ProductCard } from '../common/ProductCard';
import { UserCheck, Sparkles, Compass, History, Info } from 'lucide-react';
import { Product } from '../../types/ecommerce';

export const PersonalizedSection: React.FC = () => {
  const {
    personalizationState,
    setPersonalizationState,
    recentlyViewedProducts,
    products,
  } = useStore();

  // Determine section content and title based on visitor state
  let sectionTitle = "Explore what's trending";
  let sectionSubtitle = "Popular favorites handpicked for first-time visitors.";
  let badgeIcon = <Compass className="w-4 h-4 text-[#1A73E8]" />;
  let badgeText = "New Visitor Discovery";
  let displayProducts: Product[] = [];

  if (personalizationState === 'returning') {
    sectionTitle = 'Welcome back — continue shopping';
    sectionSubtitle = 'Picked based on your recent activity and saved items in this session.';
    badgeIcon = <UserCheck className="w-4 h-4 text-[#137333]" />;
    badgeText = 'Returning Shopper Stream';
    
    // Combine recently viewed with complementary best sellers
    const recent = recentlyViewedProducts.slice(0, 2);
    const others = products.filter((p) => !recent.some((r) => r.id === p.id)).slice(0, 4 - recent.length);
    displayProducts = [...recent, ...others];
  } else if (personalizationState === 'viewing') {
    sectionTitle = 'You may also like';
    sectionSubtitle = 'Curated recommendations paired to the items you recently inspected.';
    badgeIcon = <Sparkles className="w-4 h-4 text-[#FBBC04]" />;
    badgeText = 'Browsing-Based Recommendations';

    // Show items in similar category or related collections
    const lastViewed = recentlyViewedProducts[0];
    if (lastViewed) {
      const related = products.filter(
        (p) => p.id !== lastViewed.id && (p.category === lastViewed.category || p.brand === lastViewed.brand)
      );
      displayProducts = related.length >= 4 ? related.slice(0, 4) : products.slice(0, 4);
    } else {
      displayProducts = products.slice(0, 4);
    }
  } else {
    // 'new'
    displayProducts = products.filter((p) => p.isTrending || p.isBestSeller).slice(0, 4);
  }

  return (
    <section id="personalized-recommendations-section" className="py-16 bg-[#F8F9FA] border-b border-[#E8EAED]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header with Personalization Mode indicator */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <div className="flex items-center space-x-2 text-xs font-bold uppercase tracking-wider mb-2">
              <span className="p-1 rounded bg-white shadow-xs border border-[#E8EAED]">{badgeIcon}</span>
              <span className="text-[#3C4043]">{badgeText}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#202124] tracking-tight">
              {sectionTitle}
            </h2>
            <p className="text-sm text-[#5F6368] mt-1">{sectionSubtitle}</p>
          </div>

          {/* Interactive State Switcher Controls for demo & UX inspection */}
          <div className="flex items-center space-x-1.5 bg-white p-1.5 rounded-xl border border-[#DADCE0] shadow-xs">
            <span className="text-[11px] font-semibold text-[#5F6368] px-2">UX State:</span>
            {(['new', 'returning', 'viewing'] as const).map((stateKey) => (
              <button
                key={stateKey}
                onClick={() => setPersonalizationState(stateKey)}
                className={`px-2.5 py-1 text-xs font-bold rounded-lg transition-all capitalize ${
                  personalizationState === stateKey
                    ? 'bg-[#1A73E8] text-white shadow-xs'
                    : 'text-[#5F6368] hover:text-[#202124] hover:bg-[#F1F3F4]'
                }`}
                data-analytics-event="personalization_state_switch"
                data-state={stateKey}
              >
                {stateKey}
              </button>
            ))}
          </div>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {displayProducts.map((product, idx) => (
            <ProductCard
              key={`${personalizationState}-${product.id}`}
              product={product}
              listName={`Personalized: ${sectionTitle}`}
              index={idx}
            />
          ))}
        </div>

        {/* Transparent Session Privacy Notice */}
        <div className="mt-8 pt-4 border-t border-[#E8EAED] flex items-center justify-between text-xs text-[#5F6368]">
          <div className="flex items-center space-x-1.5">
            <Info className="w-3.5 h-3.5 text-[#1A73E8]" />
            <span>
              Recommendations are dynamically calculated locally on your device during this session.
            </span>
          </div>
          {recentlyViewedProducts.length > 0 && (
            <span className="hidden sm:inline text-[#5F6368]">
              {recentlyViewedProducts.length} items viewed this session
            </span>
          )}
        </div>
      </div>
    </section>
  );
};
