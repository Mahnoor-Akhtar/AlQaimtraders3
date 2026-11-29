import React from 'react';

export const DecorativeWave: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative w-full overflow-hidden select-none z-20"
    >
      <svg
        viewBox="0 0 1440 165"
        preserveAspectRatio="none"
        className="block w-full h-[90px] sm:h-[115px] md:h-[140px] lg:h-[165px]"
      >
        <defs>
          <linearGradient id="goldWaveRibbon" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#F2B52B" />
            <stop offset="28%" stopColor="#D99A16" />
            <stop offset="55%" stopColor="#E9AF28" />
            <stop offset="82%" stopColor="#D99A16" />
            <stop offset="100%" stopColor="#F2B52B" />
          </linearGradient>

          <linearGradient id="navyMidLayer" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#0B2A63" stopOpacity="0.88" />
            <stop offset="50%" stopColor="#0B2A63" stopOpacity="0.94" />
            <stop offset="100%" stopColor="#061D49" stopOpacity="0.9" />
          </linearGradient>

          <linearGradient id="navyDeepLayer" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#061D49" />
            <stop offset="55%" stopColor="#0B2A63" />
            <stop offset="100%" stopColor="#061D49" />
          </linearGradient>
        </defs>

        {/* Soft translucent white/pearl cushion curve */}
        <path
          d="M0,18 C240,86 490,118 820,116 C1110,114 1300,72 1440,6 L1440,165 L0,165 Z"
          fill="#FFFFFF"
          fillOpacity="0.72"
        />

        {/* Luminous sweeping metallic gold wave ribbon */}
        <path
          d="M0,26 C260,96 510,126 835,123 C1120,120 1305,78 1440,16 L1440,165 L0,165 Z"
          fill="url(#goldWaveRibbon)"
        />

        {/* Secondary crisp bright gold upper sheen */}
        <path
          d="M0,36 C275,104 530,130 845,127 C1130,124 1315,86 1440,34 L1440,165 L0,165 Z"
          fill="#F2B52B"
          fillOpacity="0.35"
        />

        {/* Mid Navy architectural wave */}
        <path
          d="M0,56 C270,114 550,137 860,132 C1145,127 1320,96 1440,56 L1440,165 L0,165 Z"
          fill="url(#navyMidLayer)"
        />

        {/* Deep Navy anchor base curve */}
        <path
          d="M0,84 C290,132 580,148 880,140 C1160,133 1325,110 1440,78 L1440,165 L0,165 Z"
          fill="url(#navyDeepLayer)"
        />
      </svg>
    </div>
  );
};
