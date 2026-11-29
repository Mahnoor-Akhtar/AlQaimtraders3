import { PRODUCT_CATALOGUE } from './products';

export interface NavItem {
  id: string;
  label: string;
  href: string;
  hasDropdown?: boolean;
}

export interface ProductDropdownItem {
  slug: string;
  label: string;
  description: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', href: '/' },
  { id: 'about', label: 'About Us', href: '/#about' },
  { id: 'products', label: 'Our Products', href: '/products', hasDropdown: true },
  { id: 'why-us', label: 'Why Us', href: '/#why-us' },
  { id: 'gallery', label: 'Gallery', href: '/#gallery' },
  { id: 'contact', label: 'Contact Us', href: '/#contact' },
];

export const PRODUCT_DROPDOWN_ITEMS: ProductDropdownItem[] = PRODUCT_CATALOGUE.map(
  (category) => ({
    slug: category.slug,
    label: category.name,
    description: category.subLabel ?? category.shortDescription,
  })
);
