import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import {
  X,
  Plus,
  Minus,
  Trash2,
  ArrowRight,
  ShoppingBag,
  Sparkles,
  Tag,
  ShieldCheck,
  Truck,
  Check,
} from 'lucide-react';
import { trackBeginCheckout, trackQuickAdd } from '../../services/analytics';

export const CartDrawer: React.FC = () => {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    updateCartQuantity,
    removeFromCart,
    cartSubtotal,
    cartCount,
    freeShippingThreshold,
    freeShippingRemaining,
    isFreeShipping,
    appliedPromo,
    applyPromoCode,
    removePromoCode,
    discountAmount,
    formatPrice,
    startCheckout,
    products,
    quickAddToCart,
    showToast,
  } = useStore();

  const [promoInput, setPromoInput] = useState('');
  const [promoError, setPromoError] = useState('');

  if (!isCartOpen) return null;

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!promoInput.trim()) return;
    const res = applyPromoCode(promoInput);
    if (!res.success) {
      setPromoError(res.message);
      showToast(res.message, 'warning');
    } else {
      setPromoError('');
      setPromoInput('');
      showToast(res.message, 'success');
    }
  };

  // Recommended quick add-on products for "Complete your collection"
  const addOns = products
    .filter(
      (p) =>
        (p.category === 'stationery' || p.category === 'gifts' || p.category === 'drinkware') &&
        !cart.some((c) => c.product.id === p.id)
    )
    .slice(0, 3);

  const estimatedShippingCost = isFreeShipping || cartSubtotal === 0 ? 0 : 5.0;
  const finalTotal = Math.max(0, cartSubtotal - discountAmount + estimatedShippingCost);
  const freeShippingPercent = Math.min(100, Math.round((cartSubtotal / freeShippingThreshold) * 100));

  return (
    <div
      id="gms-cart-drawer"
      className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-sm transition-opacity"
    >
      <div className="absolute inset-0" onClick={() => setIsCartOpen(false)} />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col justify-between border-l border-[#E8EAED] animate-in slide-in-from-right duration-250">
          {/* Cart Header */}
          <div className="p-4 sm:p-6 border-b border-[#E8EAED] flex items-center justify-between bg-white sticky top-0 z-10">
            <div className="flex items-center space-x-2">
              <ShoppingBag className="w-5 h-5 text-[#1A73E8]" />
              <h2 className="text-lg font-bold text-[#202124]">
                Your Shopping Cart ({cartCount})
              </h2>
            </div>
            <button
              onClick={() => setIsCartOpen(false)}
              className="p-2 text-[#5F6368] hover:text-[#202124] hover:bg-[#F1F3F4] rounded-full transition-colors"
              aria-label="Close cart"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Shipping Progress Indicator */}
          <div className="bg-[#F8F9FA] px-6 py-3 border-b border-[#E8EAED]">
            <div className="flex items-center justify-between text-xs font-semibold mb-1.5">
              <span className="flex items-center space-x-1.5 text-[#202124]">
                <Truck className="w-4 h-4 text-[#1A73E8]" />
                <span>
                  {isFreeShipping ? (
                    <strong className="text-[#137333]">Unlocked FREE US Shipping!</strong>
                  ) : (
                    <span>Add {formatPrice(freeShippingRemaining)} for Free US Shipping</span>
                  )}
                </span>
              </span>
              <span className="text-[#5F6368]">{freeShippingPercent}%</span>
            </div>
            <div className="w-full bg-[#E8EAED] h-2 rounded-full overflow-hidden">
              <div
                className={`h-full transition-all duration-500 rounded-full ${
                  isFreeShipping ? 'bg-[#34A853]' : 'bg-[#1A73E8]'
                }`}
                style={{ width: `${freeShippingPercent}%` }}
              />
            </div>
          </div>

          {/* Scrollable Cart Item List & Add-ons */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
            {cart.length === 0 ? (
              <div className="text-center py-16 space-y-4">
                <div className="w-16 h-16 rounded-full bg-[#F1F3F4] flex items-center justify-center mx-auto text-[#5F6368]">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <h3 className="text-base font-bold text-[#202124]">Your cart is empty</h3>
                <p className="text-xs text-[#5F6368] max-w-xs mx-auto">
                  Explore our sustainable apparel, drinkware, and collector tech to fill your bag.
                </p>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="px-6 py-2.5 bg-[#1A73E8] text-white text-xs font-bold rounded-full hover:bg-[#1557B0] transition-colors"
                >
                  Continue Shopping
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {cart.map((item) => (
                  <div
                    key={item.id}
                    className="flex space-x-4 p-3 rounded-2xl bg-[#F8F9FA] border border-[#E8EAED] relative"
                  >
                    {/* Item Thumbnail */}
                    <div className="w-20 h-20 rounded-xl overflow-hidden bg-white border border-[#E8EAED] flex-shrink-0">
                      <img
                        src={item.selectedColor.image || item.product.images[0]}
                        alt={item.product.name}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>

                    {/* Item Info */}
                    <div className="flex-1 flex flex-col justify-between min-w-0">
                      <div>
                        <div className="flex justify-between items-start">
                          <h4 className="text-xs font-bold text-[#202124] truncate pr-2">
                            {item.product.name}
                          </h4>
                          <button
                            onClick={() => removeFromCart(item.id)}
                            className="text-[#5F6368] hover:text-[#EA4335] p-1 transition-colors"
                            aria-label="Remove item"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <p className="text-[11px] text-[#5F6368] mt-0.5">
                          {item.selectedColor.name} • Size {item.selectedSize}
                        </p>
                      </div>

                      {/* Quantity Stepper & Price */}
                      <div className="flex items-center justify-between mt-2">
                        <div className="flex items-center border border-[#DADCE0] rounded-full bg-white px-2 py-0.5 space-x-2">
                          <button
                            onClick={() => updateCartQuantity(item.id, -1)}
                            className="text-[#5F6368] hover:text-[#202124]"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-xs font-bold text-[#202124] min-w-[16px] text-center">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateCartQuantity(item.id, 1)}
                            className="text-[#5F6368] hover:text-[#202124]"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        <span className="text-xs font-extrabold text-[#202124]">
                          {formatPrice(item.product.price * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Complete Your Collection (Cross-sell Add-ons) */}
            {addOns.length > 0 && cart.length > 0 && (
              <div className="pt-4 border-t border-[#E8EAED]">
                <div className="flex items-center space-x-1.5 text-xs font-bold text-[#202124] mb-3">
                  <Sparkles className="w-3.5 h-3.5 text-[#FBBC04]" />
                  <span>Complete Your Collection</span>
                </div>
                <div className="space-y-2.5">
                  {addOns.map((addOn) => (
                    <div
                      key={addOn.id}
                      className="flex items-center justify-between p-2.5 rounded-xl border border-[#E8EAED] bg-white hover:border-[#DADCE0] transition-colors"
                    >
                      <div className="flex items-center space-x-3 min-w-0">
                        <img
                          src={addOn.images[0]}
                          alt={addOn.name}
                          className="w-12 h-12 rounded-lg object-cover bg-[#F8F9FA]"
                          referrerPolicy="no-referrer"
                        />
                        <div className="min-w-0">
                          <p className="text-xs font-bold text-[#202124] truncate">{addOn.name}</p>
                          <p className="text-[11px] font-semibold text-[#1A73E8]">
                            {formatPrice(addOn.price)}
                          </p>
                        </div>
                      </div>
                      <button
                        onClick={() => quickAddToCart(addOn)}
                        className="px-3 py-1 bg-[#F1F3F4] hover:bg-[#1A73E8] text-[#202124] hover:text-white rounded-full text-xs font-bold transition-colors flex-shrink-0 flex items-center space-x-1"
                        data-analytics-event="quick_add"
                        data-product-id={addOn.id}
                      >
                        <Plus className="w-3 h-3" />
                        <span>Add</span>
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Cart Bottom Summary & Checkout Button */}
          {cart.length > 0 && (
            <div className="p-4 sm:p-6 border-t border-[#E8EAED] bg-white space-y-4 shadow-lg">
              {/* Promo Code Form */}
              {appliedPromo ? (
                <div className="flex items-center justify-between bg-[#E6F4EA] border border-[#CEEAD6] text-[#137333] px-3 py-2 rounded-xl text-xs font-semibold">
                  <div className="flex items-center space-x-1.5">
                    <Tag className="w-3.5 h-3.5" />
                    <span>
                      {appliedPromo.code}: {appliedPromo.description}
                    </span>
                  </div>
                  <button
                    onClick={removePromoCode}
                    className="text-[#D93025] hover:underline font-bold text-xs"
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApplyPromo} className="flex space-x-2">
                  <input
                    type="text"
                    value={promoInput}
                    onChange={(e) => {
                      setPromoInput(e.target.value);
                      setPromoError('');
                    }}
                    placeholder="Promo code (e.g. GOOGLE10)"
                    className="flex-1 px-3 py-2 bg-[#F8F9FA] border border-[#DADCE0] rounded-xl text-xs text-[#202124] focus:outline-none focus:ring-1 focus:ring-[#1A73E8] uppercase"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 bg-[#202124] hover:bg-black text-white text-xs font-bold rounded-xl transition-colors"
                  >
                    Apply
                  </button>
                </form>
              )}

              {/* Price Breakdown */}
              <div className="space-y-1.5 text-xs text-[#5F6368]">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-bold text-[#202124]">{formatPrice(cartSubtotal)}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-[#137333]">
                    <span>Discount</span>
                    <span className="font-bold">-{formatPrice(discountAmount)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Estimated Shipping</span>
                  <span className="font-bold text-[#202124]">
                    {estimatedShippingCost === 0 ? (
                      <span className="text-[#137333]">FREE</span>
                    ) : (
                      formatPrice(estimatedShippingCost)
                    )}
                  </span>
                </div>
                <div className="flex justify-between text-sm font-extrabold text-[#202124] pt-2 border-t border-[#F1F3F4]">
                  <span>Total (USD)</span>
                  <span className="text-base font-black text-[#1A73E8]">
                    {formatPrice(finalTotal)}
                  </span>
                </div>
              </div>

              {/* Checkout CTA */}
              <button
                id="cart-checkout-cta"
                onClick={startCheckout}
                className="w-full bg-[#1A73E8] hover:bg-[#1557B0] text-white py-3.5 px-6 rounded-full font-bold text-sm transition-all shadow-md active:scale-95 flex items-center justify-center space-x-2"
                data-analytics-event="begin_checkout"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="flex items-center justify-center space-x-2 text-[11px] text-[#5F6368]">
                <ShieldCheck className="w-3.5 h-3.5 text-[#34A853]" />
                <span>256-bit encrypted secure checkout</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
