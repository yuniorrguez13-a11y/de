// Design system + helpers for "Conociendo mi Diseño" (pptxgenjs)
// All measurements in inches unless noted. Slide is 10 x 5.625 (16:9).
const pptxgen = require('pptxgenjs');
const React = require('react');
const ReactDOMServer = require('react-dom/server');
const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

// ---------- Palette ----------
const P = {
  NAVY: '1B2A49',      // dominant: covers, titles
  NAVY2: '26395F',     // subtle motif on navy backgrounds
  NAVY3: '3A4E7A',     // lighter navy for secondary text on dark
  GOLD: 'D9A441',      // accent (numbers, icons, kickers)
  GOLD_DARK: '8A6218', // gold text on white/ICE (>=4.9:1)
  GOLD_TINT: 'FBF4E3', // soft gold card fill
  ICE: 'F1F4F9',       // soft navy-tinted card fill
  ICE2: 'E3E9F3',      // slightly darker ice (hover / secondary)
  WHITE: 'FFFFFF',
  INK: '1F2A3C',       // body text on white
  MUTED: '5F6B7C',     // captions / footers (>=4.9:1 on light fills)
  LINE: 'D8DFEA',      // hairlines / table borders
  LIGHT_ON_DARK: 'C9D3E6', // secondary text on navy
};
const F = { body: 'Calibri', quote: 'Cambria' };
const W = 10, HH = 5.625, M = 0.6;           // slide size and margin
const CONTENT_TOP = 1.45, CONTENT_BOTTOM = 5.05; // usable content band on content slides

const state = { page: 0, section: null };

// ---------- Icons (react-icons -> PNG via sharp) ----------
const iconCache = new Map();
const packs = {};
function pack(prefix) {
  const map = { Lu: 'lu', Fa: 'fa6', Hi: 'hi2', Md: 'md', Bs: 'bs', Tb: 'tb', Pi: 'pi', Io: 'io5', Gi: 'gi', Ri: 'ri', Fi: 'fi' };
  const p = map[prefix];
  if (!p) throw new Error('Unknown icon prefix ' + prefix);
  if (!packs[p]) packs[p] = require('react-icons/' + p);
  return packs[p];
}
function resolveIcon(name) {
  const pk = pack(name.slice(0, 2));
  let C = pk[name];
  if (!C && name.startsWith('Fa')) C = require('react-icons/fa')[name];
  if (!C) throw new Error('Icon not found: ' + name);
  return C;
}
async function iconData(name, color, px = 512) {
  const key = `${name}|${color}|${px}`;
  if (iconCache.has(key)) return iconCache.get(key);
  const Comp = resolveIcon(name);
  let svg = ReactDOMServer.renderToStaticMarkup(React.createElement(Comp, { size: px, color: '#' + color }));
  svg = svg.replace(/currentColor/g, '#' + color);
  if (!/xmlns=/.test(svg)) svg = svg.replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"');
  const buf = await sharp(Buffer.from(svg), { density: 300 }).resize(px, px, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer();
  const data = 'image/png;base64,' + buf.toString('base64');
  iconCache.set(key, data);
  return data;
}

// ---------- Text measurement heuristics (Calibri) ----------
// Returns estimated number of wrapped lines for `text` at `size` pt within `w` inches.
function estLines(text, size, w) {
  const avgChar = 0.50 * size / 72; // inches per char (Calibri ~0.47em; padded)
  const perLine = Math.max(1, Math.floor(w / avgChar));
  return String(text).split('\n').reduce((n, ln) => n + Math.max(1, Math.ceil(ln.length / perLine)), 0);
}
function estHeight(text, size, w, lineSpacing = 1.15) {
  return estLines(text, size, w) * size * 1.2 * lineSpacing / 72;
}
// Pick the largest size in [min,max] whose estimated height fits h.
function fitSize(text, w, h, { max = 18, min = 11, lineSpacing = 1.15 } = {}) {
  for (let s = max; s >= min; s--) if (estHeight(text, s, w, lineSpacing) <= h) return s;
  return min;
}

// ---------- Presentation ----------
function newPres() {
  const pres = new pptxgen();
  pres.layout = 'LAYOUT_16x9';
  pres.title = 'Conociendo mi Diseño';
  pres.author = 'Prof. Tamara González';
  state.page = 0; state.section = null;
  return pres;
}

function footer(slide, dark = false) {
  const c = dark ? P.NAVY3 : P.MUTED;
  slide.addText('Conociendo mi Diseño', { x: M, y: HH - 0.42, w: 4, h: 0.25, fontFace: F.body, fontSize: 9, color: c, margin: 0, isTextBox: true, valign: 'middle' });
  slide.addText(String(state.page), { x: W - M - 1, y: HH - 0.42, w: 1, h: 0.25, fontFace: F.body, fontSize: 9, color: c, margin: 0, isTextBox: true, align: 'right', valign: 'middle' });
}

// Generic text box. `content` is a string or an array of runs [{text, options}].
function text(slide, content, o = {}) {
  const opts = {
    x: o.x, y: o.y, w: o.w, h: o.h,
    fontFace: o.font || F.body, fontSize: o.size || 16, color: o.color || P.INK,
    bold: !!o.bold, italic: !!o.italic, align: o.align || 'left', valign: o.valign || 'top',
    margin: o.margin == null ? 0 : o.margin, isTextBox: true,
  };
  if (o.lineSpacing) opts.lineSpacingMultiple = o.lineSpacing;
  if (o.spaceAfter != null) opts.paraSpaceAfter = o.spaceAfter;
  if (o.spaceBefore != null) opts.paraSpaceBefore = o.spaceBefore;
  if (o.charSpacing != null) opts.charSpacing = o.charSpacing;
  if (o.fill) opts.fill = { color: o.fill };
  if (o.shrink) opts.fit = 'shrink';
  slide.addText(content, opts);
}

// Small uppercase label (kicker) in gold.
function kicker(slide, str, o = {}) {
  text(slide, str.toUpperCase(), { x: o.x ?? M, y: o.y ?? 0.42, w: o.w ?? (W - 2 * M), h: o.h ?? 0.25, size: o.size || 10, color: o.color || P.GOLD_DARK, bold: true, charSpacing: 2, valign: 'middle', align: o.align || 'left' });
}

// Rounded card.
function card(slide, pres, o) {
  const sh = { x: o.x, y: o.y, w: o.w, h: o.h, fill: { color: o.fill || P.ICE }, rectRadius: o.radius ?? 0.1 };
  if (o.line) sh.line = { color: o.line, width: o.lineWidth || 0.75 };
  if (o.shadow) sh.shadow = { type: 'outer', color: '1B2A49', blur: 8, offset: 2, angle: 90, opacity: 0.10 };
  slide.addShape(pres.ShapeType.roundRect, sh);
}

// Icon (optionally inside a circle). size = icon box in inches; circle adds a disc behind it.
async function icon(slide, pres, name, o) {
  const size = o.size || 0.5;
  if (o.circle) {
    const d = o.circleSize || size * 1.9;
    slide.addShape(pres.ShapeType.ellipse, { x: o.x, y: o.y, w: d, h: d, fill: { color: o.circle } });
    const data = await iconData(name, o.color || P.NAVY);
    slide.addImage({ data, x: o.x + (d - size) / 2, y: o.y + (d - size) / 2, w: size, h: size });
  } else {
    const data = await iconData(name, o.color || P.NAVY);
    slide.addImage({ data, x: o.x, y: o.y, w: size, h: size });
  }
}

// Bulleted list. items: string[] | {text,bold?,italic?,color?}[] | Array<runs> (runs = [{text, options}] for one paragraph with mixed formatting). numbered=true for 1., 2., ...
function bullets(slide, items, o = {}) {
  const size = o.size || 15;
  const runs = [];
  items.forEach((it, i) => {
    const last = i === items.length - 1;
    const para = { bullet: o.numbered ? { type: 'number', indent: o.indent || 22 } : { indent: o.indent || 18 }, paraSpaceAfter: o.gap ?? 6 };
    if (typeof it === 'string') runs.push({ text: it, options: { ...para, breakLine: !last } });
    else if (Array.isArray(it)) {
      it.forEach((r, j) => {
        const opts = { ...(r.options || {}) };
        if (j === 0) Object.assign(opts, para);
        if (j === it.length - 1 && !last) opts.breakLine = true;
        runs.push({ text: r.text, options: opts });
      });
    } else runs.push({ text: it.text, options: { ...para, breakLine: !last, bold: !!it.bold, italic: !!it.italic, color: it.color } });
  });
  text(slide, runs, { x: o.x, y: o.y, w: o.w, h: o.h, size, color: o.color || P.INK, lineSpacing: o.lineSpacing || 1.1, valign: o.valign || 'top' });
}

// Scripture / quote block: soft gold card, Cambria italic, reference in small caps gold.
function quote(slide, pres, o) {
  const dark = !!o.dark;
  const pad = 0.28;
  if (!o.noCard) card(slide, pres, { x: o.x, y: o.y, w: o.w, h: o.h, fill: dark ? P.NAVY2 : (o.fill || P.GOLD_TINT), radius: 0.12 });
  const refH = o.ref ? 0.3 : 0;
  const size = o.size || fitSize(o.text, o.w - 2 * pad, o.h - 2 * pad - refH, { max: o.max || 18, min: o.min || 12, lineSpacing: 1.2 });
  text(slide, o.text, { x: o.x + pad, y: o.y + pad * 0.8, w: o.w - 2 * pad, h: o.h - 2 * pad * 0.8 - refH, size, font: F.quote, italic: true, color: dark ? P.WHITE : P.INK, lineSpacing: 1.2, valign: o.valign || 'middle', align: o.align || 'left' });
  if (o.ref) text(slide, o.ref.toUpperCase(), { x: o.x + pad, y: o.y + o.h - pad * 0.8 - refH, w: o.w - 2 * pad, h: refH, size: 10, bold: true, color: dark ? P.GOLD : P.GOLD_DARK, charSpacing: 1.5, valign: 'middle', align: o.align || 'left' });
}

// ---------- Slide types ----------
// Cover (title slide)
async function cover(pres, o) {
  const slide = pres.addSlide(); state.page++;
  slide.background = { color: P.NAVY };
  // big fingerprint motif (subtle)
  const fp = await iconData('LuFingerprint', P.NAVY2, 900);
  slide.addImage({ data: fp, x: 5.55, y: 0.55, w: 4.55, h: 4.55 });
  // logo on white plate
  if (o.logo && fs.existsSync(o.logo)) {
    const im = require('sharp')(o.logo);
    card(slide, pres, { x: M, y: 0.5, w: 1.95, h: 1.3, fill: P.WHITE, radius: 0.12 });
    slide.addImage({ path: o.logo, x: M + 0.18, y: 0.62, w: 1.59, h: 1.06, sizing: { type: 'contain', w: 1.59, h: 1.06 } });
  }
  kicker(slide, o.org, { x: M, y: 2.15, w: 6, color: P.GOLD, size: 12 });
  text(slide, o.stage, { x: M, y: 2.48, w: 6, h: 0.4, size: 16, color: P.LIGHT_ON_DARK });
  text(slide, o.title, { x: M, y: 2.9, w: 6.2, h: 1.2, size: 44, bold: true, color: P.WHITE, lineSpacing: 1.0, valign: 'top' });
  text(slide, o.presenter, { x: M, y: 4.55, w: 6, h: 0.35, size: 14, color: P.LIGHT_ON_DARK, valign: 'middle' });
  return slide;
}

// Section (conference) cover. Sets the current section for kickers on following content slides.
async function section(pres, o) {
  state.section = { n: o.n, name: o.name };
  const slide = pres.addSlide(); state.page++;
  slide.background = { color: P.NAVY };
  const fp = await iconData('LuFingerprint', P.NAVY2, 900);
  slide.addImage({ data: fp, x: 7.2, y: -0.9, w: 3.9, h: 3.9 });
  kicker(slide, `Conferencia ${o.n}`, { x: M, y: 1.05, w: 6, color: P.GOLD, size: 13 });
  const tsize = o.titleSize || fitSize(o.title, 6.4, 1.6, { max: 40, min: 28, lineSpacing: 1.0 });
  const tlines = estLines(o.title, tsize, 6.4);
  text(slide, o.title, { x: M, y: 1.4, w: 6.4, h: 1.7, size: tsize, bold: true, color: P.WHITE, lineSpacing: 1.0, valign: 'top' });
  if (o.subtitle) text(slide, o.subtitle, { x: M, y: 1.4 + tlines * tsize * 1.2 / 72 + 0.22, w: 6.4, h: 0.5, size: 16, color: P.LIGHT_ON_DARK, valign: 'top' });
  if (o.verse) quote(slide, pres, { x: M, y: 3.75, w: 6.4, h: 1.25, text: o.verse, ref: o.ref, dark: true, max: 16, min: 12 });
  if (o.icon) await icon(slide, pres, o.icon, { x: 7.55, y: 3.05, size: 0.95, circleSize: 1.8, circle: P.GOLD, color: P.NAVY });
  return slide;
}

// Content slide with title (and automatic kicker from current section). Returns slide.
function content(pres, o = {}) {
  const slide = pres.addSlide(); state.page++;
  slide.background = { color: P.WHITE };
  const k = o.kicker || (state.section ? `Conferencia ${state.section.n} · ${state.section.name}` : null);
  if (k) kicker(slide, k, { y: 0.42 });
  if (o.title) {
    const size = o.titleSize || fitSize(o.title, W - 2 * M, 0.75, { max: 28, min: 20, lineSpacing: 1.0 });
    text(slide, o.title, { x: M, y: 0.68, w: o.titleW || (W - 2 * M), h: 0.75, size, bold: true, color: P.NAVY, lineSpacing: 1.0, valign: 'top' });
  }
  footer(slide, false);
  return slide;
}

// Full-bleed statement slide (navy). Big centered sentence + optional icon + optional reference + optional sub line.
async function statement(pres, o) {
  const slide = pres.addSlide(); state.page++;
  slide.background = { color: P.NAVY };
  const fp = await iconData('LuFingerprint', P.NAVY2, 900);
  slide.addImage({ data: fp, x: -1.2, y: 2.4, w: 4.2, h: 4.2 });
  if (o.icon) await icon(slide, pres, o.icon, { x: W / 2 - 0.5, y: 0.7, size: 0.55, circleSize: 1.0, circle: P.GOLD, color: P.NAVY });
  const top = o.icon ? 1.85 : 1.1;
  const refH = o.ref ? 0.4 : 0, subH = o.sub ? 0.6 : 0;
  const bottom = HH - 0.8;                       // group must end above this line
  const avail = bottom - top - refH - subH;      // height available for the main text
  const size = o.size || fitSize(o.text, 8.0, avail, { max: o.max || 30, min: 18, lineSpacing: 1.15 });
  const th = Math.min(avail, estHeight(o.text, size, 8.0, 1.15) + 0.1);
  const gy = top + (avail - th) / 2;             // center the whole group in the band
  text(slide, o.text, { x: 1.0, y: gy, w: 8.0, h: th, size, bold: !o.italic, italic: !!o.italic, font: o.italic ? F.quote : F.body, color: P.WHITE, align: 'center', valign: 'middle', lineSpacing: 1.15 });
  let y = gy + th + 0.1;
  if (o.ref) { text(slide, o.ref.toUpperCase(), { x: 1, y, w: 8, h: 0.3, size: 11, bold: true, color: P.GOLD, charSpacing: 2, align: 'center', valign: 'middle' }); y += refH; }
  if (o.sub) text(slide, o.sub, { x: 1.5, y, w: 7, h: subH, size: 14, color: P.LIGHT_ON_DARK, align: 'center', valign: 'top' });
  return slide;
}

// Card with a title and a bulleted list inside. tone: 'ice' | 'gold' | 'navy' | 'white'
function listCard(slide, pres, o) {
  const tones = {
    ice: { fill: P.ICE, title: P.NAVY, body: P.INK, line: null },
    gold: { fill: P.GOLD_TINT, title: P.GOLD_DARK, body: P.INK, line: null },
    navy: { fill: P.NAVY, title: P.GOLD, body: P.WHITE, line: null },
    white: { fill: P.WHITE, title: P.NAVY, body: P.INK, line: P.LINE },
  };
  const t = tones[o.tone || 'ice'];
  card(slide, pres, { x: o.x, y: o.y, w: o.w, h: o.h, fill: t.fill, line: t.line, radius: 0.12 });
  const pad = 0.25;
  let y = o.y + pad * 0.8;
  if (o.title) {
    text(slide, o.title, { x: o.x + pad, y, w: o.w - 2 * pad, h: 0.4, size: o.titleSize || 15, bold: true, color: t.title, valign: 'middle' });
    y += 0.45;
  }
  const avail = o.y + o.h - pad * 0.8 - y;
  const joined = o.items.map(i => typeof i === 'string' ? i : (Array.isArray(i) ? i.map(r => r.text).join('') : i.text)).join('\n');
  const size = o.size || fitSize(joined, o.w - 2 * pad - 0.25, avail - o.items.length * (o.gap ?? 4) / 72, { max: o.max || 15, min: o.min || 10, lineSpacing: 1.1 });
  bullets(slide, o.items, { x: o.x + pad, y, w: o.w - 2 * pad, h: avail, size, color: t.body, numbered: !!o.numbered, gap: o.gap ?? 4 });
}

// Grid of numbered cards. items: [{title?, text}]. Big gold numeral, bold title, body.
function numberCards(slide, pres, items, o) {
  const cols = o.cols || Math.min(items.length, 3), gap = o.gap ?? 0.25;
  const rows = Math.ceil(items.length / cols);
  const cw = (o.w - gap * (cols - 1)) / cols, ch = (o.h - gap * (rows - 1)) / rows;
  items.forEach((it, i) => {
    const cx = o.x + (i % cols) * (cw + gap), cy = o.y + Math.floor(i / cols) * (ch + gap);
    card(slide, pres, { x: cx, y: cy, w: cw, h: ch, fill: o.fill || P.ICE, radius: 0.12 });
    const pad = 0.22;
    text(slide, String(it.num ?? i + 1), { x: cx + pad, y: cy + pad * 0.7, w: 1, h: 0.5, size: o.numSize || 26, bold: true, color: P.GOLD, valign: 'top' });
    let ty = cy + pad * 0.7 + 0.5;
    if (it.title) { text(slide, it.title, { x: cx + pad, y: ty, w: cw - 2 * pad, h: 0.42, size: o.titleSize || 14, bold: true, color: P.NAVY, valign: 'top', lineSpacing: 1.05 }); ty += 0.45; }
    if (it.text) {
      const avail = cy + ch - pad * 0.8 - ty;
      const size = o.size || fitSize(it.text, cw - 2 * pad, avail, { max: o.max || 14, min: o.min || 10 });
      text(slide, it.text, { x: cx + pad, y: ty, w: cw - 2 * pad, h: avail, size, color: P.INK, lineSpacing: 1.1, valign: 'top' });
    }
  });
}

// Grid of icon cards. items: [{icon, title, text}]
async function iconCards(slide, pres, items, o) {
  const cols = o.cols || Math.min(items.length, 3), gap = o.gap ?? 0.25;
  const rows = Math.ceil(items.length / cols);
  const cw = (o.w - gap * (cols - 1)) / cols, ch = (o.h - gap * (rows - 1)) / rows;
  for (let i = 0; i < items.length; i++) {
    const it = items[i];
    const cx = o.x + (i % cols) * (cw + gap), cy = o.y + Math.floor(i / cols) * (ch + gap);
    card(slide, pres, { x: cx, y: cy, w: cw, h: ch, fill: o.fill || P.ICE, radius: 0.12 });
    const pad = 0.22, d = o.circleSize || 0.62;
    await icon(slide, pres, it.icon, { x: cx + pad, y: cy + pad, size: d * 0.52, circleSize: d, circle: o.circle || P.GOLD, color: o.iconColor || P.NAVY });
    let ty = cy + pad + d + 0.12;
    if (it.title) { text(slide, it.title, { x: cx + pad, y: ty, w: cw - 2 * pad, h: 0.42, size: o.titleSize || 14, bold: true, color: P.NAVY, valign: 'top', lineSpacing: 1.05 }); ty += 0.45; }
    if (it.text) {
      const avail = cy + ch - pad * 0.8 - ty;
      const size = o.size || fitSize(it.text, cw - 2 * pad, avail, { max: o.max || 14, min: o.min || 10 });
      text(slide, it.text, { x: cx + pad, y: ty, w: cw - 2 * pad, h: avail, size, color: P.INK, lineSpacing: 1.1, valign: 'top' });
    }
  }
}

// Vertical list of rows: icon circle at left, bold title + description at right.
async function iconRows(slide, pres, items, o) {
  const rowH = o.rowH || (o.h / items.length);
  const d = o.circleSize || 0.55;
  for (let i = 0; i < items.length; i++) {
    const it = items[i];
    const ry = o.y + i * rowH;
    await icon(slide, pres, it.icon, { x: o.x, y: ry + (Math.min(rowH, 0.9) - d) / 2, size: d * 0.52, circleSize: d, circle: o.circle || P.GOLD, color: o.iconColor || P.NAVY });
    const tx = o.x + d + 0.22, tw = o.w - d - 0.22;
    if (it.text) {
      const runs = [{ text: it.title, options: { bold: true, color: P.NAVY, breakLine: true } }, { text: it.text, options: { color: P.INK } }];
      text(slide, runs, { x: tx, y: ry, w: tw, h: rowH - 0.05, size: o.size || 14, lineSpacing: 1.1, valign: it.text ? 'top' : 'middle' });
    } else {
      text(slide, it.title, { x: tx, y: ry, w: tw, h: Math.min(rowH, 0.9), size: o.size || 15, bold: !!o.boldTitles, color: P.INK, valign: 'middle' });
    }
  }
}

// Styled native table. rows: string[][] (first row = header if header !== false)
function table(slide, pres, rows, o) {
  const size = o.size || 12;
  const header = o.header !== false;
  const data = rows.map((r, ri) => r.map((c, ci) => {
    const isH = header && ri === 0;
    const isFirstCol = o.firstColBold && ci === 0 && !isH;
    const zebra = !isH && o.zebra !== false && ((header ? ri - 1 : ri) % 2 === 1);
    return {
      text: typeof c === 'string' ? c : c.text,
      options: {
        bold: isH || isFirstCol || (c && c.bold),
        color: isH ? P.WHITE : (isFirstCol ? P.NAVY : P.INK),
        fill: { color: isH ? P.NAVY : (zebra ? P.ICE : P.WHITE) },
        fontSize: isH ? (o.headerSize || size) : size, fontFace: F.body,
        align: (c && c.align) || o.align || 'left', valign: 'middle',
        margin: o.cellMargin || [4, 7, 4, 7],
        ...(c && c.options ? c.options : {}),
      },
    };
  }));
  slide.addTable(data, { x: o.x, y: o.y, w: o.w, colW: o.colW, rowH: o.rowH, border: { type: 'solid', pt: 0.75, color: P.LINE }, fontFace: F.body, fontSize: size, autoPage: false });
}

// Big centered pull-statement inside a content slide (e.g., a key sentence).
function callout(slide, pres, o) {
  card(slide, pres, { x: o.x, y: o.y, w: o.w, h: o.h, fill: o.fill || P.NAVY, radius: 0.12 });
  const size = o.size || fitSize(o.text, o.w - 0.6, o.h - 0.3, { max: o.max || 20, min: 13, lineSpacing: 1.15 });
  text(slide, o.text, { x: o.x + 0.3, y: o.y + 0.15, w: o.w - 0.6, h: o.h - 0.3, size, bold: o.bold !== false, color: o.color || P.WHITE, align: o.align || 'center', valign: 'middle', lineSpacing: 1.15 });
}

module.exports = { P, F, W, HH, M, CONTENT_TOP, CONTENT_BOTTOM, state, newPres, iconData, estLines, estHeight, fitSize, footer, text, kicker, card, icon, bullets, quote, cover, section, content, statement, listCard, numberCards, iconCards, iconRows, table, callout };
