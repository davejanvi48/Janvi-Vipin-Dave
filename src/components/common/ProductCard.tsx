import React, { useState } from 'react';
import { Product, ColorVariant, ProductSize } from '../../types/ecommerce';
import { useStore } from '../../context/StoreContext';
import { Heart, Star, Plus, Check, ShoppingBag, Eye, Zap } from 'lucide-react';
import { trackSelectItem } from '../../services/analytics';

interface ProductCardProps {
  product: Product;
  listName?: string;
  index?: number;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  listName = 'Product Grid',
  index = 0,
}) => {
  const {
    openProductDetail,
    quickAddToCart,
    toggleWishlist,
    isInWishlist,
    formatPrice,
  } = useStore();

  const [selectedColor, setSelectedColor] = useState<ColorVariant>(product.colors[0]);
  const [selectedSize, setSelectedSize] = useState<ProductSize>(product.sizes[0] || 'One Size');
  const [isQuickSizeOpen, setIsQuickSizeOpen] = useState(false);
  const [isAddedRecently, setIsAddedRecently] = useState(false);

  const isFavorite = isInWishlist(product.id);

  const handleCardClick = () => {
    trackSelectItem(product, listName, index);
    openProductDetail(product);
  };

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    // If product has multiple sizes (like apparel), open quick size drawer/popover
    if (product.sizes.length > 1 && !isQuickSizeOpen) {
      setIsQuickSizeOpen(true);
      return;
    }

    quickAddToCart(product, selectedColor, selectedSize);
    setIsQuickSizeOpen(false);
    setIsAddedRecently(true);
    setTimeout(() => setIsAddedRecently(false), 2000);
  };

  const handleSelectSizeAndAdd = (e: React.MouseEvent, size: ProductSize) => {
    e.stopPropagation();
    setSelectedSize(size);
    quickAddToCart(product, selectedColor, size);
    setIsQuickSizeOpen(false);
    setIsAddedRecently(true);
    setTimeout(() => setIsAddedRecently(false), 2000);
  };

  const badgeColorMap: Record<string, string> = {
    'Best Seller': 'bg-[#EA4335] text-white',
    'New Arrival': 'bg-[#1A73E8] text-white',
    'Limited Edition': 'bg-[#202124] text-[#FBBC04] border border-[#FBBC04]/40',
    'Eco-Friendly': 'bg-[#137333] text-white',
    'Staff Pick': 'bg-[#F29900] text-white',
    'Sale': 'bg-[#D93025] text-white',
  };

  return (
    <div
      id={`product-card-${product.id}`}
      className="group relative bg-white rounded-2xl border border-[#E8EAED] hover:border-[#DADCE0] hover:shadow-xl transition-all duration-300 flex flex-col justify-between overflow-hidden"
      data-analytics-event="product_card"
      data-product-id={product.id}
      data-product-name={product.name}
    >
      {/* Top Image Container */}
      <div className="relative aspect-square w-full bg-[#F8F9FA] overflow-hidden cursor-pointer" onClick={handleCardClick}>
        {/* Product Image */}
        <img
          src={selectedColor.image || product.images[0]}
          alt={product.name}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
          referrerPolicy="no-referrer"
        />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col space-y-1 z-10">
          {product.badge && (
            <span
              className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md shadow-sm ${
                badgeColorMap[product.badge] || 'bg-[#202124] text-white'
              }`}
            >
              {product.badge}
            </span>
          )}
          {product.originalPrice && product.originalPrice > product.price && (
            <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-[#E6F4EA] text-[#137333] border border-[#CEEAD6]">
              Save {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(product);
          }}
          className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-md transition-all shadow-sm z-10 ${
            isFavorite
              ? 'bg-white text-[#EA4335]'
              : 'bg-white/80 hover:bg-white text-[#5F6368] hover:text-[#202124]'
          }`}
          aria-label={isFavorite ? 'Remove from wishlist' : 'Add to wishlist'}
          data-analytics-event="wishlist_toggle"
          data-product-id={product.id}
        >
          <Heart className={`w-4 h-4 ${isFavorite ? 'fill-[#EA4335]' : ''}`} />
        </button>

        {/* Quick View Hover Hint */}
        <div className="absolute inset-x-0 bottom-0 py-2 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-xs font-medium space-x-1.5 pointer-events-none">
          <Eye className="w-3.5 h-3.5" />
          <span>Quick View Details</span>
        </div>
      </div>

      {/* Product Content Details */}
      <div className="p-4 flex flex-col flex-grow justify-between">
        <div>
          {/* Brand & Subcategory */}
          <div className="flex items-center justify-between text-xs text-[#5F6368] mb-1">
            <span className="font-semibold text-[#1A73E8] uppercase tracking-wider text-[11px]">
              {product.brand}
            </span>
            <span className="text-[11px] truncate max-w-[120px]">{product.subcategory}</span>
          </div>

          {/* Product Title */}
          <h3
            onClick={handleCardClick}
            className="text-sm font-bold text-[#202124] hover:text-[#1A73E8] transition-colors line-clamp-2 min-h-[40px] cursor-pointer mb-2 leading-snug"
            title={product.name}
            data-analytics-event="product_click"
            data-product-id={product.id}
          >
            {product.name}
          </h3>

          {/* Rating */}
          <div className="flex items-center space-x-1 mb-3">
            <div className="flex items-center text-[#FBBC04]">
              <Star className="w-3.5 h-3.5 fill-[#FBBC04]" />
            </div>
            <span className="text-xs font-bold text-[#202124]">{product.rating}</span>
            <span className="text-xs text-[#5F6368]">({product.reviewCount})</span>
          </div>
        </div>

        <div>
          {/* Color Swatches */}
          {product.colors.length > 1 && (
            <div className="flex items-center space-x-1.5 mb-3">
              {product.colors.map((color) => {
                const isSelected = selectedColor.name === color.name;
                return (
                  <button
                    key={color.name}
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedColor(color);
                    }}
                    className={`w-4 h-4 rounded-full border transition-all ${
                      isSelected
                        ? 'ring-2 ring-[#1A73E8] ring-offset-1 scale-110'
                        : 'border-[#DADCE0] hover:scale-105'
                    }`}
                    style={{ backgroundColor: color.hex }}
                    title={color.name}
                    aria-label={`Select color ${color.name}`}
                  />
                );
              })}
              <span className="text-[10px] text-[#5F6368] ml-1">
                {product.colors.length} {product.colors.length === 1 ? 'color' : 'colors'}
              </span>
            </div>
          )}

          {/* Price & Quick Add Button Container */}
          <div className="pt-2 border-t border-[#F1F3F4] flex items-center justify-between">
            {/* Price */}
            <div>
              <div className="flex items-baseline space-x-1.5">
                <span className="text-base font-extrabold text-[#202124]">
                  {formatPrice(product.price)}
                </span>
                {product.originalPrice && (
                  <span className="text-xs text-[#5F6368] line-through">
                    {formatPrice(product.originalPrice)}
                  </span>
                )}
              </div>
              {product.sustainabilityTag && (
                <span className="text-[10px] text-[#137333] font-medium block truncate max-w-[130px]">
                  🌱 {product.sustainabilityTag}
                </span>
              )}
            </div>

            {/* Quick Add Button */}
            <div className="relative">
              <button
                id={`quick-add-btn-${product.id}`}
                onClick={handleQuickAdd}
                className={`flex items-center space-x-1 px-3 py-1.5 rounded-full text-xs font-semibold transition-all shadow-sm active:scale-95 ${
                  isAddedRecently
                    ? 'bg-[#137333] text-white'
                    : 'bg-[#F1F3F4] hover:bg-[#1A73E8] text-[#202124] hover:text-white border border-[#DADCE0] hover:border-[#1A73E8]'
                }`}
                aria-label={`Quick add ${product.name} to cart`}
                data-analytics-event="quick_add"
                data-product-id={product.id}
                data-product-name={product.name}
                data-price={product.price}
              >
                {isAddedRecently ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>Added</span>
                  </>
                ) : (
                  <>
                    <Plus className="w-3.5 h-3.5" />
                    <span>Quick Add</span>
                  </>
                )}
              </button>

              {/* Quick Size Selector Dropdown / Popover */}
              {isQuickSizeOpen && (
                <>
                  <div
                    className="fixed inset-0 z-20"
                    onClick={(e) => {
                      e.stopPropagation();
                      setIsQuickSizeOpen(false);
                    }}
                  />
                  <div className="absolute right-0 bottom-full mb-2 bg-white rounded-xl shadow-2xl border border-[#DADCE0] p-2.5 z-30 w-48 animate-in fade-in zoom-in-95 duration-150">
                    <p className="text-[11px] font-bold text-[#5F6368] mb-1.5 uppercase tracking-wider">
                      Select Size:
                    </p>
                    <div className="grid grid-cols-3 gap-1">
                      {product.sizes.map((size) => (
                        <button
                          key={size}
                          onClick={(e) => handleSelectSizeAndAdd(e, size)}
                          className="py-1 px-1.5 text-xs font-semibold rounded-md border border-[#E8EAED] hover:border-[#1A73E8] hover:bg-[#E8F0FE] hover:text-[#1A73E8] text-[#202124] transition-colors"
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
