// [pattern, kind, display label]. A null label keeps the author's heading.
const KINDS = [
  [/^(overview|context)/i, 'context', 'Context'],
  [/^what they expected/i, 'contrast', null],
  [/^(problems|obstacles|what went wrong)/i, 'problems', 'What went wrong'],
  [/^(solutions|fixes|how they)/i, 'fixes', 'How they fixed it'],
  [/^how to respond/i, 'fixes', null], // advice, not a reported fix: never relabel it
  [/^(measured outcomes|outcomes|results)/i, 'outcomes', 'Measured outcomes'],
  [/^playbook steps/i, 'steps', 'Steps to reuse'],
  [/^(key learnings|key takeaways|takeaways)/i, 'takeaways', 'Takeaways'],
  [/^evidence/i, 'evidence', 'Evidence'],
  [/^sources?$/i, 'source', 'Source'],
];
const text = (n) => n.value ?? (n.children ?? []).map(text).join('');

/** Raw HTML in third-party-derived Markdown is shown as text, never executed. */
export const remarkNoHtml = () => (tree) => {
  const walk = (n) => { if (n.type === 'html') n.type = 'text'; n.children?.forEach(walk); };
  walk(tree);
};

/** ../entries/x.md, ../stories/x.md, /stories/x.md -> /stories/x (same for playbooks). */
export const remarkSiteLinks = () => (tree) => {
  const walk = (n) => {
    if (n.type === 'link') {
      n.url = n.url
        .replace(/^(?:\.\.?\/)*\/?(?:entries|stories)\/([^/#?]+?)(?:\.md)?(#.*)?$/, '/stories/$1$2')
        .replace(/^(?:\.\.?\/)*\/?playbooks\/([^/#?]+?)(?:\.md)?(#.*)?$/, '/playbooks/$1$2')
        .replace(/^(?:\.\.?\/)*\/?templates\/([^/#?]+?)(?:\.md)?(#.*)?$/, '/templates/$1$2');
      if (!/^(https?:\/\/|\/|#)/.test(n.url)) n.url = '#';
    }
    n.children?.forEach(walk);
  };
  walk(tree);
};

/** Drops the body H1. For stories, wraps each H2 block in <section data-kind> and renames the heading. */
export const rehypeSections = () => (tree, file) => {
  const isStory = /[\\/]content[\\/]stories[\\/]/.test(file.path ?? file.history?.[0] ?? '');
  const nodes = tree.children.filter((n) => n.tagName !== 'h1');
  if (!isStory) { tree.children = nodes; return; }
  const out = []; let section = null;
  for (const n of nodes) {
    if (n.tagName === 'h2') {
      const title = text(n).trim();
      const [, kind, label] = KINDS.find(([re]) => re.test(title)) ?? [null, 'other', title];
      section = { type: 'element', tagName: 'section', properties: { dataKind: kind }, children: [] };
      if (kind !== 'contrast') out.push(section); // rendered by StoryContrast instead
      if (label) n.children = [{ type: 'text', value: label }];
    }
    (section ? section.children : out).push(n);
  }
  tree.children = out;
};

/* ---- Additions to the file above (section 4.5, last paragraph). ---- */

const visit = (n, fn) => { fn(n); n.children?.forEach((c) => visit(c, fn)); };

/** Wraps every table in a focusable scroll container so it never widens the page. */
export const rehypeTables = () => (tree) => {
  let count = 0;
  const wrap = (parent) => {
    if (!parent.children) return;
    parent.children = parent.children.map((n) => {
      if (n.tagName !== 'table') { wrap(n); return n; }
      count += 1;
      return {
        type: 'element', tagName: 'div',
        properties: { className: ['table-scroll'], role: 'region', tabIndex: 0, ariaLabel: `Table ${count}` },
        children: [n],
      };
    });
  };
  wrap(tree);
};

/**
 * Second line of defence after remarkSiteLinks, which only sees inline links.
 * Reference-style links, autolinks, and images reach HTML through other node types,
 * so every href and src is checked again here. Outside links never pass a referrer.
 */
export const rehypeSafeLinks = () => (tree) => {
  visit(tree, (n) => {
    if (n.type !== 'element') return;
    if (n.tagName === 'a' && typeof n.properties?.href === 'string') {
      const href = n.properties.href;
      if (!/^(https?:\/\/|\/|#)/i.test(href)) n.properties.href = '#';
      else if (/^https?:\/\//i.test(href)) n.properties.rel = ['noopener', 'noreferrer'];
    }
    if (n.tagName === 'img' && typeof n.properties?.src === 'string') {
      if (!/^https:\/\//i.test(n.properties.src)) {
        n.tagName = 'span';
        n.children = [{ type: 'text', value: String(n.properties.alt ?? '') }];
        n.properties = {};
      } else {
        n.properties.loading = 'lazy';
        n.properties.referrerPolicy = 'no-referrer';
      }
    }
  });
};
