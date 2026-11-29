import { resolveCategoryMedia, type ProductMediaItem } from '../utils/productVisuals';

export interface ProductCategoryItem {
  slug: string;
  name: string;
  uppercaseName: string;
  supportingHeading: string;
  subLabel?: string;
  shortDescription: string;
  description: string;
  features: string[];
  applications: string[];
  availableOptions: string[];
  relatedSlugs: [string, string, string];
  whatsappMessage: string;
  getImages: () => ProductMediaItem[];
}

function createWhatsAppEnquiryMessage(name: string, extraClause?: string): string {
  const subject = extraClause ? `${name}, ${extraClause}` : name;
  return [
    'Hello Al Qaim Traders,',
    '',
    `I am interested in your ${subject}.`,
    '',
    'I would like to get more details and discuss my requirements.',
    '',
    'Thank you.',
  ].join('\n');
}

export const PRODUCT_CATALOGUE: ProductCategoryItem[] = [
  {
    slug: 'fiber-doors',
    name: 'Fiber Doors',
    uppercaseName: 'FIBER DOORS',
    supportingHeading: 'Premium Fiber Doors for Modern Spaces',
    shortDescription:
      'Architectural fiber doors engineered for enduring visual presence and dependable daily performance.',
    description:
      'Al Qaim Traders offers fiber doors crafted to bring refined modern styling and lasting durability to residential and commercial interiors and entrances.',
    features: [
      'Clean architectural styling suited to contemporary spaces',
      'Built for everyday durability and reliable operation',
      'Smooth surface presentation with refined panel detailing',
      'Available through consultation for project-specific sizing',
    ],
    applications: [
      'Residential Homes & Apartments',
      'Interior Rooms & Suites',
      'Commercial Offices',
      'Modern Renovation Projects',
    ],
    availableOptions: [
      'Contact for Details on Designs & Sizing',
      'Project Consultation Available',
    ],
    relatedSlugs: ['pvc-doors', 'wpc-doors', 'door-frames'],
    whatsappMessage: createWhatsAppEnquiryMessage('Fiber Doors'),
    getImages: () =>
      resolveCategoryMedia(
        'fiber-doors',
        'Fiber Doors',
        'Premium Fiber Doors for Modern Spaces'
      ),
  },
  {
    slug: 'pvc-doors',
    name: 'PVC Doors',
    uppercaseName: 'PVC DOORS',
    supportingHeading: 'Modern PVC Doors Designed for Practical Elegance',
    shortDescription:
      'Clean-lined PVC door solutions suited to moisture-prone zones and modern residential interiors.',
    description:
      'Our PVC Doors provide a neat, low-maintenance architectural finish designed for everyday residential and commercial spaces requiring dependable performance.',
    features: [
      'Clean modern aesthetics with crisp surface lines',
      'Low-maintenance finish for everyday use',
      'Well-suited for utility and high-humidity areas',
      'Consistent factory-finished appearance',
    ],
    applications: [
      'Bathrooms & Wash Areas',
      'Utility & Service Rooms',
      'Apartments & Residences',
      'Commercial Facilities',
    ],
    availableOptions: [
      'Contact for Details on Profiles & Finishes',
      'Project Consultation Available',
    ],
    relatedSlugs: ['fiber-doors', 'wpc-doors', 'door-frames'],
    whatsappMessage: createWhatsAppEnquiryMessage('PVC Doors'),
    getImages: () =>
      resolveCategoryMedia(
        'pvc-doors',
        'PVC Doors',
        'Modern PVC Doors Designed for Practical Elegance'
      ),
  },
  {
    slug: 'wpc-doors',
    name: 'WPC Doors',
    uppercaseName: 'WPC DOORS',
    supportingHeading: 'Architectural WPC Doors Blending Warmth & Resilience',
    shortDescription:
      'Wood-plastic composite doors offering refined timber character alongside modern structural reliability.',
    description:
      'Designed for discerning modern interiors, WPC Doors from Al Qaim Traders combine an authentic architectural look with dependable stability.',
    features: [
      'Balanced wood-inspired aesthetic and modern engineering',
      'Clean architectural surface detailing',
      'Suitable for coordinated interior and room transitions',
      'Guided specification support from our team',
    ],
    applications: [
      'Bedrooms & Living Spaces',
      'Executive Offices',
      'Hospitality Suites',
      'Residential Developments',
    ],
    availableOptions: [
      'Contact for Details on Designs & Dimensions',
      'Project Consultation Available',
    ],
    relatedSlugs: ['fiber-doors', 'pvc-doors', 'door-frames'],
    whatsappMessage: createWhatsAppEnquiryMessage('WPC Doors'),
    getImages: () =>
      resolveCategoryMedia(
        'wpc-doors',
        'WPC Doors',
        'Architectural WPC Doors Blending Warmth & Resilience'
      ),
  },
  {
    slug: 'door-frames',
    name: 'Door Frames',
    uppercaseName: 'DOOR FRAMES',
    supportingHeading: 'Precision Door Frames for Seamless Doorway Alignment',
    shortDescription:
      'Structurally sound door frames crafted for clean perimeter lines and dependable door pairing.',
    description:
      'Door Frames by Al Qaim Traders establish the clean architectural border required for smooth door alignment, balanced reveals, and lasting installation quality.',
    features: [
      'Clean architectural frame profiles',
      'Designed to pair smoothly with our door collections',
      'Reliable structural alignment for long-term use',
      'Project-ready guidance for site measurements',
    ],
    applications: [
      'Main & Interior Doorways',
      'New Residential Construction',
      'Commercial Fit-Outs',
      'Architectural Renovations',
    ],
    availableOptions: [
      'Contact for Details on Profiles & Sizing',
      'Coordinated Door & Frame Consultation',
    ],
    relatedSlugs: ['fiber-doors', 'pvc-doors', 'wpc-doors'],
    whatsappMessage: createWhatsAppEnquiryMessage('Door Frames'),
    getImages: () =>
      resolveCategoryMedia(
        'door-frames',
        'Door Frames',
        'Precision Door Frames for Seamless Doorway Alignment'
      ),
  },
  {
    slug: 'kitchen-cabinets',
    name: 'Kitchen Cabinets',
    uppercaseName: 'KITCHEN CABINETS',
    supportingHeading: 'Refined Kitchen Cabinetry Tailored to Modern Homes',
    subLabel: 'Available in UV, PVC & MDF Lamination',
    shortDescription:
      'Architectural kitchen cabinetry solutions available in UV, PVC & MDF Lamination finishes.',
    description:
      'Al Qaim Traders supplies refined Kitchen Cabinets crafted to elevate contemporary kitchen spaces with clean cabinetry lines and curated surface finishes.',
    features: [
      'Modern architectural cabinetry aesthetic',
      'Clean surface alignment across upper and base units',
      'Curated finish options tailored to interior themes',
      'Dedicated consultation for kitchen layouts',
    ],
    applications: [
      'Modern Residential Kitchens',
      'Apartment & Villa Developments',
      'Pantry & Utility Cabinetry',
      'Interior Remodeling Projects',
    ],
    availableOptions: ['UV', 'PVC', 'MDF Lamination'],
    relatedSlugs: ['wpc-doors', 'pvc-doors', 'fiber-sheets'],
    whatsappMessage: createWhatsAppEnquiryMessage(
      'Kitchen Cabinets',
      'including UV, PVC & MDF Lamination options'
    ),
    getImages: () =>
      resolveCategoryMedia(
        'kitchen-cabinets',
        'Kitchen Cabinets',
        'Available in UV, PVC & MDF Lamination'
      ),
  },
  {
    slug: 'fiber-sheets',
    name: 'Fiber Sheets',
    uppercaseName: 'FIBER SHEETS',
    supportingHeading: 'Versatile Fiber Sheets for Architectural & Outdoor Utility',
    shortDescription:
      'Durable architectural fiber sheets built for roofing, shading canopies, and protective coverings.',
    description:
      'Our Fiber Sheets deliver dependable surface coverage and clean visual presentation for residential, commercial, and outdoor shading applications.',
    features: [
      'Clean ribbed and flat architectural profiles',
      'Designed for dependable outdoor and semi-outdoor coverage',
      'Versatile integration with shed and canopy framing',
      'Project guidance available for coverage requirements',
    ],
    applications: [
      'Roofing & Terrace Coverage',
      'Walkway & Patio Canopies',
      'Car Parking & Window Shed Structures',
      'Commercial & Utility Enclosures',
    ],
    availableOptions: [
      'Contact for Details on Profiles & Coverage',
      'Project Consultation Available',
    ],
    relatedSlugs: ['car-parking-sheds', 'window-sheds', 'fiber-doors'],
    whatsappMessage: createWhatsAppEnquiryMessage('Fiber Sheets'),
    getImages: () =>
      resolveCategoryMedia(
        'fiber-sheets',
        'Fiber Sheets',
        'Versatile Fiber Sheets for Architectural & Outdoor Utility'
      ),
  },
  {
    slug: 'car-parking-sheds',
    name: 'Car Parking Sheds',
    uppercaseName: 'CAR PARKING SHEDS',
    supportingHeading: 'Architectural Car Parking Sheds Built for Outdoor Protection',
    shortDescription:
      'Structured car parking shed solutions combining sleek overhead shelter with dependable outdoor resilience.',
    description:
      'Car Parking Sheds by Al Qaim Traders provide refined, purpose-built shelter for residential driveways, corporate compounds, and commercial parking bays.',
    features: [
      'Clean architectural canopy silhouettes',
      'Designed to shield vehicles from harsh outdoor exposure',
      'Tailored layout consultation for single or multi-bay spaces',
      'Coordinated finish integration with exterior elevations',
    ],
    applications: [
      'Residential Driveways & Courtyards',
      'Corporate Office Parking',
      'Commercial Plazas & Showrooms',
      'Institutional Campuses',
    ],
    availableOptions: [
      'Contact for Details on Bay Layouts & Coverage',
      'Site Requirement Consultation',
    ],
    relatedSlugs: ['window-sheds', 'fiber-sheets', 'door-frames'],
    whatsappMessage: createWhatsAppEnquiryMessage('Car Parking Sheds'),
    getImages: () =>
      resolveCategoryMedia(
        'car-parking-sheds',
        'Car Parking Sheds',
        'Architectural Car Parking Sheds Built for Outdoor Protection'
      ),
  },
  {
    slug: 'window-sheds',
    name: 'Window Sheds',
    uppercaseName: 'WINDOW SHEDS',
    supportingHeading: 'Protective Window Sheds with Clean Exterior Lines',
    shortDescription:
      'Refined exterior window sheds crafted to shield openings while complementing building facades.',
    description:
      'Al Qaim Traders offers architectural Window Sheds designed to protect window openings from sun and rain while maintaining balanced facade aesthetics.',
    features: [
      'Clean architectural canopy profiles for building facades',
      'Reliable overhead protection for exterior window openings',
      'Proportioned styling suited to homes and commercial buildings',
      'Guidance available for custom window widths',
    ],
    applications: [
      'Residential Exterior Windows',
      'Balcony & Veranda Openings',
      'Commercial Building Facades',
      'Side-Elevation Weather Protection',
    ],
    availableOptions: [
      'Contact for Details on Widths & Profiles',
      'Project Consultation Available',
    ],
    relatedSlugs: ['car-parking-sheds', 'fiber-sheets', 'fiber-doors'],
    whatsappMessage: createWhatsAppEnquiryMessage('Window Sheds'),
    getImages: () =>
      resolveCategoryMedia(
        'window-sheds',
        'Window Sheds',
        'Protective Window Sheds with Clean Exterior Lines'
      ),
  },
];

export function getProductBySlug(slug: string): ProductCategoryItem | undefined {
  return PRODUCT_CATALOGUE.find((item) => item.slug === slug);
}

export function getRelatedProducts(item: ProductCategoryItem): ProductCategoryItem[] {
  return item.relatedSlugs
    .map((slug) => getProductBySlug(slug))
    .filter((rel): rel is ProductCategoryItem => Boolean(rel));
}
