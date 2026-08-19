import React from 'react';
import { useStore } from '../../context/StoreContext';
import { CATEGORIES_DATA } from '../../data/products';
import { ProductCategory } from '../../types/ecommerce';
import { ArrowUpRight } from 'lucide-react';
import { trackCategoryClick } from '../../services/analytics';

export const CategoryGrid: React.FC = () => {
  const { setActiveCategory } = useStore();

  const handleCategorySelect = (categoryId: string, categoryName: string) => {
    setActiveCategory(categoryId as ProductCategory);
    trackCategoryClick(categoryName);

    const el = document.getElementById('all-products-browser');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="category-grid-section" className="py-16 bg-[#F8F9FA] border-b border-[#E8EAED]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10">
          <div>
            <div className="flex items-center space-x-2 text-xs font-bold text-[#1A73E8] uppercase tracking-wider mb-2">
              <span className="w-2 h-2 rounded-full bg-[#1A73E8]" />
              <span>Departments</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#202124] tracking-tight">
              Shop by Category
            </h2>
          </div>
          <p className="text-sm text-[#5F6368] max-w-md mt-2 md:mt-0">
            Curated essentials designed with precision, sustainable materials, and Google signature minimalism.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6">
          {CATEGORIES_DATA.map((cat) => (
            <button
              key={cat.id}
              onClick={() => handleCategorySelect(cat.id, cat.name)}
              className="group text-left bg-white rounded-2xl border border-[#E8EAED] hover:border-[#DADCE0] p-4 flex flex-col justify-between hover:shadow-xl transition-all duration-300 relative overflow-hidden"
              data-analytics-event="category_click"
              data-category={cat.name}
            >
              {/* Top Accent Color Bar */}
              <div
                className="absolute top-0 left-0 right-0 h-1 transition-all group-hover:h-1.5"
                style={{ backgroundColor: cat.accentColor }}
              />

              {/* Category Image Thumbnail */}
              <div className="w-full aspect-square rounded-xl overflow-hidden bg-[#F8F9FA] mb-4 relative">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors" />
                <div className="absolute top-2 right-2 w-7 h-7 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center text-[#202124] shadow-sm opacity-0 group-hover:opacity-100 transition-opacity">
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </div>

              {/* Info */}
              <div>
                <h3 className="font-bold text-sm text-[#202124] group-hover:text-[#1A73E8] transition-colors leading-tight">
                  {cat.name}
                </h3>
                <p className="text-xs text-[#5F6368] mt-1 line-clamp-1">{cat.description}</p>
                <span className="inline-block mt-2 text-[11px] font-semibold text-[#1A73E8] bg-[#E8F0FE] px-2 py-0.5 rounded-full">
                  {cat.itemCount} Items
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
