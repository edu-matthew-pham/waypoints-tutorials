// Static metadata for publicly shared Tutorials pages. Keep the page's own URL, title and summary;
// a site-wide preview image avoids creating hundreds of lesson thumbnails or recording new clips.
import { esc } from './lesson-view.mjs';

export const PREVIEW_PATH = 'share-preview.jpg';
const SITE = 'https://tutorials.learningwaypoints.com/';
const DEFAULT_DESCRIPTION = 'Short browser-based lessons and teacher guides from Learning Waypoints.';

export function shareMetadata(html, { path, title, summary }) {
  const url = new URL(path ? path.replace(/\/$/, '') + '/' : '', SITE).href;
  const name = esc(title);
  const description = esc(String(summary || DEFAULT_DESCRIPTION).replace(/\s+/g, ' ').trim() || DEFAULT_DESCRIPTION);
  const image = SITE + PREVIEW_PATH;
  const tags = [
    `<meta name="description" content="${description}">`,
    '<meta property="og:type" content="website">',
    '<meta property="og:site_name" content="Learning Waypoints Tutorials">',
    `<meta property="og:title" content="${name}">`,
    `<meta property="og:description" content="${description}">`,
    `<meta property="og:url" content="${esc(url)}">`,
    `<meta property="og:image" content="${image}">`,
    '<meta property="og:image:width" content="1200">',
    '<meta property="og:image:height" content="630">',
    '<meta property="og:image:alt" content="Learning Waypoints Tutorials home page">',
    '<meta name="twitter:card" content="summary_large_image">',
    `<meta name="twitter:title" content="${name}">`,
    `<meta name="twitter:description" content="${description}">`,
    `<meta name="twitter:image" content="${image}">`,
  ];
  return html.replace('<title>', tags.join('\n') + '\n<title>');
}
