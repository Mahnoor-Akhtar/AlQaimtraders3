import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'navy';
  children: React.ReactNode;
  className?: string;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  children,
  className = '',
  type = 'button',
  ...props
}) => {
  const baseStyles =
    'group inline-flex items-center justify-center gap-2.5 rounded-full font-semibold tracking-[0.01em] transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D99A16] focus-visible:ring-offset-2 disabled:opacity-60 disabled:pointer-events-none';

  const variantStyles: Record<NonNullable<ButtonProps['variant']>, string> = {
    primary:
      'bg-gradient-to-r from-[#D99A16] via-[#E5A721] to-[#D99A16] bg-[length:200%_100%] bg-left hover:bg-right text-white px-7 py-3.5 text-[15px] shadow-gold hover:shadow-gold-hover hover:-translate-y-0.5 active:translate-y-0',
    secondary:
      'bg-white/85 backdrop-blur-sm border-[1.5px] border-[#0B2A63] text-[#0B2A63] px-7 py-3.5 text-[15px] hover:bg-white hover:border-[#061D49] hover:shadow-[0_10px_24px_rgba(11,42,99,0.12)] hover:-translate-y-0.5 active:translate-y-0',
    navy:
      'bg-[#061D49] hover:bg-[#0B2A63] text-white px-5 py-2.5 text-sm shadow-[0_6px_18px_rgba(6,29,73,0.22)] hover:shadow-[0_10px_24px_rgba(6,29,73,0.30)] hover:-translate-y-0.5 active:translate-y-0',
  };

  return (
    <button
      type={type}
      className={`${baseStyles} ${variantStyles[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};
