import { existsSync } from 'node:fs';
import type { CollectionEntry } from 'astro:content';

type Material = CollectionEntry<'materials'>;

/**
 * Pictures that belong in the image archive: photographs and certificates.
 * Scans of books, journals and newspapers stay with their records only.
 * A new photograph needs its file-name prefix listed here.
 */
export const IN_GALLERY = '/(family|martyr|qingzhi|nanshan|ma-donglin|prison|reburial|yalan)-[^/]*$';
const inGallery = new RegExp(IN_GALLERY);

export interface ArchiveImage {
  src: string;
  caption: string;
}

/** The light display copy of a large scan (scripts/make-previews.py), or the picture itself. */
export function previewOf(src: string) {
  const preview = src.replace('/images/materials/', '/images/materials/previews/');
  return existsSync(`public${preview}`) ? preview : src;
}

export const imageAnchor = (src: string) => `img-${src.split('/').pop()!.replace(/\.[a-z]+$/i, '')}`;

/** Every picture a record shows in full (thumbnails that point elsewhere are not counted). */
export function imagesIn(entry: Material): ArchiveImage[] {
  const found = [...(entry.body ?? '').matchAll(/data-zoom-src="([^"]+)"(?:\s+data-zoom-caption="([^"]*)")?/g)].map(
    (m) => ({ src: m[1], caption: m[2] || entry.data.title })
  );
  if (entry.data.image) found.unshift({ src: entry.data.image, caption: entry.data.imageCaption ?? entry.data.title });
  return found;
}

/** All pictures on the site, grouped under the record that shows each one. */
export function imageGroups(entries: Material[]) {
  const seen = new Set<string>();
  return [...entries]
    .sort((a, b) => a.data.archiveId.localeCompare(b.data.archiveId))
    .map((entry) => ({
      entry,
      images: imagesIn(entry).filter((image) => inGallery.test(image.src) && !seen.has(image.src) && !!seen.add(image.src)),
    }))
    .filter((group) => group.images.length > 0);
}

/** Pictures that belong to no record: the two portraits shown on the homepage. */
export const PORTRAITS = [
  {
    src: '/images/ma-donglin-original.jpg',
    caption: { zh: '马东林肖像（公开网络黑白照片）', en: 'Portrait of Ma Donglin (black-and-white photograph circulating online)' },
    origin: { zh: '搜狐公开文章历史照片（2021-07-10）', en: 'Historical photograph in a public Sohu article (2021-07-10)' },
  },
  {
    src: '/images/ma-donglin-portrait-color.jpg',
    caption: { zh: '马东林肖像（数字化上色版）', en: 'Portrait of Ma Donglin (digital colorization)' },
    origin: { zh: '搜狐公开文章历史照片（2021-07-10）及数字化上色处理', en: 'Historical photograph in a public Sohu article (2021-07-10), digitally colorized' },
  },
];
