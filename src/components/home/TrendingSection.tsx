import React from 'react';
import { useStore } from '../../context/StoreContext';
import { ProductCard } from '../common/ProductCard';
import { Flame, ArrowRight } from 'lucide-react';

export const TrendingSection: React.FC = () => {
  const { products, setActiveCategory } = useStore();

  const trendingProducts = products.filter((p) => p.isTrending);

  return (
    <section id="trending-section" className="py-16 bg-white border-b border-[#E8EAED]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10">
          <div>
            <div className="flex items-center space-x-2 text-xs font-bold text-[#EA4335] uppercase tracking-wider mb-2">
              <Flame className="w-4 h-4 fill-[#EA4335]" />
              <span>Trending Now</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#202124] tracking-tight">
              Most Wanted This Week
            </h2>
          </div>
          <p className="text-sm text-[#5F6368] mt-2 sm:mt-0">
            Real-time trending items with high demand and quick dispatch.
          </p>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {trendingProducts.slice(0, 4).map((product, idx) => (
            <ProductCard
              key={product.id}
              product={product}
              listName="Trending Now"
              index={idx}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
