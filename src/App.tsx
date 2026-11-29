import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { SplashScreen } from './components/SplashScreen';
import { ProductCategoryPage } from './pages/ProductCategory';
import { ProductsPage } from './pages/Products';
import { About } from './sections/About';
import { Contact } from './sections/Contact';
import { Gallery } from './sections/Gallery';
import { Products } from './sections/Products';
import { WhyUs } from './sections/WhyUs';

const SECTION_IDS = ['home', 'about', 'products', 'why-us', 'gallery', 'contact'];

export function App() {
  const location = useLocation();
  const navigate = useNavigate();

  const [showSplash, setShowSplash] = useState<boolean>(true);
  const [activeSection, setActiveSection] = useState<string>('home');
  const [preselectedProduct, setPreselectedProduct] = useState<string>('');
  const [pendingScrollTarget, setPendingScrollTarget] = useState<string | null>(null);

  const isProductsRoute = location.pathname.startsWith('/products');

  const handleSplashComplete = useCallback(() => {
    setShowSplash(false);
  }, []);

  useEffect(() => {
    if (!showSplash) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [showSplash]);

  // Scroll to top when visiting /products or /products/:slug
  useEffect(() => {
    if (isProductsRoute) {
      window.scrollTo({ top: 0, behavior: 'auto' });
      setActiveSection('products');
    }
  }, [location.pathname, isProductsRoute]);

  // Handle deferred scroll when navigating from /products/* back to a home section
  useEffect(() => {
    if (location.pathname === '/' && pendingScrollTarget) {
      const timer = window.setTimeout(() => {
        const el = document.getElementById(pendingScrollTarget);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        setPendingScrollTarget(null);
      }, 120);
      return () => window.clearTimeout(timer);
    }
  }, [location.pathname, pendingScrollTarget]);

  const handleNavigate = useCallback(
    (sectionId: string) => {
      setActiveSection(sectionId);
      if (location.pathname !== '/') {
        setPendingScrollTarget(sectionId);
        navigate('/');
        return;
      }

      if (sectionId === 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    },
    [location.pathname, navigate]
  );

  const handleNavigateRoute = useCallback(
    (path: string) => {
      navigate(path);
    },
    [navigate]
  );

  const handleContactWithProduct = useCallback(
    (productName: string) => {
      setPreselectedProduct(productName);
      handleNavigate('contact');
    },
    [handleNavigate]
  );

  // Scroll spy active only on the Home page
  useEffect(() => {
    if (isProductsRoute) {
      setActiveSection('products');
      return;
    }

    const handleScrollSpy = () => {
      const scrollMarker = window.scrollY + window.innerHeight * 0.35;
      let current = 'home';

      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollMarker) {
          current = id;
        }
      }

      setActiveSection(current);
    };

    handleScrollSpy();
    window.addEventListener('scroll', handleScrollSpy, { passive: true });
    return () => window.removeEventListener('scroll', handleScrollSpy);
  }, [isProductsRoute]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#F7F9FC] text-[#0B2A63]">
        {showSplash && <SplashScreen onComplete={handleSplashComplete} />}

        <Navbar
          activeSection={isProductsRoute ? 'products' : activeSection}
          onNavigate={handleNavigate}
          onNavigateRoute={handleNavigateRoute}
        />

        <main className="flex-1">
          <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
              <Route
                path="/"
                element={
                  <>
                    <Hero onNavigate={handleNavigate} />
                    <About onNavigate={handleNavigate} />
                    <Products />
                    <WhyUs />
                    <Gallery />
                    <Contact preselectedProduct={preselectedProduct} />
                  </>
                }
              />
              <Route
                path="/products"
                element={
                  <ProductsPage
                    onContactNavigate={() => handleNavigate('contact')}
                  />
                }
              />
              <Route
                path="/products/:slug"
                element={
                  <ProductCategoryPage
                    onContactWithProduct={handleContactWithProduct}
                  />
                }
              />
              <Route
                path="*"
                element={
                  <ProductsPage
                    onContactNavigate={() => handleNavigate('contact')}
                  />
                }
              />
            </Routes>
          </AnimatePresence>
        </main>

        <Footer
          onNavigate={handleNavigate}
          onNavigateRoute={handleNavigateRoute}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
