import { AgeGateModal } from './components/common/AgeGateModal';
import { QuickViewModal } from './components/common/QuickViewModal';
import { SizeGuideModal } from './components/common/SizeGuideModal';
import { Toast } from './components/common/Toast';
import { AccountModal } from './components/layout/AccountModal';
import { AnnouncementBar } from './components/layout/AnnouncementBar';
import { Footer } from './components/layout/Footer';
import { Header } from './components/layout/Header';
import { MobileNavDrawer } from './components/layout/MobileNavDrawer';
import { ShoppingBagDrawer } from './components/layout/ShoppingBagDrawer';
import { StoreProvider, useStore } from './context/StoreContext';
import { AboutPage } from './pages/AboutPage';
import { BuildKitPage } from './pages/BuildKitPage';
import { CatalogPage } from './pages/CatalogPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { ContactPage } from './pages/ContactPage';
import { FaqPage } from './pages/FaqPage';
import { HomePage } from './pages/HomePage';
import { LegalPage } from './pages/LegalPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { ShoppingBagPage } from './pages/ShoppingBagPage';
import { WishlistPage } from './pages/WishlistPage';

const CATALOG_ROUTES = ['shop-all', 'couple-kits', 'for-her', 'for-him', 'accessories'];

function StorefrontShell() {
  const { currentPage } = useStore();

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#1E1C1A] selection:bg-[#5A1E2B] selection:text-[#FAF7F2]">
      <AgeGateModal />
      <AnnouncementBar />
      <Header />
      <MobileNavDrawer />

      <main className="flex-grow">
        {currentPage === 'home' && <HomePage />}
        {CATALOG_ROUTES.includes(currentPage) && <CatalogPage />}
        {currentPage === 'build-kit' && <BuildKitPage />}
        {currentPage === 'product-detail' && <ProductDetailPage />}
        {currentPage === 'wishlist' && <WishlistPage />}
        {currentPage === 'bag' && <ShoppingBagPage />}
        {currentPage === 'checkout' && <CheckoutPage />}
        {currentPage === 'about' && <AboutPage />}
        {currentPage === 'contact' && <ContactPage />}
        {currentPage === 'faq' && <FaqPage />}
        {currentPage === 'privacy' && <LegalPage type="privacy" />}
        {currentPage === 'shipping' && <LegalPage type="shipping" />}
        {currentPage === 'terms' && <LegalPage type="terms" />}
      </main>

      <Footer />
      <ShoppingBagDrawer />
      <AccountModal />
      <QuickViewModal />
      <SizeGuideModal />
      <Toast />
    </div>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <StorefrontShell />
    </StoreProvider>
  );
}
