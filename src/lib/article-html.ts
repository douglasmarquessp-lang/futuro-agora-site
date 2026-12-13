import sanitizeHtml from 'sanitize-html';

const siteHosts = new Set(['futuroagora.tech', 'www.futuroagora.tech']);
const dimensions = /^(?:0|[0-9]+(?:\.[0-9]+)?(?:px|%|em|rem|vw|vh))$/;
const spacing = /^(?:auto|0|[0-9]+(?:\.[0-9]+)?(?:px|%|em|rem))(?:\s+(?:auto|0|[0-9]+(?:\.[0-9]+)?(?:px|%|em|rem))){0,3}$/;
const color = /^(?:#[\da-f]{3,8}|[a-z]+|rgba?\([\d.,%\s]+\)|var\(--[a-z-]+\))$/i;

export function sanitizeArticleHtml(html: string) {
  return sanitizeHtml(html, {
    allowedTags: [...sanitizeHtml.defaults.allowedTags, 'img', 'del', 'ins', 'mark', 'sup', 'sub', 'details', 'summary', 'iframe', 'u'],
    allowedAttributes: {
      '*': ['class', 'style', 'lang', 'dir', 'title'],
      a: ['href', 'target', 'rel'],
      img: ['src', 'width', 'height', 'alt', 'loading', 'decoding'],
      iframe: ['src', 'width', 'height', 'loading', 'allowfullscreen', 'sandbox', 'referrerpolicy'],
      ol: ['start', 'reversed', 'type'],
      td: ['colspan', 'rowspan'],
      th: ['scope', 'colspan', 'rowspan'],
    },
    allowedStyles: {
      '*': {
        color: [color], 'background-color': [color],
        'text-align': [/^(left|center|right|justify|start|end)$/],
        'font-weight': [/^(normal|bold|[1-9]00)$/],
        'font-style': [/^(normal|italic|oblique)$/],
        'font-size': [dimensions],
        width: [dimensions, /^auto$/], 'max-width': [dimensions], height: [dimensions, /^auto$/],
        margin: [spacing], padding: [spacing], 'margin-top': [spacing], 'margin-bottom': [spacing],
        'border-radius': [spacing],
        display: [/^(block|inline|inline-block)$/],
      },
    },
    allowedSchemes: ['http', 'https', 'mailto', 'tel'],
    allowedSchemesByTag: { img: ['http', 'https'], iframe: ['https'] },
    allowProtocolRelative: false,
    allowedIframeHostnames: ['www.youtube.com', 'www.youtube-nocookie.com', 'player.vimeo.com'],
    allowIframeRelativeUrls: false,
    transformTags: {
      h1: 'h2',
      img: (tagName, attribs) => ({ tagName, attribs: { loading: 'lazy', decoding: 'async', ...attribs } }),
      a(tagName, attribs) {
        try {
          const url = new URL(attribs.href);
          if (['http:', 'https:'].includes(url.protocol) && !siteHosts.has(url.hostname)) {
            attribs.target = '_blank';
          }
        } catch {
          // Links relativos podem ser internos ou âncoras da matéria.
        }
        if (attribs.target && attribs.target !== '_self') {
          attribs.target = '_blank';
          attribs.rel = [...new Set([...(attribs.rel || '').split(/\s+/).filter(Boolean), 'noopener', 'noreferrer'])].join(' ');
        }
        return { tagName, attribs };
      },
      iframe(tagName, attribs) {
        return { tagName, attribs: {
          ...attribs,
          sandbox: 'allow-scripts allow-same-origin allow-presentation',
          referrerpolicy: 'strict-origin-when-cross-origin',
        } };
      },
    },
    exclusiveFilter: (frame) => frame.tag === 'iframe' && !frame.attribs.src,
  });
}
