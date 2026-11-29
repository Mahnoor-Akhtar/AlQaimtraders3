// Automatically locates `hero.*`, `logo.*`, and category product images across
// `src/products/`, `src/assets/`, `assets/`, `images/`, and project root regardless of extension.
const discoveredBrandAssets = import.meta.glob<string>(
  [
    '/src/assets/*.{png,jpg,jpeg,webp,svg}',
    '/src/images/*.{png,jpg,jpeg,webp,svg}',
    '/assets/*.{png,jpg,jpeg,webp,svg}',
    '/images/*.{png,jpg,jpeg,webp,svg}',
    '/*.{png,jpg,jpeg,webp,svg}',
  ],
  { eager: true, import: 'default' }
);

const discoveredProductAssets = import.meta.glob<string>(
  [
    '/src/products/**/*.{png,jpg,jpeg,webp,avif}',
    '/src/assets/products/**/*.{png,jpg,jpeg,webp,avif}',
    '/src/images/products/**/*.{png,jpg,jpeg,webp,avif}',
    '/assets/products/**/*.{png,jpg,jpeg,webp,avif}',
    '/images/products/**/*.{png,jpg,jpeg,webp,avif}',
  ],
  { eager: true, import: 'default' }
);

function findAssetByBaseName(targetName: string): string {
  const entries = Object.entries(discoveredBrandAssets);

  const prioritized = [...entries].sort(([pathA], [pathB]) => {
    const score = (p: string) =>
      p.startsWith('/src/assets/') ? 0 : p.startsWith('/images/') || p.startsWith('/assets/') ? 1 : 2;
    return score(pathA) - score(pathB);
  });

  for (const [filePath, assetUrl] of prioritized) {
    const filename = filePath.split('/').pop() ?? '';
    const baseName = filename.replace(/\.[^.]+$/, '').toLowerCase();
    if (baseName === targetName.toLowerCase()) {
      return assetUrl;
    }
  }

  return '';
}

export interface DiscoveredProductFile {
  path: string;
  url: string;
  filename: string;
}

export function findCategoryImages(slug: string): DiscoveredProductFile[] {
  const normalizedSlug = slug.toLowerCase();
  const matches = Object.entries(discoveredProductAssets)
    .filter(([filePath]) => {
      const lower = filePath.toLowerCase();
      return (
        lower.includes(`/src/products/${normalizedSlug}/`) ||
        lower.includes(`/products/${normalizedSlug}/`)
      );
    })
    .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
    .map(([filePath, url]) => ({
      path: filePath,
      url,
      filename: filePath.split('/').pop() ?? '',
    }));

  return matches;
}

export const HERO_IMAGE = findAssetByBaseName('hero');
export const LOGO_IMAGE = findAssetByBaseName('logo');
