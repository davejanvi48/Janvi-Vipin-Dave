import React from 'react';
import { StoreProvider } from './context/StoreContext';
import { Header } from './components/common/Header';
import { HeroSection } from './components/home/HeroSection';
import { CategoryGrid } from './components/home/CategoryGrid';
import { TrendingSection } from './components/home/TrendingSection';
import { BestSellersSection } from './components/home/BestSellersSection';
import { CampaignSection } from './components/home/CampaignSection';
import { NewArrivalsSection } from './components/home/NewArrivalsSection';
import { PersonalizedSection } from './components/home/PersonalizedSection';
import { GiftSection } from './components/home/GiftSection';
import { LimitedEditionSection } from './components/home/LimitedEditionSection';
import { AllProductsBrowser } from './components/home/AllProductsBrowser';
import { TrustSection } from './components/home/TrustSection';
import { Footer } from './components/common/Footer';
import { ProductDetailModal } from './components/pdp/ProductDetailModal';
import { CartDrawer } from './components/cart/CartDrawer';
import { CheckoutModal } from './components/checkout/CheckoutModal';
import { SearchOverlay } from './components/search/SearchOverlay';
import { AnalyticsDebugger } from './components/analytics/AnalyticsDebugger';
import { GTMConfigModal } from './components/analytics/GTMConfigModal';
import { SizeGuideModal } from './components/common/SizeGuideModal';
import { Toast } from './components/common/Toast';

export default function App() {
  return (
    <StoreProvider>
      <div className="min-h-screen bg-white text-[#202124] flex flex-col font-sans selection:bg-[#E8F0FE] selection:text-[#1A73E8]">
        {/* Sticky Header with Search, Cart & Announcements */}
        <Header />

        {/* Main Content Flow */}
        <main className="flex-1">
          {/* 1. Hero Campaign Banner */}
          <HeroSection />

          {/* 2. Visual Category Grid */}
          <CategoryGrid />

          {/* 3. Trending Now Section */}
          <TrendingSection />

          {/* 4. Best Sellers Section */}
          <BestSellersSection />

          {/* 5. Campaign Section: "GOOGLE IT. WEAR IT." */}
          <CampaignSection />

          {/* 6. New Arrivals Section */}
          <NewArrivalsSection />

          {/* 7. Personalized Recommendations Section (with dynamic visitor states) */}
          <PersonalizedSection />

          {/* 8. Gift Picks Section (with price tier filter pills) */}
          <GiftSection />

          {/* 9. Limited Edition Drop: Chrome Dino 404 & Cloud Next */}
          <LimitedEditionSection />

          {/* 10. All Products Browser (Full Catalog with Sort & Filtering) */}
          <AllProductsBrowser />

          {/* 11. Customer Trust, Shipping & 30-day Returns Section */}
          <TrustSection />
        </main>

        {/* Footer with Newsletter, Links & Tag Manager Setup */}
        <Footer />

        {/* Global Modals, Drawers & Utilities */}
        <ProductDetailModal />
        <CartDrawer />
        <CheckoutModal />
        <SearchOverlay />
        <AnalyticsDebugger />
        <GTMConfigModal />
        <SizeGuideModal />
        <Toast />
      </div>
    </StoreProvider>
  );
}
