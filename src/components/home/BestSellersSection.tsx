import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { ProductCard } from '../common/ProductCard';
import { Trophy } from 'lucide-react';
import { ProductCategory } from '../../types/ecommerce';

export const BestSellersSection: React.FC = () => {
  const { products } = useStore();
  const [filter, setFilter] = useState<'all' | 'apparel' | 'drinkware' | 'bags' | 'gifts'>('all');

  const bestSellerProducts = products.filter((p) => {
    if (!p.isBestSeller) return false;
    if (filter === 'all') return true;
    return p.category === filter;
  });

  const filterTabs = [
    { id: 'all', label: 'All Best Sellers' },
    { id: 'apparel', label: 'Apparel' },
    { id: 'drinkware', label: 'Drinkware' },
    { id: 'bags', label: 'Bags & Packs' },
    { id: 'gifts', label: 'Gifts & Pins' },
  ];

  return (
    <section id="best-sellers-section" className="py-16 bg-[#F8F9FA] border-b border-[#E8EAED]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & Tabs */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <div className="flex items-center space-x-2 text-xs font-bold text-[#FBBC04] uppercase tracking-wider mb-2">
              <Trophy className="w-4 h-4 text-[#F29900]" />
              <span className="text-[#B06000]">Community Favorites</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#202124] tracking-tight">
              Best Sellers
            </h2>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center space-x-2 overflow-x-auto no-scrollbar pb-1">
            {filterTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setFilter(tab.id as any)}
                className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
                  filter === tab.id
                    ? 'bg-[#202124] text-white shadow-sm'
                    : 'bg-white text-[#5F6368] hover:text-[#202124] border border-[#E8EAED] hover:border-[#BDC1C6]'
                }`}
                data-analytics-event="filter_click"
                data-filter-name={tab.label}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {bestSellerProducts.map((product, idx) => (
            <ProductCard
              key={product.id}
              product={product}
              listName="Best Sellers"
              index={idx}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
