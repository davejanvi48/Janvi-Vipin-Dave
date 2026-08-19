import React from 'react';
import { useStore } from '../../context/StoreContext';
import { ProductCard } from '../common/ProductCard';
import { Sparkles, ArrowRight } from 'lucide-react';

export const NewArrivalsSection: React.FC = () => {
  const { products, setActiveCategory } = useStore();

  const newArrivals = products.filter((p) => p.isNewArrival);

  return (
    <section id="new-arrivals-section" className="py-16 bg-white border-b border-[#E8EAED]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10">
          <div>
            <div className="flex items-center space-x-2 text-xs font-bold text-[#1A73E8] uppercase tracking-wider mb-2">
              <Sparkles className="w-4 h-4 text-[#1A73E8]" />
              <span>Just Dropped</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#202124] tracking-tight">
              New Arrivals
            </h2>
          </div>
          <p className="text-sm text-[#5F6368] mt-2 sm:mt-0">
            Freshly added tech accessories, stationery sets, and weather-proof outerwear.
          </p>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {newArrivals.map((product, idx) => (
            <ProductCard
              key={product.id}
              product={product}
              listName="New Arrivals"
              index={idx}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
