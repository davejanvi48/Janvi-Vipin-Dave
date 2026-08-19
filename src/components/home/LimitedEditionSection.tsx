import React from 'react';
import { useStore } from '../../context/StoreContext';
import { ProductCard } from '../common/ProductCard';
import { Layers, Timer, Zap } from 'lucide-react';

export const LimitedEditionSection: React.FC = () => {
  const { products } = useStore();

  const limitedProducts = products.filter(
    (p) => p.collection === 'Chrome Dino 404' || p.collection === 'Google Cloud Next'
  );

  return (
    <section id="limited-edition-section" className="py-16 bg-[#F8F9FA] border-b border-[#E8EAED]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Banner callout */}
        <div className="bg-gradient-to-r from-[#202124] to-[#3C4043] rounded-3xl p-8 text-white shadow-xl mb-12 relative overflow-hidden">
          <div className="absolute right-0 top-0 bottom-0 w-1/3 opacity-10 flex items-center justify-center font-mono text-9xl font-black pointer-events-none select-none">
            404
          </div>

          <div className="relative z-10 max-w-2xl">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#FBBC04]/20 border border-[#FBBC04]/40 text-xs font-bold text-[#FBBC04] mb-4">
              <Zap className="w-3.5 h-3.5" />
              <span>Limited Capsule Series</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-2">
              Chrome Dino 404 & Cloud Next Edition
            </h2>
            <p className="text-sm text-[#BDC1C6] leading-relaxed mb-4">
              Collector pieces celebrating developer heritage and offline icons. Made in single limited production batches with verified authentication tags.
            </p>

            <div className="flex items-center space-x-4 text-xs text-[#E8EAED]">
              <span className="flex items-center space-x-1.5 font-semibold text-[#FBBC04]">
                <Timer className="w-4 h-4" />
                <span>Single Production Batch</span>
              </span>
              <span>•</span>
              <span>Numbered Collectibles</span>
            </div>
          </div>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {limitedProducts.map((product, idx) => (
            <ProductCard
              key={product.id}
              product={product}
              listName="Limited Edition Collections"
              index={idx}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
