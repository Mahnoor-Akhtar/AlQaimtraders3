import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Menu, Phone, X } from 'lucide-react';
import { NAV_ITEMS, PRODUCT_DROPDOWN_ITEMS } from '../data/siteData';
import { LOGO_IMAGE } from '../utils/assets';
import { ProductDropdown } from './ProductDropdown';

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  onNavigateRoute: (path: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  onNavigate,
  onNavigateRoute,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobileProductsOpen, setIsMobileProductsOpen] = useState(false);
  const dropdownContainerRef = useRef<HTMLDivElement | null>(null);
  const closeTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsDropdownOpen(false);
        setIsMobileMenuOpen(false);
      }
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (
        dropdownContainerRef.current &&
        !dropdownContainerRef.current.contains(e.target as Node)
      ) {
        setIsDropdownOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const openDropdown = () => {
    if (closeTimeoutRef.current) {
      window.clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setIsDropdownOpen(true);
  };

  const scheduleCloseDropdown = () => {
    closeTimeoutRef.current = window.setTimeout(() => {
      setIsDropdownOpen(false);
    }, 150);
  };

  const handleLinkClick = (id: string) => {
    setIsMobileMenuOpen(false);
    setIsDropdownOpen(false);
    onNavigate(id);
  };

  const handleRouteClick = (path: string) => {
    setIsMobileMenuOpen(false);
    setIsDropdownOpen(false);
    onNavigateRoute(path);
  };

  return (
    <motion.header
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-3 md:top-5 inset-x-0 z-50 px-3 sm:px-6 lg:px-10 pointer-events-none"
    >
      <div className="max-w-[1380px] mx-auto pointer-events-auto">
        <nav
          aria-label="Primary navigation"
          className={`relative flex items-center justify-between rounded-full px-3 sm:px-5 lg:px-6 py-2 md:py-2.5 transition-all duration-300 border ${
            isScrolled
              ? 'bg-[#050B16]/95 backdrop-blur-xl border-[#D99A16]/40 shadow-[0_18px_48px_rgba(0,0,0,0.58)]'
              : 'bg-[#07152B]/[0.90] backdrop-blur-xl border-[#D99A16]/30 shadow-[0_14px_40px_rgba(0,0,0,0.45)]'
          }`}
        >
          {/* Left: Circular Logo Medallion + Vertical Gold Divider + Stacked Brand Name */}
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('home');
            }}
            className="flex items-center group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B52B] rounded-full pr-2"
          >
            <div className="relative w-12 h-12 sm:w-14 sm:h-14 md:w-[68px] md:h-[68px] -my-2 md:-my-3 rounded-full bg-[#07152B] p-[2.5px] shadow-[0_6px_22px_rgba(0,0,0,0.45)] ring-1 ring-[#F2B52B]/55 overflow-hidden shrink-0 transition-transform duration-300 group-hover:scale-[1.03]">
              {LOGO_IMAGE && (
                <img
                  src={LOGO_IMAGE}
                  alt="Al Qaim Traders Crest Logo"
                  className="w-full h-full object-cover rounded-full scale-[1.03]"
                />
              )}
            </div>

            <span
              aria-hidden="true"
              className="w-[1.5px] h-8 md:h-10 bg-gradient-to-b from-[#F2B52B]/20 via-[#F2B52B] to-[#F2B52B]/20 mx-3 sm:mx-3.5 md:mx-4 shrink-0"
            />

            <span className="font-serif font-bold text-white text-[13px] sm:text-[15px] md:text-[17px] leading-[1.06] tracking-[0.025em] uppercase">
              <span className="block">AL QAIM</span>
              <span className="block text-[#F2B52B]">TRADERS</span>
            </span>
          </a>

          {/* Center: Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-1 xl:gap-2">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;

              if (item.hasDropdown) {
                return (
                  <div
                    key={item.id}
                    ref={dropdownContainerRef}
                    className="relative"
                    onMouseEnter={openDropdown}
                    onMouseLeave={scheduleCloseDropdown}
                  >
                    <button
                      type="button"
                      aria-expanded={isDropdownOpen}
                      aria-haspopup="menu"
                      onClick={() => handleRouteClick('/products')}
                      className={`relative inline-flex items-center gap-1 px-4 py-2 rounded-full text-[14.5px] font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B52B] ${
                        isActive
                          ? 'text-white font-semibold'
                          : 'text-slate-100/90 hover:text-[#F2B52B]'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="activeNavPill"
                          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                          className="absolute inset-0 rounded-full bg-gradient-to-r from-[#D99A16] to-[#E8AA22] shadow-[0_4px_16px_rgba(217,154,22,0.38)] -z-10"
                        />
                      )}
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-200 ${
                          isDropdownOpen ? 'rotate-180 text-[#F2B52B]' : ''
                        }`}
                      />
                    </button>

                    <ProductDropdown
                      isOpen={isDropdownOpen}
                      onSelectCategory={(slug) => handleRouteClick(`/products/${slug}`)}
                      onViewAll={() => handleRouteClick('/products')}
                      onClose={() => setIsDropdownOpen(false)}
                    />
                  </div>
                );
              }

              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.id);
                  }}
                  className={`relative px-4 xl:px-5 py-2 rounded-full text-[14.5px] font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B52B] ${
                    isActive
                      ? 'text-white font-semibold'
                      : 'text-slate-100/90 hover:text-[#F2B52B]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavPill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-[#D99A16] to-[#E8AA22] shadow-[0_4px_16px_rgba(217,154,22,0.38)] -z-10"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </a>
              );
            })}
          </div>

          {/* Right: Desktop Get In Touch Button + Mobile Hamburger */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => handleLinkClick('contact')}
              className="hidden sm:inline-flex items-center justify-center gap-2 rounded-full bg-[#0A1E3D] hover:bg-[#D99A16] text-white hover:text-[#050B16] border border-[#F2B52B]/45 px-4 md:px-5 py-2 md:py-2.5 text-[13.5px] md:text-sm font-semibold shadow-[0_6px_20px_rgba(0,0,0,0.35)] hover:shadow-[0_10px_24px_rgba(217,154,22,0.35)] hover:-translate-y-0.5 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B52B]"
            >
              <Phone className="w-3.5 h-3.5 fill-current text-[#F2B52B] group-hover:text-current" />
              <span>Get In Touch</span>
            </button>

            <button
              type="button"
              aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isMobileMenuOpen}
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/[0.08] hover:bg-[#D99A16]/25 text-white border border-[#D99A16]/30 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B52B]"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </nav>

        {/* Mobile Dark Glass Dropdown Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="lg:hidden mt-3 rounded-3xl bg-[#07152B]/95 backdrop-blur-xl border border-[#D99A16]/30 shadow-[0_24px_56px_rgba(0,0,0,0.6)] p-4 sm:p-5 overflow-hidden"
            >
              <div className="flex flex-col gap-1.5">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeSection === item.id;

                  if (item.hasDropdown) {
                    return (
                      <div key={item.id} className="rounded-2xl overflow-hidden">
                        <button
                          type="button"
                          onClick={() => setIsMobileProductsOpen((prev) => !prev)}
                          className={`w-full flex items-center justify-between px-4 py-3 rounded-2xl text-sm font-semibold transition-colors ${
                            isActive
                              ? 'bg-gradient-to-r from-[#D99A16] to-[#E8AA22] text-white'
                              : 'text-slate-100 hover:bg-white/[0.06]'
                          }`}
                        >
                          <span>{item.label}</span>
                          <ChevronDown
                            className={`w-4 h-4 transition-transform duration-200 ${
                              isMobileProductsOpen ? 'rotate-180' : ''
                            }`}
                          />
                        </button>

                        <AnimatePresence>
                          {isMobileProductsOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.2 }}
                              className="overflow-hidden pl-4 pr-2 py-1.5 space-y-1 bg-[#050B16]/70"
                            >
                              <button
                                type="button"
                                onClick={() => handleRouteClick('/products')}
                                className="w-full text-left px-3 py-2 rounded-xl text-[13.5px] font-bold text-[#F2B52B] hover:bg-white/[0.06] transition-colors"
                              >
                                All Products Catalogue
                              </button>
                              {PRODUCT_DROPDOWN_ITEMS.map((sub) => (
                                <button
                                  key={sub.slug}
                                  type="button"
                                  onClick={() => handleRouteClick(`/products/${sub.slug}`)}
                                  className="w-full text-left px-3 py-2 rounded-xl text-[13.5px] font-medium text-slate-200 hover:text-[#F2B52B] hover:bg-white/[0.06] transition-colors"
                                >
                                  {sub.label}
                                </button>
                              ))}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  }

                  return (
                    <a
                      key={item.id}
                      href={item.href}
                      onClick={(e) => {
                        e.preventDefault();
                        handleLinkClick(item.id);
                      }}
                      className={`px-4 py-3 rounded-2xl text-sm font-semibold transition-colors ${
                        isActive
                          ? 'bg-gradient-to-r from-[#D99A16] to-[#E8AA22] text-white shadow-sm'
                          : 'text-slate-100 hover:bg-white/[0.06]'
                      }`}
                    >
                      {item.label}
                    </a>
                  );
                })}
              </div>

              <div className="mt-4 pt-4 border-t border-[#D99A16]/25 sm:hidden">
                <button
                  type="button"
                  onClick={() => handleLinkClick('contact')}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#D99A16] to-[#E8AA22] text-white py-3 text-sm font-semibold shadow-gold"
                >
                  <Phone className="w-4 h-4 fill-current" />
                  <span>Get In Touch</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
};
