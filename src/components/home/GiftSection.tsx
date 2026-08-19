import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { ProductCard } from '../common/ProductCard';
import { Gift, Sparkles } from 'lucide-react';

export const GiftSection: React.FC = () => {
  const { products } = useStore();
  const [selectedTier, setSelectedTier] = useState<'all' | 'under-25' | '25-50' | '50-plus'>('all');

  const giftProducts = products.filter((p) => {
    if (!p.isGiftPick) return false;
    if (selectedTier === 'all') return true;
    return p.giftPriceTier === selectedTier;
  });

  const priceTiers = [
    { id: 'all', label: 'All Gift Picks' },
    { id: 'under-25', label: 'Under $25 (Pins, Mugs & Dino)' },
    { id: '25-50', label: '$25 – $50 (Tumblers & Desk)' },
    { id: '50-plus', label: '$50+ (Hoodies & Tech Bags)' },
  ];

  return (
    <section id="gifts-section" className="py-16 bg-white border-b border-[#E8EAED]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <div className="flex items-center space-x-2 text-xs font-bold text-[#EA4335] uppercase tracking-wider mb-2">
              <Gift className="w-4 h-4 text-[#EA4335]" />
              <span>Thoughtful Giving</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#202124] tracking-tight">
              Gift Picks for Google Fans
            </h2>
            <p className="text-sm text-[#5F6368] mt-1">
              Curated collector items, desk upgrades, and eco-certified gifts ready for gifting.
            </p>
          </div>

          {/* Price Tier Filter Pills */}
          <div className="flex items-center space-x-2 overflow-x-auto no-scrollbar pb-1">
            {priceTiers.map((tier) => (
              <button
                key={tier.id}
                onClick={() => setSelectedTier(tier.id as any)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
                  selectedTier === tier.id
                    ? 'bg-[#EA4335] text-white shadow-xs'
                    : 'bg-[#F8F9FA] text-[#5F6368] hover:text-[#202124] border border-[#E8EAED] hover:border-[#BDC1C6]'
                }`}
                data-analytics-event="filter_click"
                data-filter-name={tier.label}
              >
                {tier.label}
              </button>
            ))}
          </div>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {giftProducts.map((product, idx) => (
            <ProductCard
              key={product.id}
              product={product}
              listName="Gift Picks"
              index={idx}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
