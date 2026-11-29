import { findCategoryImages } from './assets';

export interface ProductMediaItem {
  src: string;
  alt: string;
  caption: string;
  isCustomAsset: boolean;
}

function encodeSvgDataUri(svg: string): string {
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function renderShowroomScene(sceneBody: string, spotlightX = '50%'): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 840" width="1200" height="840">
  <defs>
    <radialGradient id="wallBg" cx="${spotlightX}" cy="34%" r="72%">
      <stop offset="0%" stop-color="#1A2C4A"/>
      <stop offset="48%" stop-color="#0B1930"/>
      <stop offset="100%" stop-color="#050B16"/>
    </radialGradient>
    <radialGradient id="warmSpot" cx="${spotlightX}" cy="12%" r="60%">
      <stop offset="0%" stop-color="#F6C85E" stop-opacity="0.34"/>
      <stop offset="42%" stop-color="#D99A16" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#D99A16" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="floorGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#0A162B"/>
      <stop offset="100%" stop-color="#040811"/>
    </linearGradient>
    <linearGradient id="walnut" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#6B3F22"/>
      <stop offset="45%" stop-color="#4A2914"/>
      <stop offset="100%" stop-color="#2D1709"/>
    </linearGradient>
    <linearGradient id="teak" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#8A572E"/>
      <stop offset="50%" stop-color="#61391A"/>
      <stop offset="100%" stop-color="#3B200D"/>
    </linearGradient>
    <linearGradient id="slatePvc" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#CBD5E1"/>
      <stop offset="45%" stop-color="#94A3B8"/>
      <stop offset="100%" stop-color="#475569"/>
    </linearGradient>
    <linearGradient id="charcoalPanel" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#263449"/>
      <stop offset="50%" stop-color="#172234"/>
      <stop offset="100%" stop-color="#0D1422"/>
    </linearGradient>
    <linearGradient id="brass" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FCE08B"/>
      <stop offset="45%" stop-color="#D99A16"/>
      <stop offset="100%" stop-color="#8E5F07"/>
    </linearGradient>
    <linearGradient id="glassTint" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#60A5FA" stop-opacity="0.28"/>
      <stop offset="50%" stop-color="#1E3A5F" stop-opacity="0.48"/>
      <stop offset="100%" stop-color="#0B1930" stop-opacity="0.72"/>
    </linearGradient>
    <linearGradient id="amberSheet" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#F6C85E" stop-opacity="0.75"/>
      <stop offset="50%" stop-color="#C67E12" stop-opacity="0.58"/>
      <stop offset="100%" stop-color="#5B3607" stop-opacity="0.78"/>
    </linearGradient>
    <filter id="softShadow" x="-15%" y="-10%" width="130%" height="130%">
      <feDropShadow dx="0" dy="18" stdDeviation="18" flood-color="#000000" flood-opacity="0.65"/>
    </filter>
    <filter id="ledGlow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="8" result="blur"/>
      <feMerge>
        <feMergeNode in="blur"/>
        <feMergeNode in="SourceGraphic"/>
      </feMerge>
    </filter>
  </defs>

  <rect width="1200" height="840" fill="url(#wallBg)"/>
  <rect width="1200" height="840" fill="url(#warmSpot)"/>
  <polygon points="0,680 1200,680 1200,840 0,840" fill="url(#floorGrad)"/>
  <line x1="0" y1="680" x2="1200" y2="680" stroke="#F2B52B" stroke-opacity="0.22" stroke-width="1.5"/>

  ${sceneBody}

  <rect width="1200" height="840" fill="none" stroke="#D99A16" stroke-opacity="0.12" stroke-width="2"/>
</svg>`;
  return encodeSvgDataUri(svg);
}

const ARCHITECTURAL_SCENES: Record<string, string[]> = {
  'fiber-doors': [
    renderShowroomScene(
      `<g filter="url(#softShadow)">
        <rect x="410" y="95" width="380" height="585" fill="#111D33" stroke="url(#brass)" stroke-width="2"/>
        <rect x="430" y="115" width="340" height="565" fill="url(#walnut)"/>
        <rect x="475" y="160" width="250" height="205" rx="3" fill="#3B200F" stroke="#8E5F07" stroke-width="2"/>
        <rect x="492" y="177" width="216" height="171" fill="#4E2B15" stroke="#D99A16" stroke-opacity="0.35" stroke-width="1"/>
        <rect x="475" y="405" width="250" height="220" rx="3" fill="#3B200F" stroke="#8E5F07" stroke-width="2"/>
        <rect x="492" y="422" width="216" height="186" fill="#4E2B15" stroke="#D99A16" stroke-opacity="0.35" stroke-width="1"/>
        <rect x="730" y="345" width="12" height="125" rx="6" fill="url(#brass)"/>
      </g>
      <ellipse cx="600" cy="692" rx="220" ry="14" fill="#F2B52B" fill-opacity="0.16" filter="url(#ledGlow)"/>`,
      '50%'
    ),
    renderShowroomScene(
      `<g filter="url(#softShadow)">
        <rect x="315" y="105" width="570" height="575" fill="#121F36" stroke="url(#brass)" stroke-width="2"/>
        <rect x="336" y="126" width="260" height="554" fill="url(#walnut)"/>
        <rect x="604" y="126" width="260" height="554" fill="url(#walnut)"/>
        <line x1="600" y1="126" x2="600" y2="680" stroke="#050B16" stroke-width="4"/>
        <rect x="392" y="180" width="148" height="440" fill="none" stroke="url(#brass)" stroke-width="2.5"/>
        <rect x="660" y="180" width="148" height="440" fill="none" stroke="url(#brass)" stroke-width="2.5"/>
        <rect x="562" y="310" width="12" height="170" rx="6" fill="url(#brass)"/>
        <rect x="626" y="310" width="12" height="170" rx="6" fill="url(#brass)"/>
      </g>`,
      '50%'
    ),
    renderShowroomScene(
      `<g filter="url(#softShadow)">
        <rect x="405" y="100" width="390" height="580" fill="#14233C"/>
        <rect x="425" y="120" width="350" height="560" fill="url(#charcoalPanel)" stroke="url(#brass)" stroke-width="1.5"/>
        <rect x="468" y="168" width="264" height="464" fill="#101B2D" stroke="#D99A16" stroke-opacity="0.45" stroke-width="1.5"/>
        <line x1="468" y1="284" x2="732" y2="284" stroke="url(#brass)" stroke-width="2"/>
        <line x1="468" y1="400" x2="732" y2="400" stroke="url(#brass)" stroke-width="2"/>
        <line x1="468" y1="516" x2="732" y2="516" stroke="url(#brass)" stroke-width="2"/>
        <rect x="742" y="355" width="11" height="95" rx="5" fill="url(#brass)"/>
      </g>`,
      '46%'
    ),
  ],
  'pvc-doors': [
    renderShowroomScene(
      `<g filter="url(#softShadow)">
        <rect x="415" y="100" width="370" height="580" fill="#1E293B"/>
        <rect x="435" y="120" width="330" height="560" fill="url(#slatePvc)" stroke="#E2E8F0" stroke-opacity="0.45" stroke-width="1.5"/>
        <rect x="480" y="170" width="240" height="135" rx="22" fill="#E2E8F0" fill-opacity="0.22" stroke="#FFFFFF" stroke-opacity="0.45" stroke-width="2"/>
        <line x1="480" y1="360" x2="720" y2="360" stroke="#334155" stroke-width="3"/>
        <line x1="480" y1="415" x2="720" y2="415" stroke="#334155" stroke-width="3"/>
        <line x1="480" y1="470" x2="720" y2="470" stroke="#334155" stroke-width="3"/>
        <rect x="726" y="370" width="12" height="72" rx="6" fill="url(#brass)"/>
      </g>`,
      '52%'
    ),
    renderShowroomScene(
      `<g filter="url(#softShadow)">
        <rect x="420" y="105" width="360" height="575" fill="#0F172A" stroke="url(#brass)" stroke-width="1.5"/>
        <rect x="440" y="125" width="320" height="555" fill="url(#charcoalPanel)"/>
        <rect x="495" y="165" width="60" height="475" fill="#1E293B" stroke="#94A3B8" stroke-opacity="0.25"/>
        <rect x="570" y="165" width="60" height="475" fill="#1E293B" stroke="#94A3B8" stroke-opacity="0.25"/>
        <rect x="645" y="165" width="60" height="475" fill="#1E293B" stroke="#94A3B8" stroke-opacity="0.25"/>
        <rect x="726" y="365" width="12" height="76" rx="5" fill="url(#brass)"/>
      </g>`,
      '48%'
    ),
    renderShowroomScene(
      `<g filter="url(#softShadow)">
        <rect x="410" y="100" width="380" height="580" fill="#1E293B"/>
        <rect x="432" y="122" width="336" height="558" fill="#E2E8F0"/>
        <rect x="468" y="165" width="122" height="470" fill="#CBD5E1" stroke="#94A3B8" stroke-width="1.5"/>
        <rect x="610" y="165" width="122" height="470" fill="#CBD5E1" stroke="#94A3B8" stroke-width="1.5"/>
        <rect x="742" y="375" width="10" height="64" rx="5" fill="#1E293B"/>
      </g>`,
      '50%'
    ),
  ],
  'wpc-doors': [
    renderShowroomScene(
      `<g filter="url(#softShadow)">
        <rect x="405" y="95" width="390" height="585" fill="#162238" stroke="url(#brass)" stroke-width="2"/>
        <rect x="427" y="117" width="346" height="563" fill="url(#teak)"/>
        <line x1="485" y1="150" x2="485" y2="645" stroke="url(#brass)" stroke-width="3"/>
        <line x1="510" y1="150" x2="510" y2="645" stroke="url(#brass)" stroke-width="1.5" stroke-opacity="0.7"/>
        <rect x="550" y="210" width="165" height="330" fill="#4A2A12" stroke="#8E5F07" stroke-width="1.5"/>
        <rect x="734" y="310" width="13" height="165" rx="6" fill="url(#brass)"/>
      </g>`,
      '50%'
    ),
    renderShowroomScene(
      `<g filter="url(#softShadow)">
        <rect x="330" y="110" width="250" height="570" fill="url(#teak)" stroke="url(#brass)" stroke-width="1.5"/>
        <rect x="620" y="110" width="250" height="570" fill="url(#teak)" stroke="url(#brass)" stroke-width="1.5"/>
        <g stroke="#2B1508" stroke-width="3">
          <line x1="365" y1="145" x2="365" y2="645"/>
          <line x1="395" y1="145" x2="395" y2="645"/>
          <line x1="425" y1="145" x2="425" y2="645"/>
          <line x1="655" y1="145" x2="655" y2="645"/>
          <line x1="685" y1="145" x2="685" y2="645"/>
          <line x1="715" y1="145" x2="715" y2="645"/>
        </g>
        <rect x="545" y="355" width="10" height="85" rx="5" fill="url(#brass)"/>
        <rect x="835" y="355" width="10" height="85" rx="5" fill="url(#brass)"/>
      </g>`,
      '50%'
    ),
    renderShowroomScene(
      `<g filter="url(#softShadow)">
        <rect x="415" y="100" width="370" height="580" fill="url(#walnut)" stroke="url(#brass)" stroke-width="2"/>
        <polygon points="455,155 745,305 745,320 455,170" fill="url(#brass)" fill-opacity="0.85"/>
        <polygon points="455,345 745,495 745,510 455,360" fill="url(#brass)" fill-opacity="0.85"/>
        <rect x="745" y="365" width="12" height="90" rx="6" fill="url(#brass)"/>
      </g>`,
      '54%'
    ),
  ],
  'door-frames': [
    renderShowroomScene(
      `<g filter="url(#softShadow)">
        <rect x="330" y="95" width="540" height="585" fill="#0A1324"/>
        <path d="M365,680 L365,115 L835,115 L835,680 L768,680 L768,182 L432,182 L432,680 Z" fill="url(#walnut)" stroke="url(#brass)" stroke-width="2.5"/>
        <path d="M392,680 L392,142 L808,142 L808,680" fill="none" stroke="#F2B52B" stroke-opacity="0.45" stroke-width="1.5"/>
        <rect x="432" y="182" width="336" height="498" fill="#060D1A"/>
      </g>`,
      '50%'
    ),
    renderShowroomScene(
      `<g filter="url(#softShadow)">
        <path d="M295,680 L295,125 L555,125 L555,680 L505,680 L505,175 L345,175 L345,680 Z" fill="url(#charcoalPanel)" stroke="url(#brass)" stroke-width="2"/>
        <path d="M645,680 L645,125 L905,125 L905,680 L855,680 L855,175 L695,175 L695,680 Z" fill="url(#teak)" stroke="url(#brass)" stroke-width="2"/>
      </g>`,
      '50%'
    ),
    renderShowroomScene(
      `<g filter="url(#softShadow)">
        <polygon points="340,120 820,120 820,250 470,250 470,630 340,630" fill="url(#walnut)" stroke="url(#brass)" stroke-width="2.5"/>
        <polyline points="385,630 385,165 820,165" fill="none" stroke="#F2B52B" stroke-opacity="0.55" stroke-width="2"/>
        <polyline points="428,630 428,208 820,208" fill="none" stroke="#D99A16" stroke-opacity="0.4" stroke-width="1.5"/>
      </g>`,
      '45%'
    ),
  ],
  'kitchen-cabinets': [
    renderShowroomScene(
      `<g filter="url(#softShadow)">
        <!-- Upper Glossy UV Cabinets -->
        <rect x="190" y="110" width="820" height="190" rx="4" fill="url(#charcoalPanel)" stroke="url(#brass)" stroke-width="1.8"/>
        <line x1="395" y1="110" x2="395" y2="300" stroke="#050B16" stroke-width="3"/>
        <line x1="600" y1="110" x2="600" y2="300" stroke="#050B16" stroke-width="3"/>
        <line x1="805" y1="110" x2="805" y2="300" stroke="#050B16" stroke-width="3"/>
        <!-- Warm Under-Cabinet LED Strip -->
        <rect x="195" y="302" width="810" height="5" fill="#F2B52B" filter="url(#ledGlow)"/>
        <!-- Backsplash & Stone Countertop -->
        <rect x="190" y="308" width="820" height="115" fill="#101D33"/>
        <rect x="176" y="423" width="848" height="20" rx="3" fill="#E2E8F0"/>
        <!-- Lower MDF / PVC Lamination Units -->
        <rect x="190" y="443" width="820" height="237" fill="url(#walnut)" stroke="url(#brass)" stroke-width="1.5"/>
        <line x1="463" y1="443" x2="463" y2="680" stroke="#050B16" stroke-width="3"/>
        <line x1="736" y1="443" x2="736" y2="680" stroke="#050B16" stroke-width="3"/>
        <line x1="463" y1="522" x2="736" y2="522" stroke="#050B16" stroke-width="2.5"/>
        <line x1="463" y1="600" x2="736" y2="600" stroke="#050B16" stroke-width="2.5"/>
      </g>`,
      '50%'
    ),
    renderShowroomScene(
      `<g filter="url(#softShadow)">
        <rect x="200" y="120" width="215" height="560" fill="url(#teak)" stroke="url(#brass)" stroke-width="1.8"/>
        <rect x="435" y="120" width="565" height="175" fill="url(#slatePvc)"/>
        <rect x="435" y="297" width="565" height="4" fill="#F2B52B" filter="url(#ledGlow)"/>
        <rect x="425" y="425" width="585" height="18" fill="#F8FAFC"/>
        <rect x="435" y="443" width="565" height="237" fill="url(#charcoalPanel)" stroke="url(#brass)" stroke-width="1.5"/>
        <line x1="623" y1="443" x2="623" y2="680" stroke="#050B16" stroke-width="3"/>
        <line x1="811" y1="443" x2="811" y2="680" stroke="#050B16" stroke-width="3"/>
      </g>`,
      '55%'
    ),
    renderShowroomScene(
      `<g filter="url(#softShadow)">
        <rect x="235" y="155" width="220" height="470" rx="8" fill="#1D2D49" stroke="url(#brass)" stroke-width="2"/>
        <rect x="490" y="155" width="220" height="470" rx="8" fill="url(#slatePvc)" stroke="url(#brass)" stroke-width="2"/>
        <rect x="745" y="155" width="220" height="470" rx="8" fill="url(#walnut)" stroke="url(#brass)" stroke-width="2"/>
        <rect x="255" y="185" width="180" height="410" fill="none" stroke="#FFFFFF" stroke-opacity="0.22"/>
        <rect x="510" y="185" width="180" height="410" fill="none" stroke="#050B16" stroke-opacity="0.2"/>
        <rect x="765" y="185" width="180" height="410" fill="none" stroke="#F2B52B" stroke-opacity="0.35"/>
      </g>`,
      '50%'
    ),
  ],
  'fiber-sheets': [
    renderShowroomScene(
      `<g filter="url(#softShadow)">
        <path d="M180,210 Q265,165 350,210 T520,210 T690,210 T860,210 T1030,210 L1030,540 Q945,495 860,540 T690,540 T520,540 T350,540 T180,540 Z" fill="url(#amberSheet)" stroke="url(#brass)" stroke-width="2"/>
        <g stroke="#FCE08B" stroke-opacity="0.35" stroke-width="2">
          <line x1="265" y1="188" x2="265" y2="518"/>
          <line x1="435" y1="188" x2="435" y2="518"/>
          <line x1="605" y1="188" x2="605" y2="518"/>
          <line x1="775" y1="188" x2="775" y2="518"/>
          <line x1="945" y1="188" x2="945" y2="518"/>
        </g>
      </g>`,
      '50%'
    ),
    renderShowroomScene(
      `<g filter="url(#softShadow)">
        <rect x="220" y="170" width="520" height="360" rx="8" fill="url(#glassTint)" stroke="url(#brass)" stroke-width="2"/>
        <rect x="340" y="230" width="520" height="360" rx="8" fill="url(#amberSheet)" stroke="url(#brass)" stroke-width="2"/>
        <rect x="460" y="290" width="520" height="350" rx="8" fill="url(#charcoalPanel)" fill-opacity="0.88" stroke="url(#brass)" stroke-width="2"/>
      </g>`,
      '55%'
    ),
    renderShowroomScene(
      `<g filter="url(#softShadow)">
        <polygon points="180,480 390,170 1020,170 810,480" fill="url(#amberSheet)" stroke="url(#brass)" stroke-width="2.5"/>
        <line x1="285" y1="325" x2="915" y2="325" stroke="#0A1E3D" stroke-width="4"/>
        <line x1="560" y1="170" x2="350" y2="480" stroke="#0A1E3D" stroke-width="3"/>
        <line x1="780" y1="170" x2="570" y2="480" stroke="#0A1E3D" stroke-width="3"/>
      </g>`,
      '52%'
    ),
  ],
  'car-parking-sheds': [
    renderShowroomScene(
      `<g filter="url(#softShadow)">
        <path d="M180,295 Q590,145 1020,270 L1020,315 Q590,190 180,335 Z" fill="url(#charcoalPanel)" stroke="url(#brass)" stroke-width="2.5"/>
        <path d="M210,300 Q590,162 990,275" fill="none" stroke="#F2B52B" stroke-opacity="0.45" stroke-width="3"/>
        <rect x="285" y="318" width="24" height="362" fill="#1A2942" stroke="url(#brass)" stroke-width="1.5"/>
        <rect x="865" y="290" width="24" height="390" fill="#1A2942" stroke="url(#brass)" stroke-width="1.5"/>
        <line x1="297" y1="385" x2="435" y2="275" stroke="url(#brass)" stroke-width="3"/>
        <line x1="877" y1="360" x2="735" y2="255" stroke="url(#brass)" stroke-width="3"/>
      </g>`,
      '50%'
    ),
    renderShowroomScene(
      `<g filter="url(#softShadow)">
        <polygon points="170,290 1030,175 1030,232 170,348" fill="url(#amberSheet)" stroke="url(#brass)" stroke-width="2.5"/>
        <rect x="300" y="330" width="26" height="350" fill="url(#charcoalPanel)" stroke="url(#brass)" stroke-width="1.5"/>
        <rect x="875" y="252" width="26" height="428" fill="url(#charcoalPanel)" stroke="url(#brass)" stroke-width="1.5"/>
      </g>`,
      '52%'
    ),
    renderShowroomScene(
      `<g filter="url(#softShadow)">
        <path d="M165,345 C395,180 805,180 1035,345 L1035,382 C805,218 395,218 165,382 Z" fill="url(#glassTint)" stroke="url(#brass)" stroke-width="2.5"/>
        <rect x="235" y="348" width="22" height="332" fill="#14223A" stroke="url(#brass)" stroke-width="1.5"/>
        <rect x="943" y="348" width="22" height="332" fill="#14223A" stroke="url(#brass)" stroke-width="1.5"/>
      </g>`,
      '50%'
    ),
  ],
  'window-sheds': [
    renderShowroomScene(
      `<g filter="url(#softShadow)">
        <!-- Building Window Below -->
        <rect x="330" y="345" width="540" height="335" fill="url(#glassTint)" stroke="#334155" stroke-width="4"/>
        <line x1="600" y1="345" x2="600" y2="680" stroke="#1E293B" stroke-width="4"/>
        <line x1="330" y1="512" x2="870" y2="512" stroke="#1E293B" stroke-width="4"/>
        <!-- Sleek Window Awning Canopy Above -->
        <polygon points="300,220 900,220 975,345 225,345" fill="url(#charcoalPanel)" stroke="url(#brass)" stroke-width="2.5"/>
        <line x1="450" y1="220" x2="410" y2="345" stroke="url(#brass)" stroke-width="1.8" stroke-opacity="0.7"/>
        <line x1="600" y1="220" x2="600" y2="345" stroke="url(#brass)" stroke-width="1.8" stroke-opacity="0.7"/>
        <line x1="750" y1="220" x2="790" y2="345" stroke="url(#brass)" stroke-width="1.8" stroke-opacity="0.7"/>
      </g>`,
      '50%'
    ),
    renderShowroomScene(
      `<g filter="url(#softShadow)">
        <rect x="350" y="365" width="500" height="315" fill="url(#glassTint)" stroke="#334155" stroke-width="4"/>
        <path d="M245,355 Q600,175 955,355 L955,388 Q600,210 245,388 Z" fill="url(#amberSheet)" stroke="url(#brass)" stroke-width="2.5"/>
        <rect x="280" y="370" width="16" height="80" fill="#1A2942" stroke="url(#brass)"/>
        <rect x="904" y="370" width="16" height="80" fill="#1A2942" stroke="url(#brass)"/>
      </g>`,
      '50%'
    ),
    renderShowroomScene(
      `<g filter="url(#softShadow)">
        <rect x="340" y="360" width="520" height="320" fill="url(#glassTint)" stroke="#334155" stroke-width="4"/>
        <polygon points="295,235 905,235 955,360 245,360" fill="url(#charcoalPanel)" stroke="url(#brass)" stroke-width="2.5"/>
        <polygon points="295,360 355,360 355,465" fill="#14223A" stroke="url(#brass)" stroke-width="1.8"/>
        <polygon points="905,360 845,360 845,465" fill="#14223A" stroke="url(#brass)" stroke-width="1.8"/>
      </g>`,
      '50%'
    ),
  ],
};

function formatImageCaption(productName: string, filename: string, index: number): string {
  const base = filename.replace(/\.[^.]+$/, '').toLowerCase();
  if (base.includes('uv-pvc')) return `${productName} — UV & PVC Options`;
  if (base.includes('mdf-lamination')) return `${productName} — MDF Lamination Options`;
  return `${productName} — View ${index + 1}`;
}

export function resolveCategoryMedia(
  slug: string,
  name: string,
  subtitle: string
): ProductMediaItem[] {
  const customAssets = findCategoryImages(slug);

  if (customAssets.length > 0) {
    return customAssets.map((file, idx) => ({
      src: file.url,
      alt: formatImageCaption(name, file.filename, idx),
      caption: formatImageCaption(name, file.filename, idx),
      isCustomAsset: true,
    }));
  }

  const scenes = ARCHITECTURAL_SCENES[slug] ?? ARCHITECTURAL_SCENES['fiber-doors'];
  const captions = [
    `${name} — ${subtitle}`,
    `${name} — Architectural Detail`,
    `${name} — Studio Profile`,
  ];

  return scenes.map((src, idx) => ({
    src,
    alt: `${name} — View ${idx + 1}`,
    caption: captions[idx] ?? `${name} — View ${idx + 1}`,
    isCustomAsset: false,
  }));
}
