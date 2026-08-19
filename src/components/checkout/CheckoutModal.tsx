import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import {
  X,
  CheckCircle2,
  Lock,
  CreditCard,
  Truck,
  ArrowRight,
  ShieldCheck,
  ChevronLeft,
  Download,
  ShoppingBag,
  ExternalLink,
} from 'lucide-react';
import { ShippingAddress, ShippingTier, PaymentMethodType, Order } from '../../types/ecommerce';
import { SHIPPING_TIERS } from '../../data/products';
import {
  trackAddShippingInfo,
  trackAddPaymentInfo,
  trackPurchase,
} from '../../services/analytics';
import confetti from 'canvas-confetti';

export const CheckoutModal: React.FC = () => {
  const {
    isCheckoutOpen,
    setIsCheckoutOpen,
    checkoutStep,
    setCheckoutStep,
    cart,
    cartSubtotal,
    discountAmount,
    appliedPromo,
    selectedShippingTier,
    setSelectedShippingTier,
    clearCart,
    formatPrice,
    completedOrder,
    setCompletedOrder,
  } = useStore();

  const [address, setAddress] = useState<ShippingAddress>({
    firstName: 'Alex',
    lastName: 'Chen',
    email: 'alex.chen@example.com',
    phone: '(555) 019-2834',
    address1: '1600 Amphitheatre Pkwy',
    address2: 'Bldg 43',
    city: 'Mountain View',
    state: 'CA',
    postalCode: '94043',
    country: 'United States',
  });

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethodType>('google_pay');
  const [cardNumber, setCardNumber] = useState('•••• •••• •••• 4242');
  const [cardExp, setCardExp] = useState('12/28');
  const [cardCvc, setCardCvc] = useState('888');
  const [cardName, setCardName] = useState('Alex Chen');
  const [isProcessing, setIsProcessing] = useState(false);

  if (!isCheckoutOpen) return null;

  const shippingCost = cartSubtotal >= 50 && selectedShippingTier.id === 'standard' ? 0 : selectedShippingTier.price;
  const estimatedTax = Number(((cartSubtotal - discountAmount) * 0.0825).toFixed(2));
  const finalTotal = Number(
    Math.max(0, cartSubtotal - discountAmount + shippingCost + estimatedTax).toFixed(2)
  );

  const handleShippingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    trackAddShippingInfo(selectedShippingTier.name, finalTotal, cart);
    setCheckoutStep('payment');
  };

  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    trackAddPaymentInfo(paymentMethod, finalTotal, cart);

    setTimeout(() => {
      const newOrder: Order = {
        id: 'ord_' + Math.random().toString(36).substring(2, 9),
        orderNumber: 'GMS-' + Math.floor(100000 + Math.random() * 900000),
        items: [...cart],
        shippingAddress: address,
        shippingTier: selectedShippingTier,
        paymentMethod,
        subtotal: cartSubtotal,
        discount: discountAmount,
        shippingCost,
        estimatedTax,
        total: finalTotal,
        currency: 'USD',
        createdAt: new Date().toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'long',
          day: 'numeric',
        }),
        estimatedDeliveryDate: new Date(Date.now() + 4 * 86400000).toLocaleDateString('en-US', {
          weekday: 'short',
          month: 'short',
          day: 'numeric',
        }),
        status: 'confirmed',
      };

      setCompletedOrder(newOrder);
      trackPurchase(newOrder);
      clearCart();
      setIsProcessing(false);
      setCheckoutStep('confirmation');

      // Trigger celebratory confetti burst
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#4285F4', '#EA4335', '#FBBC04', '#34A853'],
        });
      } catch (err) {
        // Ignore confetti fallback
      }
    }, 1200);
  };

  const handleExpressGooglePay = () => {
    setPaymentMethod('google_pay');
    handlePaymentSubmit({ preventDefault: () => {} } as any);
  };

  const steps = [
    { id: 'shipping', label: '1. Shipping' },
    { id: 'payment', label: '2. Payment' },
    { id: 'confirmation', label: '3. Confirmation' },
  ];

  return (
    <div
      id="gms-checkout-modal"
      className="fixed inset-0 z-50 overflow-y-auto bg-black/65 backdrop-blur-sm p-2 sm:p-4 lg:p-6 flex items-center justify-center"
    >
      <div className="relative bg-white rounded-3xl shadow-2xl border border-[#E8EAED] max-w-4xl w-full max-h-[92vh] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        {/* Header with Step Progress */}
        <div className="px-6 py-4 border-b border-[#E8EAED] bg-white sticky top-0 z-20 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-7 h-7 rounded-full bg-white border border-[#E8EAED] flex items-center justify-center p-1">
              <svg viewBox="0 0 24 24" className="w-full h-full">
                <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z" />
                <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.26 21.36 7.34 24 12 24z" />
                <path fill="#FBBC04" d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.25C.45 8.18 0 9.99 0 12s.45 3.82 1.25 5.42l4.03-3.15z" />
                <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.34 0 3.26 2.64 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98z" />
              </svg>
            </div>
            <span className="font-bold text-sm text-[#202124]">
              Google Merchandise Store Checkout
            </span>
          </div>

          {/* Stepper indicator */}
          <div className="hidden sm:flex items-center space-x-2 text-xs font-semibold">
            {steps.map((s, idx) => {
              const isActive = checkoutStep === s.id;
              const isPast =
                (checkoutStep === 'payment' && s.id === 'shipping') ||
                (checkoutStep === 'confirmation' && (s.id === 'shipping' || s.id === 'payment'));
              return (
                <div key={s.id} className="flex items-center space-x-1.5">
                  <span
                    className={`px-2.5 py-1 rounded-full ${
                      isActive
                        ? 'bg-[#1A73E8] text-white'
                        : isPast
                        ? 'bg-[#E6F4EA] text-[#137333]'
                        : 'bg-[#F1F3F4] text-[#5F6368]'
                    }`}
                  >
                    {s.label}
                  </span>
                  {idx < steps.length - 1 && <span className="text-[#BDC1C6]">→</span>}
                </div>
              );
            })}
          </div>

          <button
            onClick={() => setIsCheckoutOpen(false)}
            className="p-2 text-[#5F6368] hover:text-[#202124] hover:bg-[#F1F3F4] rounded-full transition-colors"
            aria-label="Close checkout"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="overflow-y-auto p-6 lg:p-8 flex-1">
          {checkoutStep === 'confirmation' && completedOrder ? (
            /* Confirmation Step */
            <div className="max-w-xl mx-auto text-center space-y-6 py-6 animate-in fade-in zoom-in-95 duration-250">
              <div className="w-16 h-16 rounded-full bg-[#E6F4EA] text-[#137333] flex items-center justify-center mx-auto shadow-inner">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <div>
                <span className="text-xs font-bold text-[#137333] uppercase tracking-wider">
                  Payment Successful & Verified
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#202124] mt-1">
                  Thank You for Your Order!
                </h2>
                <p className="text-sm text-[#5F6368] mt-2">
                  Order confirmation and carbon-neutral tracking link have been sent to{' '}
                  <strong className="text-[#202124]">{completedOrder.shippingAddress.email}</strong>.
                </p>
              </div>

              {/* Order Receipt Card */}
              <div className="bg-[#F8F9FA] rounded-2xl p-6 border border-[#E8EAED] text-left space-y-4">
                <div className="flex justify-between items-center pb-3 border-b border-[#E8EAED]">
                  <div>
                    <span className="text-xs text-[#5F6368]">Order Number</span>
                    <p className="text-base font-extrabold text-[#202124]">
                      {completedOrder.orderNumber}
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="text-xs text-[#5F6368]">Estimated Delivery</span>
                    <p className="text-xs font-bold text-[#1A73E8]">
                      {completedOrder.estimatedDeliveryDate}
                    </p>
                  </div>
                </div>

                {/* Items Summary */}
                <div className="space-y-2 max-h-40 overflow-y-auto pr-1">
                  {completedOrder.items.map((it) => (
                    <div key={it.id} className="flex justify-between items-center text-xs">
                      <div className="flex items-center space-x-2 truncate">
                        <span className="font-bold text-[#202124]">{it.quantity}x</span>
                        <span className="truncate text-[#3C4043]">{it.product.name}</span>
                        <span className="text-[#5F6368]">
                          ({it.selectedColor.name}, {it.selectedSize})
                        </span>
                      </div>
                      <span className="font-semibold text-[#202124] flex-shrink-0 ml-2">
                        {formatPrice(it.product.price * it.quantity)}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Address & Paid with */}
                <div className="pt-3 border-t border-[#E8EAED] grid grid-cols-2 gap-4 text-xs text-[#5F6368]">
                  <div>
                    <span className="font-bold text-[#202124] block mb-0.5">Shipping to:</span>
                    <p>{completedOrder.shippingAddress.firstName} {completedOrder.shippingAddress.lastName}</p>
                    <p>{completedOrder.shippingAddress.address1}</p>
                    <p>{completedOrder.shippingAddress.city}, {completedOrder.shippingAddress.state} {completedOrder.shippingAddress.postalCode}</p>
                  </div>
                  <div>
                    <span className="font-bold text-[#202124] block mb-0.5">Total Paid:</span>
                    <p className="text-base font-black text-[#137333]">
                      {formatPrice(completedOrder.total)}
                    </p>
                    <p className="capitalize">Method: {completedOrder.paymentMethod.replace('_', ' ')}</p>
                  </div>
                </div>
              </div>

              {/* Action */}
              <div className="pt-4 flex flex-col sm:flex-row gap-3 justify-center">
                <button
                  onClick={() => setIsCheckoutOpen(false)}
                  className="px-8 py-3.5 bg-[#1A73E8] hover:bg-[#1557B0] text-white font-bold text-sm rounded-full transition-all shadow-md"
                >
                  Continue Browsing Store
                </button>
              </div>
            </div>
          ) : (
            /* Shipping & Payment Steps Layout */
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Left Column: Form Steps */}
              <div className="lg:col-span-7 space-y-6">
                {/* Express Checkout Options (Google Pay banner) */}
                {checkoutStep === 'shipping' && (
                  <div className="p-4 bg-[#F8F9FA] rounded-2xl border border-[#E8EAED] space-y-3">
                    <p className="text-xs font-bold text-[#5F6368] uppercase tracking-wider">
                      Express 1-Click Checkout
                    </p>
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        onClick={handleExpressGooglePay}
                        className="py-3 bg-black hover:bg-neutral-900 text-white rounded-xl font-bold text-xs flex items-center justify-center space-x-2 transition-all shadow-sm active:scale-95"
                      >
                        <span>Pay with</span>
                        <span className="font-black text-sm text-white">G Pay</span>
                      </button>
                      <button
                        onClick={handleExpressGooglePay}
                        className="py-3 bg-[#5C6AC4] hover:bg-[#4959b8] text-white rounded-xl font-bold text-xs flex items-center justify-center space-x-1 transition-all shadow-sm active:scale-95"
                      >
                        <span>Shop Pay</span>
                      </button>
                    </div>
                    <div className="relative flex items-center justify-center pt-2">
                      <div className="border-t border-[#DADCE0] w-full" />
                      <span className="bg-[#F8F9FA] px-3 text-[11px] font-semibold text-[#5F6368] absolute">
                        OR GUEST CHECKOUT
                      </span>
                    </div>
                  </div>
                )}

                {/* Step 1: Shipping Address Form */}
                {checkoutStep === 'shipping' && (
                  <form onSubmit={handleShippingSubmit} className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="text-base font-bold text-[#202124] flex items-center space-x-2">
                        <Truck className="w-4 h-4 text-[#1A73E8]" />
                        <span>Shipping Information</span>
                      </h3>
                      <span className="text-xs text-[#5F6368]">Step 1 of 2</span>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-semibold text-[#3C4043] mb-1">
                          First Name
                        </label>
                        <input
                          type="text"
                          required
                          value={address.firstName}
                          onChange={(e) => setAddress({ ...address, firstName: e.target.value })}
                          className="w-full px-3 py-2 text-xs rounded-xl border border-[#DADCE0] focus:ring-2 focus:ring-[#1A73E8] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-[#3C4043] mb-1">
                          Last Name
                        </label>
                        <input
                          type="text"
                          required
                          value={address.lastName}
                          onChange={(e) => setAddress({ ...address, lastName: e.target.value })}
                          className="w-full px-3 py-2 text-xs rounded-xl border border-[#DADCE0] focus:ring-2 focus:ring-[#1A73E8] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-semibold text-[#3C4043] mb-1">
                          Email Address
                        </label>
                        <input
                          type="email"
                          required
                          value={address.email}
                          onChange={(e) => setAddress({ ...address, email: e.target.value })}
                          className="w-full px-3 py-2 text-xs rounded-xl border border-[#DADCE0] focus:ring-2 focus:ring-[#1A73E8] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-[#3C4043] mb-1">
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          required
                          value={address.phone}
                          onChange={(e) => setAddress({ ...address, phone: e.target.value })}
                          className="w-full px-3 py-2 text-xs rounded-xl border border-[#DADCE0] focus:ring-2 focus:ring-[#1A73E8] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#3C4043] mb-1">
                        Street Address
                      </label>
                      <input
                        type="text"
                        required
                        value={address.address1}
                        onChange={(e) => setAddress({ ...address, address1: e.target.value })}
                        className="w-full px-3 py-2 text-xs rounded-xl border border-[#DADCE0] focus:ring-2 focus:ring-[#1A73E8] focus:outline-none"
                      />
                    </div>

                    <div className="grid grid-cols-3 gap-3">
                      <div>
                        <label className="block text-xs font-semibold text-[#3C4043] mb-1">
                          City
                        </label>
                        <input
                          type="text"
                          required
                          value={address.city}
                          onChange={(e) => setAddress({ ...address, city: e.target.value })}
                          className="w-full px-3 py-2 text-xs rounded-xl border border-[#DADCE0] focus:ring-2 focus:ring-[#1A73E8] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-[#3C4043] mb-1">
                          State
                        </label>
                        <input
                          type="text"
                          required
                          value={address.state}
                          onChange={(e) => setAddress({ ...address, state: e.target.value })}
                          className="w-full px-3 py-2 text-xs rounded-xl border border-[#DADCE0] focus:ring-2 focus:ring-[#1A73E8] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-[#3C4043] mb-1">
                          ZIP Code
                        </label>
                        <input
                          type="text"
                          required
                          value={address.postalCode}
                          onChange={(e) => setAddress({ ...address, postalCode: e.target.value })}
                          className="w-full px-3 py-2 text-xs rounded-xl border border-[#DADCE0] focus:ring-2 focus:ring-[#1A73E8] focus:outline-none"
                        />
                      </div>
                    </div>

                    {/* Shipping Tier Options */}
                    <div className="pt-3 border-t border-[#E8EAED]">
                      <label className="block text-xs font-bold text-[#202124] mb-2">
                        Delivery Speed & Method
                      </label>
                      <div className="space-y-2">
                        {SHIPPING_TIERS.map((tier) => {
                          const isFree = cartSubtotal >= 50 && tier.id === 'standard';
                          const isSelected = selectedShippingTier.id === tier.id;
                          return (
                            <label
                              key={tier.id}
                              className={`flex items-center justify-between p-3 rounded-xl border cursor-pointer transition-all ${
                                isSelected
                                  ? 'border-[#1A73E8] bg-[#E8F0FE]'
                                  : 'border-[#DADCE0] hover:bg-[#F8F9FA]'
                              }`}
                            >
                              <div className="flex items-center space-x-3">
                                <input
                                  type="radio"
                                  name="shippingTier"
                                  checked={isSelected}
                                  onChange={() => setSelectedShippingTier(tier)}
                                  className="text-[#1A73E8] focus:ring-[#1A73E8]"
                                />
                                <div>
                                  <p className="text-xs font-bold text-[#202124]">{tier.name}</p>
                                  <p className="text-[11px] text-[#5F6368]">{tier.estimate}</p>
                                </div>
                              </div>
                              <span className="text-xs font-bold text-[#202124]">
                                {isFree ? <span className="text-[#137333]">FREE</span> : formatPrice(tier.price)}
                              </span>
                            </label>
                          );
                        })}
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-[#1A73E8] hover:bg-[#1557B0] text-white py-3.5 rounded-full font-bold text-sm transition-all shadow-md active:scale-95 flex items-center justify-center space-x-2 mt-4"
                      data-analytics-event="add_shipping"
                    >
                      <span>Continue to Payment</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </form>
                )}

                {/* Step 2: Payment Details */}
                {checkoutStep === 'payment' && (
                  <form onSubmit={handlePaymentSubmit} className="space-y-4">
                    <div className="flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => setCheckoutStep('shipping')}
                        className="text-xs font-bold text-[#1A73E8] hover:underline flex items-center space-x-1"
                      >
                        <ChevronLeft className="w-4 h-4" />
                        <span>Back to Shipping</span>
                      </button>
                      <span className="text-xs text-[#5F6368]">Step 2 of 2</span>
                    </div>

                    <h3 className="text-base font-bold text-[#202124] flex items-center space-x-2">
                      <CreditCard className="w-4 h-4 text-[#1A73E8]" />
                      <span>Payment Method</span>
                    </h3>

                    {/* Payment Method Selector */}
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { id: 'google_pay', label: 'Google Pay' },
                        { id: 'credit_card', label: 'Credit Card' },
                        { id: 'paypal', label: 'PayPal' },
                      ].map((m) => (
                        <button
                          key={m.id}
                          type="button"
                          onClick={() => setPaymentMethod(m.id as any)}
                          className={`py-2.5 px-3 rounded-xl border text-xs font-bold transition-all ${
                            paymentMethod === m.id
                              ? 'border-[#1A73E8] bg-[#E8F0FE] text-[#1A73E8] shadow-xs'
                              : 'border-[#DADCE0] bg-white text-[#3C4043] hover:bg-[#F8F9FA]'
                          }`}
                        >
                          {m.label}
                        </button>
                      ))}
                    </div>

                    {paymentMethod === 'credit_card' ? (
                      <div className="space-y-3 bg-[#F8F9FA] p-4 rounded-2xl border border-[#E8EAED]">
                        <div>
                          <label className="block text-xs font-semibold text-[#3C4043] mb-1">
                            Cardholder Name
                          </label>
                          <input
                            type="text"
                            required
                            value={cardName}
                            onChange={(e) => setCardName(e.target.value)}
                            className="w-full px-3 py-2 text-xs rounded-xl border border-[#DADCE0] bg-white focus:ring-2 focus:ring-[#1A73E8] focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-[#3C4043] mb-1">
                            Card Number
                          </label>
                          <input
                            type="text"
                            required
                            value={cardNumber}
                            onChange={(e) => setCardNumber(e.target.value)}
                            className="w-full px-3 py-2 text-xs rounded-xl border border-[#DADCE0] bg-white font-mono focus:ring-2 focus:ring-[#1A73E8] focus:outline-none"
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <label className="block text-xs font-semibold text-[#3C4043] mb-1">
                              Expiry (MM/YY)
                            </label>
                            <input
                              type="text"
                              required
                              value={cardExp}
                              onChange={(e) => setCardExp(e.target.value)}
                              className="w-full px-3 py-2 text-xs rounded-xl border border-[#DADCE0] bg-white font-mono focus:ring-2 focus:ring-[#1A73E8] focus:outline-none"
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-semibold text-[#3C4043] mb-1">
                              CVC Security Code
                            </label>
                            <input
                              type="text"
                              required
                              value={cardCvc}
                              onChange={(e) => setCardCvc(e.target.value)}
                              className="w-full px-3 py-2 text-xs rounded-xl border border-[#DADCE0] bg-white font-mono focus:ring-2 focus:ring-[#1A73E8] focus:outline-none"
                            />
                          </div>
                        </div>
                      </div>
                    ) : paymentMethod === 'google_pay' ? (
                      <div className="bg-[#E8F0FE] p-4 rounded-2xl border border-[#D2E3FC] text-center space-y-2">
                        <div className="w-10 h-10 rounded-full bg-white mx-auto flex items-center justify-center shadow-xs">
                          <Lock className="w-5 h-5 text-[#1A73E8]" />
                        </div>
                        <p className="text-xs font-bold text-[#1A73E8]">Google Pay Express Encrypted</p>
                        <p className="text-[11px] text-[#5F6368]">
                          Instant biometric authentication using your connected Google Account cards and address.
                        </p>
                      </div>
                    ) : (
                      <div className="bg-[#FEF7E0] p-4 rounded-2xl border border-[#FEEFC3] text-center space-y-2">
                        <p className="text-xs font-bold text-[#B06000]">PayPal Express Checkout</p>
                        <p className="text-[11px] text-[#5F6368]">
                          You will be routed securely to authorize payment in 1-click.
                        </p>
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={isProcessing}
                      className="w-full bg-[#1A73E8] hover:bg-[#1557B0] text-white py-3.5 rounded-full font-bold text-sm transition-all shadow-md active:scale-95 flex items-center justify-center space-x-2 mt-4 disabled:opacity-50"
                      data-analytics-event="purchase"
                    >
                      {isProcessing ? (
                        <span>Processing Secure Payment...</span>
                      ) : (
                        <span>Complete Purchase • {formatPrice(finalTotal)}</span>
                      )}
                    </button>
                  </form>
                )}
              </div>

              {/* Right Column: Order Summary Sidebar */}
              <div className="lg:col-span-5 bg-[#F8F9FA] rounded-2xl p-5 border border-[#E8EAED] flex flex-col justify-between space-y-4">
                <div>
                  <h4 className="text-xs font-bold text-[#202124] uppercase tracking-wider mb-3">
                    Order Summary ({cart.length} unique items)
                  </h4>

                  {/* Items List */}
                  <div className="space-y-3 max-h-56 overflow-y-auto pr-1">
                    {cart.map((item) => (
                      <div key={item.id} className="flex items-center space-x-3 text-xs">
                        <img
                          src={item.selectedColor.image || item.product.images[0]}
                          alt={item.product.name}
                          className="w-12 h-12 rounded-lg object-cover bg-white border border-[#E8EAED] flex-shrink-0"
                          referrerPolicy="no-referrer"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="font-bold text-[#202124] truncate">{item.product.name}</p>
                          <p className="text-[11px] text-[#5F6368]">
                            Qty: {item.quantity} • {item.selectedColor.name} ({item.selectedSize})
                          </p>
                        </div>
                        <span className="font-bold text-[#202124]">
                          {formatPrice(item.product.price * item.quantity)}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Calculations */}
                  <div className="pt-4 mt-4 border-t border-[#E8EAED] space-y-2 text-xs text-[#5F6368]">
                    <div className="flex justify-between">
                      <span>Subtotal</span>
                      <span className="font-bold text-[#202124]">{formatPrice(cartSubtotal)}</span>
                    </div>
                    {discountAmount > 0 && (
                      <div className="flex justify-between text-[#137333]">
                        <span>Discount ({appliedPromo?.code})</span>
                        <span className="font-bold">-{formatPrice(discountAmount)}</span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span>Shipping ({selectedShippingTier.name})</span>
                      <span className="font-bold text-[#202124]">
                        {shippingCost === 0 ? <span className="text-[#137333]">FREE</span> : formatPrice(shippingCost)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Estimated Tax (CA 8.25%)</span>
                      <span className="font-bold text-[#202124]">{formatPrice(estimatedTax)}</span>
                    </div>
                    <div className="flex justify-between text-base font-extrabold text-[#202124] pt-2 border-t border-[#DADCE0]">
                      <span>Final Total</span>
                      <span className="text-lg font-black text-[#1A73E8]">
                        {formatPrice(finalTotal)}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="bg-white p-3 rounded-xl border border-[#E8EAED] flex items-center space-x-2 text-[11px] text-[#5F6368]">
                  <ShieldCheck className="w-4 h-4 text-[#34A853] flex-shrink-0" />
                  <span>30-Day Money Back Guarantee & Mountain View Certified.</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
