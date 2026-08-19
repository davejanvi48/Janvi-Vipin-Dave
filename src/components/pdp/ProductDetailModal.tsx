import React, { useState, useEffect } from 'react';
import { useStore } from '../../context/StoreContext';
import { ColorVariant, ProductSize } from '../../types/ecommerce';
import {
  X,
  Star,
  Plus,
  Minus,
  ShoppingBag,
  Zap,
  Heart,
  Truck,
  RotateCcw,
  ShieldCheck,
  Leaf,
  Ruler,
  Check,
  Share2,
} from 'lucide-react';
import { trackAddToCart, trackViewItem, trackHeroCtaClick } from '../../services/analytics';
import { ProductCard } from '../common/ProductCard';

export const ProductDetailModal: React.FC = () => {
  const {
    selectedProduct,
    closeProductDetail,
    addToCart,
    toggleWishlist,
    isInWishlist,
    formatPrice,
    setIsSizeGuideOpen,
    products,
    startCheckout,
    showToast,
  } = useStore();

  if (!selectedProduct) return null;

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedColor, setSelectedColor] = useState<ColorVariant>(selectedProduct.colors[0]);
  const [selectedSize, setSelectedSize] = useState<ProductSize>(
    selectedProduct.sizes[0] || 'One Size'
  );
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'details' | 'specs' | 'shipping'>('details');
  const [isCopied, setIsCopied] = useState(false);

  // Sync color change to active image
  const handleColorChange = (color: ColorVariant) => {
    setSelectedColor(color);
    const imgIndex = selectedProduct.images.findIndex((img) => img === color.image);
    if (imgIndex !== -1) {
      setActiveImageIndex(imgIndex);
    }
  };

  const isFavorite = isInWishlist(selectedProduct.id);

  const handleAddToCart = () => {
    addToCart(selectedProduct, selectedColor, selectedSize, quantity);
  };

  const handleBuyNow = () => {
    addToCart(selectedProduct, selectedColor, selectedSize, quantity);
    closeProductDetail();
    startCheckout();
  };

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setIsCopied(true);
      showToast('Product link copied to clipboard!', 'info');
      setTimeout(() => setIsCopied(false), 2000);
    }
  };

  // Related products
  const relatedProducts = products
    .filter(
      (p) =>
        p.id !== selectedProduct.id &&
        (p.category === selectedProduct.category || p.brand === selectedProduct.brand)
    )
    .slice(0, 3);

  return (
    <div
      id="gms-pdp-modal"
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/60 backdrop-blur-sm p-2 sm:p-4 lg:p-6"
    >
      <div
        className="relative bg-white rounded-3xl shadow-2xl border border-[#E8EAED] max-w-5xl w-full max-h-[92vh] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200"
        data-analytics-event="pdp_modal"
        data-product-id={selectedProduct.id}
      >
        {/* Top Header Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#E8EAED] bg-white sticky top-0 z-20">
          <div className="flex items-center space-x-2 text-xs text-[#5F6368]">
            <span className="font-semibold text-[#1A73E8] uppercase tracking-wider">
              {selectedProduct.brand}
            </span>
            <span>/</span>
            <span className="capitalize">{selectedProduct.category}</span>
            <span>/</span>
            <span className="truncate max-w-[160px] sm:max-w-xs">{selectedProduct.name}</span>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={handleShare}
              className="p-2 text-[#5F6368] hover:text-[#202124] hover:bg-[#F1F3F4] rounded-full transition-colors"
              title="Share product link"
            >
              <Share2 className="w-4 h-4" />
            </button>
            <button
              onClick={closeProductDetail}
              className="p-2 text-[#5F6368] hover:text-[#202124] hover:bg-[#F1F3F4] rounded-full transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Scrollable Body */}
        <div className="overflow-y-auto p-6 lg:p-8 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
            {/* Left Column: Gallery */}
            <div className="lg:col-span-7 space-y-4">
              {/* Main Image View */}
              <div className="relative aspect-square w-full rounded-2xl overflow-hidden bg-[#F8F9FA] border border-[#E8EAED]">
                <img
                  src={selectedProduct.images[activeImageIndex] || selectedColor.image}
                  alt={selectedProduct.name}
                  className="w-full h-full object-cover object-center"
                  referrerPolicy="no-referrer"
                />
                {selectedProduct.badge && (
                  <span className="absolute top-4 left-4 text-xs font-bold px-2.5 py-1 rounded-md bg-[#202124] text-white shadow-sm">
                    {selectedProduct.badge}
                  </span>
                )}
              </div>

              {/* Thumbnail Gallery */}
              {selectedProduct.images.length > 1 && (
                <div className="flex items-center space-x-3 overflow-x-auto no-scrollbar pb-1">
                  {selectedProduct.images.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveImageIndex(idx)}
                      className={`w-16 h-16 rounded-xl overflow-hidden border-2 flex-shrink-0 transition-all ${
                        activeImageIndex === idx
                          ? 'border-[#1A73E8] shadow-md scale-105'
                          : 'border-[#E8EAED] opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={img}
                        alt={`Thumbnail ${idx + 1}`}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Right Column: Product Meta & Purchase Options */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
              <div>
                {/* Title & Reviews */}
                <h1 className="text-2xl sm:text-3xl font-extrabold text-[#202124] tracking-tight leading-tight">
                  {selectedProduct.name}
                </h1>

                <div className="flex items-center space-x-3 mt-3">
                  <div className="flex items-center text-[#FBBC04]">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < Math.floor(selectedProduct.rating)
                            ? 'fill-[#FBBC04]'
                            : 'text-[#DADCE0]'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-sm font-bold text-[#202124]">
                    {selectedProduct.rating}
                  </span>
                  <span className="text-xs text-[#5F6368]">
                    ({selectedProduct.reviewCount} customer reviews)
                  </span>
                </div>

                {/* Price Display */}
                <div className="mt-4 flex items-baseline space-x-3">
                  <span className="text-3xl font-black text-[#202124]">
                    {formatPrice(selectedProduct.price)}
                  </span>
                  {selectedProduct.originalPrice && (
                    <span className="text-base text-[#5F6368] line-through font-medium">
                      {formatPrice(selectedProduct.originalPrice)}
                    </span>
                  )}
                  {selectedProduct.originalPrice && (
                    <span className="text-xs font-bold text-[#137333] bg-[#E6F4EA] px-2 py-0.5 rounded">
                      Save {Math.round(((selectedProduct.originalPrice - selectedProduct.price) / selectedProduct.originalPrice) * 100)}%
                    </span>
                  )}
                </div>

                {/* Stock status */}
                <div className="mt-2 flex items-center space-x-2 text-xs">
                  <span className="w-2 h-2 rounded-full bg-[#34A853] animate-pulse" />
                  <span className="text-[#137333] font-semibold">
                    In Stock • Ready to ship within 24 hours
                  </span>
                </div>

                {/* Short Description */}
                <p className="mt-4 text-xs sm:text-sm text-[#5F6368] leading-relaxed">
                  {selectedProduct.description}
                </p>

                {/* Color Selector */}
                {selectedProduct.colors.length > 0 && (
                  <div className="mt-6">
                    <div className="flex items-center justify-between text-xs font-semibold text-[#202124] mb-2">
                      <span>Color: <strong className="text-[#1A73E8]">{selectedColor.name}</strong></span>
                    </div>
                    <div className="flex items-center space-x-2">
                      {selectedProduct.colors.map((color) => {
                        const isSelected = selectedColor.name === color.name;
                        return (
                          <button
                            key={color.name}
                            onClick={() => handleColorChange(color)}
                            className={`w-7 h-7 rounded-full border transition-all ${
                              isSelected
                                ? 'ring-2 ring-[#1A73E8] ring-offset-2 scale-110'
                                : 'border-[#DADCE0] hover:scale-105'
                            }`}
                            style={{ backgroundColor: color.hex }}
                            title={color.name}
                            aria-label={`Select color ${color.name}`}
                          />
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Size Selector */}
                {selectedProduct.sizes.length > 1 && (
                  <div className="mt-6">
                    <div className="flex items-center justify-between text-xs font-semibold text-[#202124] mb-2">
                      <span>Size: <strong className="text-[#1A73E8]">{selectedSize}</strong></span>
                      <button
                        onClick={() => setIsSizeGuideOpen(true)}
                        className="text-[#1A73E8] hover:underline flex items-center space-x-1"
                      >
                        <Ruler className="w-3.5 h-3.5" />
                        <span>Size Guide</span>
                      </button>
                    </div>
                    <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
                      {selectedProduct.sizes.map((size) => (
                        <button
                          key={size}
                          onClick={() => setSelectedSize(size)}
                          className={`py-2 rounded-xl text-xs font-bold border transition-all ${
                            selectedSize === size
                              ? 'bg-[#1A73E8] text-white border-[#1A73E8] shadow-sm'
                              : 'bg-white text-[#202124] border-[#DADCE0] hover:border-[#BDC1C6]'
                          }`}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Quantity Selector */}
                <div className="mt-6 flex items-center space-x-4">
                  <span className="text-xs font-semibold text-[#202124]">Quantity:</span>
                  <div className="flex items-center border border-[#DADCE0] rounded-full p-1 bg-[#F8F9FA]">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="p-1 rounded-full text-[#5F6368] hover:text-[#202124] hover:bg-white transition-colors"
                      disabled={quantity <= 1}
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="w-8 text-center text-xs font-bold text-[#202124]">
                      {quantity}
                    </span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="p-1 rounded-full text-[#5F6368] hover:text-[#202124] hover:bg-white transition-colors"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Action Buttons: Add to Cart & Buy Now */}
              <div className="space-y-3 pt-4 border-t border-[#E8EAED]">
                <div className="flex items-center space-x-3">
                  <button
                    id="pdp-add-to-cart-btn"
                    onClick={handleAddToCart}
                    className="flex-1 bg-[#1A73E8] hover:bg-[#1557B0] text-white py-3.5 px-6 rounded-full font-bold text-sm transition-all shadow-md active:scale-95 flex items-center justify-center space-x-2"
                    data-analytics-event="add_to_cart"
                    data-product-id={selectedProduct.id}
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>Add to Cart • {formatPrice(selectedProduct.price * quantity)}</span>
                  </button>

                  <button
                    onClick={() => toggleWishlist(selectedProduct)}
                    className={`p-3.5 rounded-full border border-[#DADCE0] transition-colors ${
                      isFavorite
                        ? 'bg-[#FCE8E6] border-[#EA4335] text-[#EA4335]'
                        : 'bg-white hover:bg-[#F8F9FA] text-[#5F6368]'
                    }`}
                    aria-label="Wishlist toggle"
                    data-analytics-event="wishlist_toggle"
                  >
                    <Heart className={`w-5 h-5 ${isFavorite ? 'fill-[#EA4335]' : ''}`} />
                  </button>
                </div>

                <button
                  id="pdp-buy-now-btn"
                  onClick={handleBuyNow}
                  className="w-full bg-[#202124] hover:bg-black text-white py-3.5 px-6 rounded-full font-bold text-sm transition-all shadow-sm active:scale-95 flex items-center justify-center space-x-2"
                  data-analytics-event="begin_checkout"
                >
                  <Zap className="w-4 h-4 text-[#FBBC04]" />
                  <span>Buy Now with Express Checkout</span>
                </button>
              </div>

              {/* Shipping & Returns Trust Checklist */}
              <div className="bg-[#F8F9FA] rounded-2xl p-4 border border-[#E8EAED] space-y-2 text-xs text-[#5F6368]">
                <div className="flex items-center space-x-2 text-[#202124]">
                  <Truck className="w-4 h-4 text-[#1A73E8] flex-shrink-0" />
                  <span>Free US shipping over $50 • Carbon Neutral</span>
                </div>
                <div className="flex items-center space-x-2 text-[#202124]">
                  <RotateCcw className="w-4 h-4 text-[#34A853] flex-shrink-0" />
                  <span>30-Day Hassle-Free Returns with Prepaid Label</span>
                </div>
                <div className="flex items-center space-x-2 text-[#202124]">
                  <ShieldCheck className="w-4 h-4 text-[#EA4335] flex-shrink-0" />
                  <span>100% Official Google Authenticity Guarantee</span>
                </div>
              </div>
            </div>
          </div>

          {/* Details & Specs Tabs */}
          <div className="pt-6 border-t border-[#E8EAED]">
            <div className="flex space-x-6 border-b border-[#E8EAED] pb-3 text-sm font-bold">
              {(['details', 'specs', 'shipping'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`capitalize transition-colors relative ${
                    activeTab === tab
                      ? 'text-[#1A73E8]'
                      : 'text-[#5F6368] hover:text-[#202124]'
                  }`}
                >
                  {tab === 'details' && 'Product Details'}
                  {tab === 'specs' && 'Materials & Specs'}
                  {tab === 'shipping' && 'Shipping & Returns'}
                  {activeTab === tab && (
                    <span className="absolute -bottom-3 left-0 right-0 h-0.5 bg-[#1A73E8]" />
                  )}
                </button>
              ))}
            </div>

            <div className="pt-4 text-xs sm:text-sm text-[#3C4043]">
              {activeTab === 'details' && (
                <ul className="space-y-2">
                  {selectedProduct.details.map((item, idx) => (
                    <li key={idx} className="flex items-start space-x-2">
                      <Check className="w-4 h-4 text-[#34A853] flex-shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}

              {activeTab === 'specs' && (
                <div className="space-y-3">
                  <p>
                    <strong className="text-[#202124]">Primary Materials:</strong>{' '}
                    {selectedProduct.materials || '100% Organic Eco-Certified Materials'}
                  </p>
                  {selectedProduct.sustainabilityTag && (
                    <p>
                      <strong className="text-[#202124]">Sustainability:</strong>{' '}
                      {selectedProduct.sustainabilityTag}
                    </p>
                  )}
                  <p>
                    <strong className="text-[#202124]">Origin:</strong> Designed in Mountain
                    View, California. Ethical fair-wage manufacturing.
                  </p>
                </div>
              )}

              {activeTab === 'shipping' && (
                <div className="space-y-2 text-xs text-[#5F6368]">
                  <p>
                    • Standard Carbon-Neutral Shipping: 3-5 business days ($5.00, Free over $50).
                  </p>
                  <p>• Google Express Priority: 2 business days ($12.00).</p>
                  <p>• Overnight Air: Next-day delivery on orders placed before 2 PM PST ($24.00).</p>
                  <p>• 30-day return policy for unused items in original packaging.</p>
                </div>
              )}
            </div>
          </div>

          {/* Related Items Section: "Complete your collection" */}
          {relatedProducts.length > 0 && (
            <div className="pt-8 border-t border-[#E8EAED]">
              <h3 className="text-lg font-bold text-[#202124] mb-4">Complete Your Collection</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {relatedProducts.map((p) => (
                  <ProductCard
                    key={p.id}
                    product={p}
                    listName="PDP Related Products"
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
