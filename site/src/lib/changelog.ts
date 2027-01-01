export interface ChangelogEntry {
  version: string;
  date: string;
  title: string;
  description?: string;
  bodyMarkdown?: string;
}

export function formatReleaseDate(dateIso: string, locale = 'en-US'): string {
  const date = new Date(dateIso);
  if (Number.isNaN(date.getTime())) return dateIso;
  return date.toLocaleDateString(locale, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export function parseChangelogMarkdown(markdown: string): ChangelogEntry[] {
  const lines = markdown.replace(/\r\n/g, '\n').split('\n');
  const releases: ChangelogEntry[] = [];
  const headerRegex = /^##\s+\[([^\]]+)\]\s+-\s+(\d{4}-\d{2}-\d{2})\s*$/;
  let current: { version: string; date: string; bodyLines: string[] } | undefined;

  const flush = () => {
    if (!current) return;
    const body = current.bodyLines.join('\n').trim();
    const title =
      body
        .split('\n')
        .find((l) => l.startsWith('### '))
        ?.replace(/^###\s+/, '')
        .trim() || 'Release Notes';
    releases.push({ version: current.version, date: current.date, title, bodyMarkdown: body });
    current = undefined;
  };

  for (const line of lines) {
    const match = line.match(headerRegex);
    if (match) {
      flush();
      current = { version: match[1] ?? '', date: match[2] ?? '', bodyLines: [] };
      continue;
    }
    if (!current) continue;
    current.bodyLines.push(line);
  }
  flush();
  return releases;
}

export function sortReleases(entries: ChangelogEntry[]): ChangelogEntry[] {
  return [...entries].sort((a, b) => {
    const diff = new Date(b.date).getTime() - new Date(a.date).getTime();
    if (diff !== 0) return diff;
    return b.version.localeCompare(a.version, undefined, { numeric: true });
  });
}

function escapeHtml(value: string): string {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function resolveChangelogHref(rawHref: string, basePrefix: string, mainOrigin: string): string {
  const href = rawHref.trim();
  if (/^https?:\/\//i.test(href) || href.startsWith('#') || href.startsWith('mailto:')) {
    return href;
  }
  if (href.startsWith('/en/guide/') || href === '/en/guide') {
    const rest = href.replace(/^\/en\/guide/, '/en') || '/en/';
    return basePrefix ? `${basePrefix}${rest}` : rest;
  }
  if (href.startsWith('/guide/') || href === '/guide') {
    const rest = href.replace(/^\/guide/, '') || '/';
    return basePrefix ? `${basePrefix}${rest}` : rest;
  }
  if (href.startsWith('/assets/') || href.startsWith('/changelog')) {
    if (!basePrefix) return href;
    if (href === basePrefix || href.startsWith(`${basePrefix}/`)) return href;
    return `${basePrefix}${href}`;
  }
  if (href.startsWith('/')) {
    return `${mainOrigin}${href}`;
  }
  return href;
}

function renderInlineMarkdown(text: string, basePrefix: string, mainOrigin: string): string {
  // Bảo vệ code spans trước khi định dạng bold / link để không double-escape.
  const codeTokens: string[] = [];
  let tokenized = text.replace(/`([^`]+)`/g, (_m, code) => {
    const idx = codeTokens.length;
    codeTokens.push(`<code>${escapeHtml(code)}</code>`);
    return `\u0000CODE_${idx}\u0000`;
  });

  const linkTokens: string[] = [];
  tokenized = tokenized.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_m, label, url) => {
    const idx = linkTokens.length;
    const href = escapeHtml(resolveChangelogHref(url, basePrefix, mainOrigin));
    const safeLabel = escapeHtml(label);
    const isExternal = /^https?:\/\//i.test(href);
    const extra = isExternal ? ' target="_blank" rel="noopener noreferrer"' : '';
    linkTokens.push(`<a href="${href}"${extra}>${safeLabel}</a>`);
    return `\u0000LINK_${idx}\u0000`;
  });

  let html = escapeHtml(tokenized).replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');

  html = html.replace(/\u0000LINK_(\d+)\u0000/g, (_m, i) => linkTokens[Number(i)] ?? '');
  html = html.replace(/\u0000CODE_(\d+)\u0000/g, (_m, i) => codeTokens[Number(i)] ?? '');
  return html;
}

/**
 * Chuyển đổi nội dung markdown của một bản phát hành sang HTML an toàn,
 * chỉ escape đúng một lần (không double-escape).
 */
export function renderChangelogBodyHtml(
  markdown: string,
  basePrefix = '',
  mainOrigin = 'https://pnftrading.com'
): string {
  const segments = String(markdown ?? '')
    .replace(/\r\n/g, '\n')
    .split('```');
  const out: string[] = [];

  for (let i = 0; i < segments.length; i++) {
    const segment = segments[i] ?? '';
    if (i % 2 === 1) {
      const codeLines = segment.split('\n');
      // Dòng đầu sau ``` thường là tên ngôn ngữ (vd. bash, json)
      if (codeLines.length > 1 && /^[a-z0-9_+-]*$/i.test((codeLines[0] ?? '').trim())) {
        codeLines.shift();
      }
      out.push(`<pre><code>${escapeHtml(codeLines.join('\n').trim())}</code></pre>`);
      continue;
    }

    let inList = false;
    const closeList = () => {
      if (inList) {
        out.push('</ul>');
        inList = false;
      }
    };

    for (const rawLine of segment.split('\n')) {
      const line = rawLine.trimEnd();
      if (!line.trim()) {
        closeList();
        continue;
      }
      if (line.trim() === '---') {
        closeList();
        out.push('<hr />');
        continue;
      }
      const heading = line.match(/^(#{1,5})\s+(.*)$/);
      if (heading) {
        closeList();
        const level = Math.min(heading[1].length, 5);
        out.push(
          `<h${level}>${renderInlineMarkdown(heading[2], basePrefix, mainOrigin)}</h${level}>`
        );
        continue;
      }
      const listItem = line.match(/^\s*[-*]\s+(.*)$/);
      if (listItem) {
        if (!inList) {
          out.push('<ul>');
          inList = true;
        }
        out.push(`<li>${renderInlineMarkdown(listItem[1], basePrefix, mainOrigin)}</li>`);
        continue;
      }
      closeList();
      out.push(`<p>${renderInlineMarkdown(line, basePrefix, mainOrigin)}</p>`);
    }
    closeList();
  }

  return out.join('\n');
}
