// Draws the em-tee brand in use (print, signage, merchandise, devices) and saves each scene as a PNG
// for the portfolio's em-tee tab. Flat vector scenes, built from the real logo files and brand colors.
//
// Run from the repo root, after building em-tee (the tablet shows apps/em-tee/services.html):
//   node em-tee-design-system/brands/em-tee/applications/mockups.js
// It also writes built/em-tee-mockups.html, to look at every scene on one page.
const { chromium } = require('playwright');
const http = require('http');
const fs = require('fs');
const path = require('path');

const BRAND = path.resolve(__dirname, '..');
const ROOT = path.resolve(BRAND, '../../..');
const SITE = path.join(ROOT, 'apps/em-tee');
const OUT = path.join(ROOT, 'apps/portfolio/public/images/case-studies/em-tee-design-system/brand');
const read = f => fs.readFileSync(path.join(BRAND, f), 'utf8');
const inner = f => read(f).replace(/^<svg[^>]*>|<\/svg>\s*$/g, '');
const WORD = read('logo/wordmark-plum.svg').match(/ d="([^"]+)"/)[1];
const MARK = read('logo/mark-plum.svg').match(/ d="([^"]+)"/)[1];

// Brand colors (BRAND.md, section 3)
const C = {
  plum: '#3B1030', action: '#5E1A4A', mulberry: '#A8205F', pear: '#C9D86A', ink: '#1C1218', charcoal: '#3D3239',
  mauve: '#6E606A', canvas: '#FBF9FA', light: '#F5F1F3', line: '#EBE4E8', edge: '#D3C6CD', steel: '#8F818A', white: '#FFFFFF',
  night: '#2B1D26', deep: '#2A0B22',
};

// The wordmark (354.6 by 76.5) and the mark, placed by their top-left corner and width.
const wm = (x, y, w, fill) => `<svg x="${x}" y="${y}" width="${w}" height="${(w * 76.5 / 354.6).toFixed(2)}" viewBox="0 0 354.6 76.5"><path fill="${fill}" d="${WORD}"/></svg>`;
const mk = (x, y, w, fill) => `<svg x="${x}" y="${y}" width="${w}" height="${(w * 16.5 / 19.5).toFixed(2)}" viewBox="2.5 3.5 19.5 16.5"><path fill="${fill}" d="${MARK}"/></svg>`;
const art = (file, x, y, w) => `<svg x="${x}" y="${y}" width="${w}" height="${w * 2 / 3}" viewBox="0 0 480 320">${inner(file)}</svg>`;
const text = (x, y, s, { size = 24, weight = 400, font = 'Hanken Grotesk', fill = C.plum, anchor = 'start', spacing = 0 } = {}) =>
  `<text x="${x}" y="${y}" font-family="${font}" font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}" letter-spacing="${spacing}">${s}</text>`;
const lines = (x, y, rows, gap, opts) => rows.map((r, i) => text(x, y + i * gap, r, opts)).join('');
const floor = (cx, cy, rx, ry = 14, o = 0.16) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${C.ink}" opacity="${o}" filter="url(#soft)"/>`;
const bars = (x, y, widths, gap = 22, h = 8, fill = C.line) => widths.map((w, i) => `<rect x="${x}" y="${y + i * gap}" width="${w}" height="${h}" rx="${h / 2}" fill="${fill}"/>`).join('');
const URL = 'em-tee-solutions.merneldesign.dev';

const defs = `<defs><filter id="soft" x="-50%" y="-200%" width="200%" height="500%"><feGaussianBlur stdDeviation="10"/></filter>
<filter id="lift" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="12" stdDeviation="14" flood-color="${C.ink}" flood-opacity=".16"/></filter>
<filter id="lift-sm" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="4" stdDeviation="5" flood-color="${C.ink}" flood-opacity=".18"/></filter></defs>`;

const scenes = {};

// 1. Roll-up banners: plum and white, one logo each, at the top with clear space around it.
scenes.banner = () => {
  const stand = (x, face, logo, body) => `${floor(x + 200, 842, 250)}
<rect x="${x - 10}" y="52" width="420" height="14" rx="7" fill="${C.steel}"/>
<g filter="url(#lift)"><rect x="${x}" y="60" width="400" height="744" fill="${face}"/></g>${logo}${body}
<rect x="${x - 20}" y="798" width="440" height="36" rx="10" fill="${C.charcoal}"/><rect x="${x - 20}" y="798" width="440" height="8" rx="4" fill="${C.ink}" opacity=".3"/>`;
  return stand(430, C.plum, wm(510, 118, 240, C.white),
    lines(470, 300, ['Digital design,', 'from the first', 'idea to the', 'working site.'], 50, { size: 42, weight: 700, font: 'Familjen Grotesk', fill: C.white }) +
    art('illustrations/on-plum/hand-over.svg', 470, 510, 320) + text(470, 776, URL, { size: 17, weight: 600, fill: C.white })) +
    stand(890, C.canvas, wm(970, 118, 240, C.plum),
      lines(930, 300, ['Websites,', 'brands and', 'app concepts.'], 50, { size: 42, weight: 700, font: 'Familjen Grotesk', fill: C.plum }) +
      art('illustrations/light/approve.svg', 930, 500, 320) + text(930, 776, URL, { size: 17, weight: 600, fill: C.mulberry }));
};

// 2. Shop front: the wordmark on a plum fascia, the illustration as a window decal.
scenes.signage = () => {
  const glass = (x, y, w, h) => `<rect x="${x - 10}" y="${y - 10}" width="${w + 20}" height="${h + 20}" fill="${C.charcoal}"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#DCD2D8"/>
<path d="M${x + w * 0.15} ${y + h}L${x + w * 0.55} ${y}H${x + w * 0.68}L${x + w * 0.28} ${y + h}Z M${x + w * 0.62} ${y + h}L${x + w * 0.9} ${y}H${x + w * 0.95}L${x + w * 0.67} ${y + h}Z" fill="${C.white}" opacity=".35"/>`;
  return `<rect y="800" width="1600" height="100" fill="${C.edge}"/><rect y="800" width="1600" height="10" fill="${C.ink}" opacity=".08"/>
<rect x="180" y="60" width="1240" height="740" fill="${C.canvas}"/><rect x="170" y="52" width="1260" height="22" fill="${C.edge}"/>
<rect x="180" y="128" width="1240" height="226" fill="${C.plum}"/>${wm(540, 185, 520, C.white)}
${glass(250, 430, 440, 300)}${glass(910, 430, 440, 300)}
<rect x="720" y="400" width="160" height="400" fill="${C.charcoal}"/><rect x="734" y="414" width="132" height="386" fill="#DCD2D8"/>
<path d="M760 800L840 414H866L786 800Z" fill="${C.white}" opacity=".35"/><rect x="842" y="590" width="10" height="70" rx="5" fill="${C.steel}"/>
${lines(290, 500, ['Websites, brands', 'and app concepts'], 40, { size: 32, weight: 700, font: 'Familjen Grotesk', fill: C.plum })}
${text(290, 690, URL, { size: 20, weight: 600, fill: C.plum })}
${art('illustrations/light/collect.svg', 990, 450, 280)}
<rect x="250" y="740" width="440" height="14" fill="${C.edge}"/><rect x="910" y="740" width="440" height="14" fill="${C.edge}"/>`;
};

// 3. Letterhead and envelope: the wordmark top left, nothing else competing with it.
scenes.letterhead = () => `<g transform="rotate(-3 600 450)" filter="url(#lift)"><rect x="380" y="130" width="440" height="622" fill="${C.white}"/></g>
<g transform="rotate(-3 600 450)">${wm(428, 182, 130, C.plum)}
${bars(428, 290, [120, 90])}${bars(428, 360, [344, 344, 344, 300, 344, 344, 220], 22)}${bars(428, 540, [344, 344, 280], 22)}
${bars(428, 640, [80], 22, 8, C.edge)}${text(428, 712, URL, { size: 11, fill: C.mauve })}</g>
<g transform="rotate(4 1100 570)" filter="url(#lift)"><rect x="820" y="430" width="560" height="280" fill="${C.white}"/></g>
<g transform="rotate(4 1100 570)"><path d="M820 430L1100 590L1380 430" fill="none" stroke="${C.line}" stroke-width="3"/>${wm(856, 462, 120, C.plum)}
${bars(1080, 610, [200, 160, 120], 20, 8, C.edge)}</g>`;

// 4. Mugs: plum wordmark on white, white mark on plum.
scenes.mugs = () => {
  const mug = (x, y, body, inside, logo, id) => `${floor(x + 160, y + 350, 190)}
<path d="M${x + 290} ${y + 90}C${x + 410} ${y + 90} ${x + 410} ${y + 270} ${x + 290} ${y + 270}" fill="none" stroke="${body}" stroke-width="38"/>
<clipPath id="${id}"><path d="M${x} ${y}H${x + 300}V${y + 300}Q${x + 300} ${y + 340} ${x + 260} ${y + 340}H${x + 40}Q${x} ${y + 340} ${x} ${y + 300}Z"/></clipPath>
<g clip-path="url(#${id})"><rect x="${x}" y="${y}" width="300" height="340" fill="${body}"/><rect x="${x + 236}" y="${y}" width="64" height="340" fill="${C.ink}" opacity=".07"/><rect x="${x + 26}" y="${y}" width="18" height="340" fill="${C.white}" opacity=".18"/></g>
<ellipse cx="${x + 150}" cy="${y}" rx="150" ry="22" fill="${body}"/><ellipse cx="${x + 150}" cy="${y + 2}" rx="136" ry="16" fill="${inside}"/>${logo}`;
  return mug(420, 290, C.white, C.line, wm(475, 440, 190, C.plum), 'mug-a') + mug(900, 290, C.plum, C.deep, mk(995, 420, 110, C.white), 'mug-b');
};

// 5. Business cards: the wordmark alone on the front, the details on the back.
scenes['business-cards'] = () => `<g transform="rotate(-8 610 430)"><rect x="370" y="280" width="510" height="330" rx="10" fill="${C.white}" filter="url(#lift)" transform="translate(16 18)"/>
<rect x="355" y="265" width="510" height="330" rx="10" fill="${C.plum}" filter="url(#lift)"/>${wm(495, 405, 230, C.white)}</g>
<g transform="rotate(6 1010 520)"><rect x="755" y="355" width="510" height="330" rx="10" fill="${C.white}" filter="url(#lift)"/>
${text(803, 470, 'Mernel Tusoy', { size: 34, weight: 700, font: 'Familjen Grotesk', fill: C.plum })}
${text(803, 506, 'Digital design services', { size: 20, fill: C.mauve })}
${text(803, 630, URL, { size: 17, weight: 600, fill: C.mulberry })}</g>`;

// 6. Van livery: a large wordmark on the side, the web address on a plum band.
scenes.van = () => {
  const body = 'M250 262Q250 230 282 230H1150Q1186 230 1204 258L1318 412Q1350 432 1350 472V600Q1350 640 1310 640H290Q250 640 250 600Z';
  const wheel = cx => `<circle cx="${cx}" cy="640" r="84" fill="${C.night}"/><circle cx="${cx}" cy="644" r="68" fill="${C.ink}"/><circle cx="${cx}" cy="644" r="34" fill="${C.steel}"/><circle cx="${cx}" cy="644" r="12" fill="${C.charcoal}"/>`;
  return `${floor(800, 716, 600, 18, 0.2)}<clipPath id="van-body"><path d="${body}"/></clipPath>
<path d="${body}" fill="${C.white}"/><g clip-path="url(#van-body)"><rect x="240" y="556" width="1120" height="90" fill="${C.plum}"/><rect x="240" y="230" width="1120" height="14" fill="${C.ink}" opacity=".05"/></g>
<path d="M1168 262H1196Q1206 262 1213 272L1300 400Q1306 410 1294 410H1168Z" fill="${C.charcoal}"/><path d="M1190 262H1204L1286 386H1270Z" fill="${C.white}" opacity=".25"/>
<path d="M960 246V556M1150 246V556" stroke="${C.line}" stroke-width="4"/><rect x="1100" y="430" width="40" height="10" rx="5" fill="${C.edge}"/>
<rect x="1336" y="470" width="14" height="40" rx="4" fill="#F6E7A8"/>
${wm(410, 318, 460, C.plum)}${text(412, 488, 'Websites, brands and app concepts', { size: 30, weight: 600, fill: C.mauve })}
${text(560, 610, URL, { size: 24, weight: 600, fill: C.white })}${wheel(440)}${wheel(1150)}`;
};

// 7. Polo with a tipped collar: the mark, small, on the left chest.
scenes.polo = () => `<g filter="url(#lift)"><path d="M728 188Q800 214 872 188L1000 222Q1060 240 1090 290L1150 372L1068 432L1010 390V762Q800 784 590 762V390L532 432L450 372L510 290Q540 240 600 222Z" fill="${C.plum}"/></g>
<path d="M590 470Q610 600 600 760L590 762ZM1010 470Q990 600 1000 760L1010 762Z" fill="${C.ink}" opacity=".18"/>
<path d="M450 372L532 432L540 420L460 360Z M1150 372L1068 432L1060 420L1140 360Z" fill="${C.deep}"/>
<path d="M470 352L548 410M478 342L556 400M1130 352L1052 410M1122 342L1044 400" stroke="${C.white}" stroke-width="4"/>
<path d="M728 188Q800 214 872 188L868 176Q800 200 732 176Z" fill="${C.deep}"/>
<rect x="784" y="212" width="32" height="140" fill="${C.action}"/><circle cx="800" cy="256" r="6" fill="${C.white}"/><circle cx="800" cy="304" r="6" fill="${C.white}"/>
<path d="M732 178L800 210L764 292L696 236Z" fill="${C.action}"/><path d="M868 178L800 210L836 292L904 236Z" fill="${C.action}"/>
<path d="M705 238L766 282M713 232L770 273M895 238L834 282M887 232L830 273" stroke="${C.white}" stroke-width="4"/>
${mk(880, 320, 64, C.white)}`;

// 8. Caps: the wordmark on plum, the mark on off-white.
scenes.caps = () => {
  const cap = (cx, crown, brim, under, seam, logo) => {
    const dome = `M${cx - 240} 560C${cx - 240} 330 ${cx + 240} 330 ${cx + 240} 560Z`, id = `crown-${cx}`;
    return `${floor(cx, 690, 250)}<clipPath id="${id}"><path d="${dome}"/></clipPath><path d="${dome}" fill="${crown}"/>
<g clip-path="url(#${id})"><path d="M${cx - 250} 330H${cx - 150}C${cx - 205} 420 ${cx - 212} 500 ${cx - 205} 570H${cx - 250}Z M${cx + 250} 330H${cx + 150}C${cx + 205} 420 ${cx + 212} 500 ${cx + 205} 570H${cx + 250}Z" fill="${C.ink}" opacity=".12"/></g>
<path d="M${cx} 388C${cx - 90} 420 ${cx - 150} 480 ${cx - 160} 560M${cx} 388C${cx + 90} 420 ${cx + 150} 480 ${cx + 160} 560" fill="none" stroke="${seam}" stroke-width="3"/>
<ellipse cx="${cx}" cy="386" rx="22" ry="9" fill="${seam}"/>
<path d="M${cx - 262} 560Q${cx} 520 ${cx + 262} 560Q${cx + 286} 604 ${cx + 240} 622Q${cx} 690 ${cx - 240} 622Q${cx - 286} 604 ${cx - 262} 560Z" fill="${under}"/>
<path d="M${cx - 262} 560Q${cx} 520 ${cx + 262} 560Q${cx + 270} 586 ${cx + 240} 600Q${cx} 650 ${cx - 240} 600Q${cx - 270} 586 ${cx - 262} 560Z" fill="${brim}"/>${logo(cx)}`;
  };
  return cap(500, C.plum, C.action, C.deep, C.deep, cx => wm(cx - 90, 452, 180, C.white)) + cap(1100, C.canvas, C.light, C.edge, C.edge, cx => mk(cx - 42, 436, 84, C.plum));
};

// 9. Jacket, from the back: the wordmark across the shoulders.
scenes.jacket = () => {
  const rib = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${C.plum}"/><rect x="${x}" y="${y + h * 0.3}" width="${w}" height="4" fill="${C.white}"/><rect x="${x}" y="${y + h * 0.3 + 10}" width="${w}" height="4" fill="${C.white}"/>`;
  return `<g filter="url(#lift)"><path d="M640 190Q800 214 960 190L1080 216Q1140 236 1165 300L1250 640L1170 668L1080 400V720H520V400L430 668L350 640L435 300Q460 236 520 216Z" fill="${C.night}"/></g>
<path d="M520 400L536 300M1080 400L1064 300" stroke="${C.ink}" stroke-width="4" opacity=".6"/>
<path d="M520 400V720M1080 400V720" stroke="${C.ink}" stroke-width="3" opacity=".5"/>
<g transform="rotate(-14.5 390 654)">${rib(348, 630, 84, 48)}</g><g transform="rotate(14.5 1210 654)">${rib(1168, 630, 84, 48)}</g>
${rib(520, 690, 560, 56)}<path d="M640 192Q800 216 960 192L948 162Q800 188 652 162Z" fill="${C.plum}"/><path d="M646 178Q800 203 954 178" fill="none" stroke="${C.white}" stroke-width="4"/>
${wm(610, 286, 380, C.white)}`;
};

// 10. Phone cases: the white mark on plum, the plum wordmark on off-white.
scenes['phone-cases'] = () => {
  const phone = (x, y, face, lens, logo) => `<rect x="${x}" y="${y}" width="300" height="620" rx="56" fill="${face}" filter="url(#lift)"/>
<rect x="${x + 26}" y="${y + 26}" width="120" height="124" rx="32" fill="${lens}"/><circle cx="${x + 62}" cy="${y + 62}" r="22" fill="${C.ink}"/><circle cx="${x + 62}" cy="${y + 114}" r="22" fill="${C.ink}"/><circle cx="${x + 112}" cy="${y + 88}" r="9" fill="${C.ink}" opacity=".7"/>${logo}`;
  return phone(470, 140, C.plum, C.deep, mk(555, 395, 130, C.white)) + phone(830, 160, C.canvas, C.line, wm(895, 700, 170, C.plum));
};

// 11. Suitcase: a luggage tag carries the wordmark.
scenes.luggage = () => `${floor(800, 850, 260, 16, 0.22)}
<rect x="738" y="110" width="16" height="140" fill="${C.steel}"/><rect x="846" y="110" width="16" height="140" fill="${C.steel}"/><rect x="722" y="96" width="156" height="34" rx="17" fill="${C.charcoal}"/>
<rect x="620" y="836" width="40" height="20" rx="6" fill="${C.ink}"/><rect x="940" y="836" width="40" height="20" rx="6" fill="${C.ink}"/>
<rect x="590" y="230" width="420" height="610" rx="40" fill="${C.plum}"/><rect x="930" y="230" width="80" height="610" rx="40" fill="${C.ink}" opacity=".12"/>
<path d="M660 270V800M720 270V800M880 270V800M940 270V800" stroke="${C.deep}" stroke-width="8" stroke-linecap="round"/>
<path d="M748 130C740 200 700 250 676 296" fill="none" stroke="${C.charcoal}" stroke-width="6"/>
<g transform="rotate(-10 660 410)"><rect x="590" y="296" width="160" height="240" rx="18" fill="${C.white}" filter="url(#lift-sm)"/><circle cx="670" cy="326" r="9" fill="${C.line}"/>${wm(610, 410, 120, C.plum)}${bars(610, 470, [100, 80], 18, 6, C.line)}</g>`;

// 12. Laptop lid with stickers: the app icon and the wordmark sticker kept far apart.
scenes.laptop = () => `${floor(800, 712, 460, 16, 0.2)}<rect x="380" y="664" width="840" height="30" rx="10" fill="#BFB7BC"/>
<rect x="400" y="130" width="800" height="548" rx="28" fill="#D9D4D7"/><rect x="400" y="130" width="800" height="548" rx="28" fill="none" stroke="#C9C1C6" stroke-width="4"/>
<g transform="rotate(-6 560 290)" filter="url(#lift-sm)"><rect x="480" y="210" width="164" height="164" rx="16" fill="${C.white}"/><rect x="492" y="222" width="140" height="140" fill="${C.plum}"/>${mk(514, 254, 96, C.white)}</g>
<clipPath id="sticker-art"><circle cx="1010" cy="270" r="92"/></clipPath>
<g filter="url(#lift-sm)"><circle cx="1010" cy="270" r="102" fill="${C.white}"/><circle cx="1010" cy="270" r="92" fill="${C.plum}"/></g>
<g clip-path="url(#sticker-art)">${art('illustrations/on-plum/approve.svg', 900, 196, 220)}</g>
<g transform="rotate(4 610 520)" filter="url(#lift-sm)"><rect x="500" y="440" width="230" height="170" rx="14" fill="${C.canvas}"/></g>
<g transform="rotate(4 610 520)">${art('illustrations/light/sort.svg', 515, 455, 200)}</g>
<g transform="rotate(5 970 530)" filter="url(#lift-sm)"><rect x="820" y="482" width="300" height="96" rx="48" fill="${C.white}"/></g>
<g transform="rotate(5 970 530)">${wm(870, 508, 200, C.plum)}</g>`;

// 13. Tablet: the live em-tee site.
scenes.tablet = shot => `${floor(800, 846, 520, 16, 0.22)}
<rect x="284" y="84" width="1032" height="733" rx="44" fill="${C.ink}" filter="url(#lift)"/><circle cx="800" cy="97" r="5" fill="${C.charcoal}"/>
<clipPath id="screen"><rect x="310" y="110" width="980" height="681" rx="18"/></clipPath>
<image clip-path="url(#screen)" x="310" y="110" width="980" height="681" preserveAspectRatio="xMidYMin slice" href="${shot}"/>`;

const page = shot => `<!doctype html><html lang=en><meta charset=utf-8><title>em-tee in use</title><style>
@font-face{font-family:"Familjen Grotesk";font-weight:600;src:url(/fonts/familjen-grotesk-600.woff2)}
@font-face{font-family:"Familjen Grotesk";font-weight:700;src:url(/fonts/familjen-grotesk-700.woff2)}
@font-face{font-family:"Hanken Grotesk";font-weight:400;src:url(/fonts/hanken-grotesk-400.woff2)}
@font-face{font-family:"Hanken Grotesk";font-weight:600;src:url(/fonts/hanken-grotesk-600.woff2)}
body{margin:0;display:grid;gap:24px;padding:24px;background:${C.white}}svg.scene{display:block;width:1600px;height:900px}</style>
${Object.entries(scenes).map(([name, draw]) => `<svg class="scene" id="${name}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" role="img" aria-label="${name}">${defs}<rect width="1600" height="900" fill="${C.line}"/>${draw(shot)}</svg>`).join('\n')}
</html>`;

(async () => {
  let html = '';
  const types = { '.html': 'text/html', '.woff2': 'font/woff2', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml' };
  const server = http.createServer((req, res) => {
    const url = decodeURIComponent(req.url.split('?')[0]);
    if (url === '/__mockups') return res.end(html);
    let file = path.join(SITE, url);
    if (!file.startsWith(SITE)) return res.writeHead(403).end();
    if (fs.existsSync(file + '.html')) file += '.html';
    if (!fs.existsSync(file) || fs.statSync(file).isDirectory()) return res.writeHead(404).end();
    res.writeHead(200, { 'content-type': types[path.extname(file)] || 'application/octet-stream' });
    fs.createReadStream(file).pipe(res);
  }).listen(0);
  const base = `http://localhost:${server.address().port}`;
  const browser = await chromium.launch();
  try {
    // The site as a visitor sees it on a tablet, without the logo intro.
    const ctx = await browser.newContext({ viewport: { width: 1180, height: 820 }, reducedMotion: 'reduce' });
    const site = await ctx.newPage();
    await site.goto(`${base}/services`, { waitUntil: 'networkidle' });
    await site.evaluate(() => document.fonts.ready);
    const shot = 'data:image/png;base64,' + (await site.screenshot()).toString('base64');
    await ctx.close();

    html = page(shot);
    fs.mkdirSync(path.join(ROOT, 'em-tee-design-system/built'), { recursive: true });
    fs.writeFileSync(path.join(ROOT, 'em-tee-design-system/built/em-tee-mockups.html'), html.replace(/url\(\/fonts\//g, 'url(../brands/em-tee/website/fonts/'));
    const p = await browser.newPage({ viewport: { width: 1648, height: 900 } });
    await p.goto(`${base}/__mockups`, { waitUntil: 'networkidle' });
    await p.evaluate(() => document.fonts.ready);
    fs.mkdirSync(OUT, { recursive: true });
    for (const name of Object.keys(scenes)) {
      await p.locator(`svg.scene#${name}`).screenshot({ path: path.join(OUT, `${name}.png`) });
      console.log(`Saved ${path.relative(ROOT, path.join(OUT, name + '.png'))}`);
    }
  } finally {
    await browser.close();
    server.close();
  }
})().catch(e => { console.error(e); process.exit(1); });
