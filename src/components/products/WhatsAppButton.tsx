import React from 'react';
import { buildWhatsAppUrl } from '../../config/contact';

interface WhatsAppButtonProps {
  message: string;
  label?: string;
  className?: string;
}

export const WhatsAppIcon: React.FC<{ className?: string }> = ({
  className = 'w-5 h-5',
}) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    className={className}
  >
    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.79 14.07c-.24.68-1.42 1.3-1.95 1.38-.5.07-1.13.1-1.82-.12-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.94-4.37-.14-.19-1.18-1.57-1.18-2.99 0-1.42.74-2.12 1.01-2.41.26-.29.58-.36.77-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.82 2.01.89 2.15.07.14.12.31.02.5-.1.19-.14.31-.29.48-.14.17-.3.38-.43.51-.14.14-.29.3-.13.59.17.29.74 1.22 1.59 1.98 1.09.97 2.01 1.28 2.3 1.42.29.14.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.39-.24.65-.14.26.1 1.68.79 1.97.94.29.14.48.22.55.34.07.12.07.7-.17 1.38z" />
  </svg>
);

export const WhatsAppButton: React.FC<WhatsAppButtonProps> = ({
  message,
  label = 'Order / Enquire on WhatsApp',
  className = '',
}) => {
  const href = buildWhatsAppUrl(message);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`group inline-flex items-center justify-center gap-3 rounded-full bg-[#07152B] border border-[#25D366]/60 hover:border-[#25D366] px-6 sm:px-7 py-3.5 text-sm sm:text-[15px] font-semibold text-white shadow-[0_8px_28px_rgba(37,211,102,0.18)] hover:shadow-[0_12px_34px_rgba(37,211,102,0.34),0_0_24px_rgba(242,181,43,0.16)] hover:-translate-y-0.5 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050B16] ${className}`}
    >
      <span className="flex items-center justify-center w-7 h-7 rounded-full bg-[#25D366]/20 text-[#25D366] group-hover:bg-[#25D366] group-hover:text-[#050B16] transition-colors duration-300 shrink-0">
        <WhatsAppIcon className="w-4 h-4" />
      </span>
      <span className="tracking-[0.01em] text-white group-hover:text-[#F2B52B] transition-colors">
        {label}
      </span>
    </a>
  );
};
