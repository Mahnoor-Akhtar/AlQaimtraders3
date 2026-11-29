import React from 'react';
import { LOGO_IMAGE } from '../utils/assets';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
  onNavigateRoute: (path: string) => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigate,
  onNavigateRoute,
}) => {
  return (
    <footer className="relative bg-[#061D49] text-white overflow-hidden">
      <div className="h-1.5 w-full bg-gradient-to-r from-[#D99A16] via-[#F2B52B] to-[#D99A16]" />

      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 py-12 sm:py-14">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-8 border-b border-white/10">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-full overflow-hidden bg-white p-[2px] shadow-md shrink-0">
              {LOGO_IMAGE && (
                <img
                  src={LOGO_IMAGE}
                  alt="Al Qaim Traders Logo"
                  className="w-full h-full object-cover rounded-full scale-[1.03]"
                />
              )}
            </div>
            <div>
              <div className="font-serif font-bold text-xl tracking-wide uppercase">
                Al Qaim Traders
              </div>
              <div className="text-xs font-semibold text-[#F2B52B] mt-0.5">
                A Project of Al Qaim Doors Factory
              </div>
            </div>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap gap-x-7 gap-y-3 text-sm"
          >
            {[
              { id: 'home', label: 'Home' },
              { id: 'about', label: 'About Us' },
              { id: 'products', label: 'Our Products', route: '/products' },
              { id: 'why-us', label: 'Why Us' },
              { id: 'gallery', label: 'Gallery' },
              { id: 'contact', label: 'Contact Us' },
            ].map((link) => (
              <a
                key={link.id}
                href={link.route ?? `/#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  if (link.route) {
                    onNavigateRoute(link.route);
                  } else {
                    onNavigate(link.id);
                  }
                }}
                className="text-white/80 hover:text-[#F2B52B] transition-colors font-medium"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/60">
          <p>
            &copy; {new Date().getFullYear()} Al Qaim Traders. All rights reserved.
          </p>
          <p className="text-[#F2B52B]/85 font-medium">
            Premium Quality &bull; Trusted Solutions
          </p>
        </div>
      </div>
    </footer>
  );
};
