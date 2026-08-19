import React, { useState, useMemo } from 'react';
import { useStore } from '../../context/StoreContext';
import { ProductCard } from '../common/ProductCard';
import { ProductCategory } from '../../types/ecommerce';
import { Filter, SlidersHorizontal, ArrowUpDown } from 'lucide-react';

export const AllProductsBrowser: React.FC = () => {
  const {
    products,
    activeCategory,
    setActiveCategory,
    selectedCollection,
    setSelectedCollection,
  } = useStore();

  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'rating'>('featured');
  const [selectedBrand, setSelectedBrand] = useState<string>('all');
  const [onlyInStock, setOnlyInStock] = useState<boolean>(false);

  const categories: { id: ProductCategory; label: string }[] = [
    { id: 'all', label: 'All Items' },
    { id: 'apparel', label: 'Apparel' },
    { id: 'drinkware', label: 'Drinkware' },
    { id: 'bags', label: 'Bags & Packs' },
    { id: 'stationery', label: 'Stationery' },
    { id: 'gifts', label: 'Gifts & Collectibles' },
  ];

  const brands = ['all', 'Google', 'Android', 'Chrome', 'Google Cloud'];

  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => {
        // Category filter
        if (activeCategory !== 'all' && p.category !== activeCategory) {
          return false;
        }
        // Collection filter if set
        if (selectedCollection && p.collection !== selectedCollection) {
          return false;
        }
        // Brand filter
        if (selectedBrand !== 'all' && p.brand !== selectedBrand) {
          return false;
        }
        // Stock filter
        if (onlyInStock && !p.inStock) {
          return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'price-asc') return a.price - b.price;
        if (sortBy === 'price-desc') return b.price - a.price;
        if (sortBy === 'rating') return b.rating - a.rating;
        // default featured: best sellers & new arrivals first
        return (b.isBestSeller ? 2 : 0) - (a.isBestSeller ? 2 : 0);
      });
  }, [products, activeCategory, selectedCollection, selectedBrand, onlyInStock, sortBy]);

  return (
    <section id="all-products-browser" className="py-16 bg-white border-b border-[#E8EAED]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 pb-6 border-b border-[#E8EAED] gap-4">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#202124] tracking-tight">
              Explore the Full Store Collection
            </h2>
            <p className="text-sm text-[#5F6368] mt-1">
              Showing {filteredProducts.length} curated Google items
              {activeCategory !== 'all' && ` in ${activeCategory}`}
              {selectedCollection && ` • ${selectedCollection}`}
            </p>
          </div>

          {/* Sort Selector */}
          <div className="flex items-center space-x-2">
            <span className="text-xs text-[#5F6368] font-medium flex items-center space-x-1">
              <ArrowUpDown className="w-3.5 h-3.5" />
              <span>Sort by:</span>
            </span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="text-xs font-semibold text-[#202124] bg-[#F8F9FA] border border-[#DADCE0] rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#1A73E8]"
            >
              <option value="featured">Featured & Best Selling</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>
        </div>

        {/* Filter Controls Row */}
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 mb-8">
          {/* Category Tabs */}
          <div className="flex items-center space-x-2 overflow-x-auto no-scrollbar w-full lg:w-auto pb-1">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => {
                  setActiveCategory(cat.id);
                  setSelectedCollection(null);
                }}
                className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
                  activeCategory === cat.id && !selectedCollection
                    ? 'bg-[#1A73E8] text-white shadow-xs'
                    : 'bg-[#F8F9FA] text-[#5F6368] hover:text-[#202124] border border-[#E8EAED]'
                }`}
                data-analytics-event="category_click"
                data-category={cat.label}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Sub-Filters: Brand & In-Stock */}
          <div className="flex items-center space-x-3 text-xs w-full lg:w-auto justify-between lg:justify-end">
            <div className="flex items-center space-x-2">
              <span className="text-[#5F6368] font-medium">Brand:</span>
              <select
                value={selectedBrand}
                onChange={(e) => setSelectedBrand(e.target.value)}
                className="bg-white border border-[#DADCE0] text-[#202124] text-xs font-semibold rounded-lg px-2.5 py-1.5 focus:outline-none focus:ring-1 focus:ring-[#1A73E8]"
              >
                {brands.map((b) => (
                  <option key={b} value={b}>
                    {b === 'all' ? 'All Brands' : b}
                  </option>
                ))}
              </select>
            </div>

            <label className="flex items-center space-x-2 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={onlyInStock}
                onChange={(e) => setOnlyInStock(e.target.checked)}
                className="w-4 h-4 rounded text-[#1A73E8] border-[#DADCE0] focus:ring-[#1A73E8]"
              />
              <span className="text-[#3C4043] font-medium">In Stock Only</span>
            </label>
          </div>
        </div>

        {/* Products Grid or Empty State */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-16 bg-[#F8F9FA] rounded-2xl border border-[#E8EAED]">
            <Filter className="w-10 h-10 text-[#BDC1C6] mx-auto mb-3" />
            <h3 className="text-base font-bold text-[#202124]">No products found</h3>
            <p className="text-xs text-[#5F6368] mt-1 mb-4">
              Try adjusting your category or brand filters to see more items.
            </p>
            <button
              onClick={() => {
                setActiveCategory('all');
                setSelectedBrand('all');
                setSelectedCollection(null);
                setOnlyInStock(false);
              }}
              className="px-4 py-2 bg-[#1A73E8] text-white rounded-full text-xs font-bold"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product, idx) => (
              <ProductCard
                key={product.id}
                product={product}
                listName="All Products Browser"
                index={idx}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
