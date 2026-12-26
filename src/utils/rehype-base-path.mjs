/**
 * Rehype plugin that prefixes root-relative internal URLs with Astro's `base` path.
 * Handles both HAST element nodes and raw HTML blocks embedded in Markdown files.
 * No-op when `basePath` is `'/'`.
 */
export function rehypeBasePath(basePath = '/') {
  const prefix = basePath === '/' ? '' : basePath.replace(/\/$/, '');

  if (!prefix) {
    return () => {};
  }

  const rewriteUrl = (value) => {
    if (typeof value !== 'string') return value;
    if (!value.startsWith('/') || value.startsWith('//')) return value;
    if (value === prefix || value.startsWith(`${prefix}/`)) return value;
    return `${prefix}${value}`;
  };

  const rewriteRawHtml = (html) =>
    html.replace(
      /(href|src|data-zoom-src|data-portrait-src)="(\/(?!\/)[^"]*)"/g,
      (_match, attr, url) => `${attr}="${rewriteUrl(url)}"`
    );

  const walk = (node) => {
    if (!node || typeof node !== 'object') return;

    if (node.type === 'element' && node.properties) {
      for (const prop of ['href', 'src', 'dataZoomSrc', 'data-zoom-src', 'dataPortraitSrc', 'data-portrait-src']) {
        if (typeof node.properties[prop] === 'string') {
          node.properties[prop] = rewriteUrl(node.properties[prop]);
        }
      }
    } else if (node.type === 'raw' && typeof node.value === 'string') {
      node.value = rewriteRawHtml(node.value);
    }

    if (Array.isArray(node.children)) {
      for (const child of node.children) {
        walk(child);
      }
    }
  };

  return (tree) => {
    walk(tree);
  };
}
