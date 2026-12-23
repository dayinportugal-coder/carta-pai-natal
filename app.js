(() => {
'use strict';
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const PUBLIC_BASE = 'https://dayinportugal-coder.github.io/carta-pai-natal/';
const SITE = 'dayinportugal-coder.github.io/carta-pai-natal';
const BRIDGE = () => (typeof window.AndroidBridge === 'object' || typeof window.AndroidBridge === 'function') ? window.AndroidBridge : null;
const IN_APP = () => !!BRIDGE() || location.hostname === 'appassets.androidplatform.net';
const appBase = () => IN_APP() ? PUBLIC_BASE : new URL('./', location.href).href.split('#')[0];
function haptic(ms = 12) { if (!matchMedia('(prefers-reduced-motion: reduce)').matches && typeof navigator.vibrate === 'function') { try { navigator.vibrate(ms); } catch (e) {} } }
const YEAR = (() => { const n = new Date(); return (n.getMonth() === 11 && n.getDate() > 26) ? n.getFullYear() + 1 : n.getFullYear(); })();

/* ---------- i18n ---------- */
const UI = {
 en: { brand:'✉ North Pole Mail', snowOn:'❄ Snow: on', snowOff:'❄ Snow: off', kicker:"Santa's Workshop · North Pole", h1:'A letter from Santa, just for your child',
  lead:'Type the name, one good deed from this year and the wished-for gift. In 2 minutes you get the letter, the Nice List Certificate and a wish list, ready to print or send.',
  cdLabel:'Time left until Christmas Eve night', days:'days', hours:'hours', mins:'min', secs:'sec', start:'Start the letter', trust:'Free · no sign-up · your data stays on your device',
  tLetter:'✉ Letter', tCert:'★ Certificate', tWish:'🎁 Wish list', tStory:'📖 Story to read', lStyle:'Letter style', sPerg:'Parchment', sFlor:'Forest', sAzul:'Azulejo',
  fName:"Child's name", phName:'e.g. Matilda', fAge:'Age', fCity:'Town', phCity:'e.g. Porto', fDeed:'One good thing they did this year', phDeed:'e.g. you learned to read and always helped set the table',
  hDeed:'Write it as if talking to the child ("you learned…", "you helped…").', fGift:'Wished-for gift', phGift:'e.g. a blue bicycle', fMsg:'Special message from Santa (optional)', phMsg:'e.g. Keep being a great big brother to Tom.',
  more:'More options: date, postmark and seal', fDate:'Letter date', fStamp:'Postmark text', fSeal:'Wax seal colour', cRed:'Red', cGreen:'Pine green', cGold:'Gold', cBlue:'Azulejo blue',
  fReason:'Reason on the certificate', phReason:'(if empty, uses the good deed)', fWishes:'Wishes (one per line, up to 6)', phWishes:'a blue bicycle\na dinosaur book', hWishes:'Empty lines are left for the child to write by hand.',
  reset:'Clear everything', download:'⬇ Save image', pdf:'📄 Save PDF', shareImg:'📤 Share image', print:'🖨 Print', share:'🔗 Send to family', pdfSaved:'PDF saved.', sharedImg:'Image ready to share.', read:'🔊 Read aloud', stop:'⏹ Stop',
  howT:'How to make the magic happen', how1t:'Write', how1:'Name, age, town, a good deed and the gift. The letter changes as you type.', how2t:'Print or send', how2:'Print on A4 ("actual size") or send the link to grandparents: it opens like a North Pole envelope.', how3t:'Leave it by the stocking', how3:'On the night of the 24th, the letter and certificate wait for the child on Christmas morning.',
  packK:'Premium print pack', packT:'Want the version for printing on nice paper?', pk1:'3 high-quality A4 PDF letters, fillable on your computer (Portuguese)', pk2:'Good Behaviour Certificate PDF', pk3:"Child's letter to Santa (2 sheets)", pk4:'2 "North Pole Mail" envelopes to print and fold', packBtn:'See the pack · €4.99', packNote:'Instant download. The app stays free forever.',
  asK:'Also free', asT:'Secret Santa & Christmas Eve list', asP:'Private Secret Santa draw, shared Christmas Eve shopping list and Christmas cards. No sign-up.', asBtn:'Open Secret Santa',
  faqT:'FAQ', q1:'Is it really free?', a1:'Yes. Create, print and send as many letters as you like. The premium pack is optional.', q2:"Where does the child's data go?", a2:'Nowhere. Everything happens on your phone or computer. The share link carries the data inside the link itself (after the #), which is never sent to any server.',
  q3:'How do I print in good quality?', a3:'Tap "Print / PDF", choose A4 and "actual size" (100%). 120 g/m² paper or heavier looks even better.', q4:'Does it work offline?', a4:'After the first visit, yes: you can install the app on your phone home screen.',
  foot:'Made with love in Portugal by Pedro Carvalho · Day in Portugal', ai:'Illustrations created with the help of AI tools; text and app made by us.', arrK:'North Pole Mail', arrTap:'Tap the envelope to open',
  arrived:n => n ? `A letter has arrived for ${n}!` : 'A letter has arrived!', copied:'Link copied! Paste it into WhatsApp, SMS or email.', saved:'Image saved.', needName:"Type the child's name first.", merry:'Merry Christmas!', cdAfter:'It is Christmas!', makeMine:'Make my own letter' },
 pt: { download:'⬇ Guardar imagem', pdf:'📄 Guardar PDF', shareImg:'📤 Partilhar imagem', print:'🖨 Imprimir', pdfSaved:'PDF guardado.', sharedImg:'Imagem pronta a partilhar.', snowOn:'❄ Neve: sim', snowOff:'❄ Neve: não', stop:'⏹ Parar', arrived:n => n ? `Chegou uma carta para ${n}!` : 'Chegou uma carta!', copied:'Link copiado! Cola-o no WhatsApp, SMS ou email.', saved:'Imagem guardada.', needName:'Escreve primeiro o nome da criança.', merry:'Feliz Natal!', cdAfter:'É Natal!', makeMine:'Fazer a minha carta' }
};
const PT_DEFAULTS = {}; // captured from HTML on load
let lang = localStorage.getItem('cpn_lang') || ((navigator.language || 'pt').toLowerCase().startsWith('pt') ? 'pt' : (location.hash.includes('lang=en') ? 'en' : 'pt'));
const t = k => (UI[lang] && UI[lang][k] !== undefined) ? UI[lang][k] : (UI.pt[k] !== undefined ? UI.pt[k] : PT_DEFAULTS[k]);
function applyLang() {
  document.documentElement.lang = lang === 'pt' ? 'pt-PT' : 'en';
  $$('[data-i18n]').forEach(el => { const k = el.dataset.i18n; const v = t(k); if (typeof v === 'string') el.textContent = v; });
  $$('[data-i18n-ph]').forEach(el => { const v = t(el.dataset.i18nPh); if (typeof v === 'string') el.placeholder = v; });
  $('#langBtn').textContent = lang === 'pt' ? 'EN' : 'PT';
  $('#langBtn').setAttribute('aria-label', lang === 'pt' ? 'Switch to English' : 'Mudar para português');
  updateSnowBtn();
  const f = $('#form');
  if (!f.date.dataset.touched) f.date.value = defDate();
  if (!f.stamp.dataset.touched) f.stamp.value = defStamp();
}
const MONTHS_PT = ['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'];
const defDate = () => lang === 'pt' ? `24 de dezembro de ${YEAR}` : `24 December ${YEAR}`;
const defStamp = () => lang === 'pt' ? 'CORREIO POLO NORTE' : 'NORTH POLE MAIL';

/* ---------- state ---------- */
const FIELDS = ['style','name','age','city','deed','gift','msg','date','stamp','seal','reason','wishes'];
function readForm() {
  const f = $('#form'), d = {};
  FIELDS.forEach(k => { d[k] = k === 'style' ? (f.querySelector('input[name=style]:checked') || {}).value : (f[k].value || '').trim(); });
  d.lang = lang; return d;
}
function writeForm(d) {
  const f = $('#form');
  FIELDS.forEach(k => {
    if (d[k] === undefined) return;
    if (k === 'style') { const r = f.querySelector(`input[name=style][value="${d.style}"]`); if (r && ['pergaminho','floresta','azulejo'].includes(d.style)) r.checked = true; }
    else { f[k].value = d[k]; if (k === 'date' || k === 'stamp') f[k].dataset.touched = d[k] ? '1' : ''; }
  });
}
const save = () => { try { localStorage.setItem('cpn_data', JSON.stringify(readForm())); } catch (e) {} };

/* ---------- canvas helpers ---------- */
const THEMES = {
  pergaminho: { ink:'#3b2418', acc:'#9e1b2b', gold:'#b8892f', rule:'#a8916a', top:330 },
  floresta:   { ink:'#2a2a1f', acc:'#1f5a3a', gold:'#b8892f', rule:'#8f9c82', top:330 },
  azulejo:    { ink:'#1c2a55', acc:'#1f4aa8', gold:'#1f4aa8', rule:'#8fa3d0', top:262 }
};
const SEALS = { red:['#c2323f','#7a1420','#f3d39a'], green:['#2f7a55','#143d2a','#f3d39a'], gold:['#e9c766','#9a7422','#5a3d0c'], blue:['#3c66c4','#173a85','#f1f5ff'] };
const imgs = {};
function loadImg(src) { if (imgs[src]) return imgs[src]; return imgs[src] = new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = src; }); }
const FONTS = ['600 40px Cinzel','400 20px Cinzel','400 30px EBG','italic 400 30px EBG','500 30px Cormorant','700 30px Cormorant','italic 500 30px Cormorant','60px GreatVibes','30px Caveat'];
const fontsReady = Promise.all(FONTS.map(f => document.fonts.load(f, 'Aãç'))).catch(() => {});

function ctr(ctx, txt, x, y, font, color, align = 'center', spacing = 0) {
  ctx.font = font; ctx.fillStyle = color; ctx.textAlign = align; ctx.textBaseline = 'alphabetic';
  if ('letterSpacing' in ctx) ctx.letterSpacing = spacing + 'px';
  ctx.fillText(txt, x, y); if ('letterSpacing' in ctx) ctx.letterSpacing = '0px';
}
function fitFont(ctx, txt, maxW, size, tmpl) { let s = size; ctx.font = tmpl(s); while (ctx.measureText(txt).width > maxW && s > 10) { s -= 2; ctx.font = tmpl(s); } return s; }
/* rich wrap: segs = [{t, k}] k in body|hl|em ; returns height, draws if draw */
function rich(ctx, segs, x, y, w, size, th, draw, justify = true) {
  const fonts = { body:`400 ${size}px EBG`, hl:`700 ${Math.round(size*1.08)}px Cormorant`, em:`italic 400 ${size}px EBG` };
  const cols = { body:th.ink, hl:th.acc, em:th.ink };
  const words = [];
  segs.forEach(s => { if (!s.t) return; s.t.split(/(\s+)/).forEach(p => { if (!p) return; if (/^\s+$/.test(p)) words.push({ sp:true }); else words.push({ t:p, k:s.k }); }); });
  ctx.font = fonts.body; const space = ctx.measureText(' ').width; const lh = size * 1.42;
  const lines = []; let cur = [], cw = 0, pendingSp = false;
  for (const wd of words) {
    if (wd.sp) { pendingSp = cur.length > 0; continue; }
    ctx.font = fonts[wd.k]; wd.w = ctx.measureText(wd.t).width;
    const add = (cur.length ? space : 0) + wd.w;
    if (cur.length && cw + add > w) { lines.push(cur); cur = [wd]; cw = wd.w; }
    else { if (cur.length && !pendingSp) { /* glue (punctuation after field) */ wd.glue = true; cw += wd.w; } else cw += add; cur.push(wd); }
    pendingSp = false;
  }
  if (cur.length) lines.push(cur);
  if (draw) lines.forEach((ln, i) => {
    const gaps = ln.filter((wd, j) => j > 0 && !wd.glue).length;
    const natural = ln.reduce((a, wd, j) => a + wd.w + (j > 0 && !wd.glue ? space : 0), 0);
    const extra = (justify && i < lines.length - 1 && gaps) ? Math.min((w - natural) / gaps, space * 2.2) : 0;
    let cx = x;
    ln.forEach((wd, j) => { if (j > 0 && !wd.glue) cx += space + extra; ctx.font = fonts[wd.k]; ctx.fillStyle = cols[wd.k]; ctx.textAlign = 'left'; ctx.fillText(wd.t, cx, y + size + i * lh); cx += wd.w; });
  });
  return lines.length * lh;
}
function waxSeal(ctx, x, y, r, key, label) {
  const [c1, c2, tc] = SEALS[key] || SEALS.red;
  ctx.save(); ctx.translate(x, y);
  ctx.shadowColor = 'rgba(0,0,0,.28)'; ctx.shadowBlur = r * .25; ctx.shadowOffsetY = r * .08;
  ctx.beginPath(); const n = 30;
  for (let i = 0; i <= n; i++) { const a = i / n * Math.PI * 2; const rr = r * (1 + .07 * Math.sin(i * 2.7) + .04 * Math.cos(i * 5.3)); ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); }
  const g = ctx.createRadialGradient(-r * .35, -r * .4, r * .1, 0, 0, r * 1.1); g.addColorStop(0, c1); g.addColorStop(1, c2);
  ctx.fillStyle = g; ctx.fill(); ctx.shadowColor = 'transparent';
  ctx.beginPath(); ctx.arc(0, 0, r * .72, 0, Math.PI * 2); ctx.strokeStyle = 'rgba(0,0,0,.25)'; ctx.lineWidth = r * .06; ctx.stroke();
  ctx.beginPath(); ctx.arc(0, 0, r * .66, 0, Math.PI * 2); ctx.strokeStyle = 'rgba(255,255,255,.18)'; ctx.lineWidth = r * .03; ctx.stroke();
  ctr(ctx, label, 0, r * .2, `600 ${Math.round(r * .58)}px Cinzel`, tc);
  ctx.restore();
}
function arcText(ctx, txt, r, start, font, color, inside = false) {
  ctx.font = font; ctx.fillStyle = color; ctx.textAlign = 'center';
  const total = ctx.measureText(txt).width; let a = start - (total / r) / 2 * (inside ? -1 : 1);
  for (const ch of txt) { const w = ctx.measureText(ch).width; const da = w / r * (inside ? -1 : 1); ctx.save(); ctx.rotate(a + da / 2); ctx.fillText(ch, 0, inside ? r : -r); ctx.restore(); a += da; }
}
function postmark(ctx, x, y, r, text, date, color) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(-0.21); ctx.globalAlpha = .78;
  ctx.strokeStyle = color; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.stroke();
  ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(0, 0, r * .62, 0, 7); ctx.stroke();
  arcText(ctx, (text || '').toUpperCase(), r * .8, 0, `600 ${Math.round(r * .2)}px Cinzel`, color);
  arcText(ctx, '★ ' + YEAR + ' ★', r * .8, Math.PI, `600 ${Math.round(r * .17)}px Cinzel`, color, true);
  ctr(ctx, '24', 0, -r * .05, `700 ${Math.round(r * .42)}px Cormorant`, color);
  ctr(ctx, lang === 'pt' ? 'DEZ' : 'DEC', 0, r * .32, `600 ${Math.round(r * .2)}px Cinzel`, color);
  ctx.lineWidth = 3;
  for (let k = 0; k < 4; k++) { ctx.beginPath(); for (let i = 0; i <= 40; i++) { const px = -r * 3.1 + i * (r * 2 / 40); const py = -r * .45 + k * r * .3 + Math.sin(i / 3) * 6; i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.stroke(); }
  ctx.restore();
}
function goldSeal(ctx, x, y, r) {
  ctx.save(); ctx.translate(x, y);
  ctx.fillStyle = '#9e1b2b';
  [[-1], [1]].forEach(([s]) => { ctx.save(); ctx.rotate(s * .32); ctx.beginPath(); ctx.moveTo(-r * .28, r * .4); ctx.lineTo(r * .28, r * .4); ctx.lineTo(r * .28, r * 1.75); ctx.lineTo(0, r * 1.5); ctx.lineTo(-r * .28, r * 1.75); ctx.closePath(); ctx.fill(); ctx.restore(); });
  ctx.shadowColor = 'rgba(0,0,0,.3)'; ctx.shadowBlur = r * .2; ctx.shadowOffsetY = r * .06;
  ctx.beginPath(); const n = 48; for (let i = 0; i <= n; i++) { const a = i / n * Math.PI * 2; const rr = i % 2 ? r * .9 : r; ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); }
  const g = ctx.createRadialGradient(-r * .3, -r * .35, r * .05, 0, 0, r); g.addColorStop(0, '#fff2bf'); g.addColorStop(.45, '#e2bb5c'); g.addColorStop(1, '#9a7422');
  ctx.fillStyle = g; ctx.fill(); ctx.shadowColor = 'transparent';
  ctx.strokeStyle = '#7d5d18'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(0, 0, r * .74, 0, 7); ctx.stroke();
  ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(0, 0, r * .5, 0, 7); ctx.stroke();
  arcText(ctx, lang === 'pt' ? 'BEM-COMPORTADOS' : 'NICE LIST', r * .6, 0, `600 ${Math.round(r * .12)}px Cinzel`, '#5a3d0c');
  arcText(ctx, lang === 'pt' ? 'POLO NORTE' : 'NORTH POLE', r * .6, Math.PI, `600 ${Math.round(r * .12)}px Cinzel`, '#5a3d0c', true);
  ctr(ctx, '★', 0, -r * .1, `${Math.round(r * .3)}px EBG`, '#5a3d0c');
  ctr(ctx, String(YEAR), 0, r * .22, `700 ${Math.round(r * .3)}px Cormorant`, '#5a3d0c');
  ctx.restore();
}
function ornament(ctx, x, y, w, color) {
  ctx.strokeStyle = color; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x - w / 2, y); ctx.lineTo(x - 18, y); ctx.moveTo(x + 18, y); ctx.lineTo(x + w / 2, y); ctx.stroke();
  ctx.save(); ctx.translate(x, y); ctx.rotate(Math.PI / 4); ctx.fillStyle = color; ctx.fillRect(-7, -7, 14, 14); ctx.restore();
}
function frame(ctx, W, H, th, style) {
  if (style === 'azulejo') { ctx.strokeStyle = th.acc; ctx.lineWidth = 3; [83, W - 83].forEach(x => { ctx.beginPath(); ctx.moveTo(x, 200); ctx.lineTo(x, H - 200); ctx.stroke(); }); ctx.lineWidth = 1.2; [95, W - 95].forEach(x => { ctx.beginPath(); ctx.moveTo(x, 200); ctx.lineTo(x, H - 200); ctx.stroke(); }); return; }
  ctx.strokeStyle = th.acc; ctx.lineWidth = 3.5; ctx.strokeRect(53, 53, W - 106, H - 106);
  ctx.strokeStyle = th.gold; ctx.lineWidth = 1.3; ctx.strokeRect(71, 71, W - 142, H - 142);
}
function credit(ctx, W, H, color) { ctr(ctx, SITE, W / 2, H - 22, '400 15px EBG', color); }

/* ---------- texts ---------- */
const val = (s, fb) => s ? s : fb;
function letterSegs(d) {
  const P = lang === 'pt';
  const name = val(d.name, P ? 'querida criança' : 'dear child');
  const out = [];
  out.push(P ? [{t:'Cheguei esta manhã à Oficina, aqui no Polo Norte, e a primeira coisa que fiz foi abrir o Grande Livro dos Bons Corações. Procurei o teu nome… e lá estava ele, com uma estrela dourada ao lado!',k:'body'}]
             : [{t:'I arrived at the Workshop this morning, here at the North Pole, and the very first thing I did was open the Great Book of Kind Hearts. I looked for your name… and there it was, with a golden star beside it!',k:'body'}]);
  const ageCity = [];
  if (P) {
    if (d.age && d.city) ageCity.push({t:'Os meus duendes têm olhos de águia e contaram-me tudo: já sei que tens ',k:'body'},{t:d.age+' anos',k:'hl'},{t:' e que vives em ',k:'body'},{t:d.city,k:'hl'},{t:'.',k:'body'});
    else if (d.age) ageCity.push({t:'Os meus duendes têm olhos de águia e contaram-me tudo: já sei que tens ',k:'body'},{t:d.age+' anos',k:'hl'},{t:' e que estás cada vez mais crescido no coração.',k:'body'});
    else if (d.city) ageCity.push({t:'Os meus duendes têm olhos de águia e contaram-me tudo: até sei que vives em ',k:'body'},{t:d.city,k:'hl'},{t:', uma terra muito especial.',k:'body'});
    else ageCity.push({t:'Os meus duendes têm olhos de águia e contaram-me tudo sobre ti.',k:'body'});
  } else {
    if (d.age && d.city) ageCity.push({t:'My elves have eagle eyes and told me everything: I know you are ',k:'body'},{t:d.age+' years old',k:'hl'},{t:' and that you live in ',k:'body'},{t:d.city,k:'hl'},{t:'.',k:'body'});
    else if (d.age) ageCity.push({t:'My elves have eagle eyes and told me everything: I know you are ',k:'body'},{t:d.age+' years old',k:'hl'},{t:' and growing kinder every day.',k:'body'});
    else if (d.city) ageCity.push({t:'My elves have eagle eyes and told me everything: I even know you live in ',k:'body'},{t:d.city,k:'hl'},{t:', a very special place.',k:'body'});
    else ageCity.push({t:'My elves have eagle eyes and told me all about you.',k:'body'});
  }
  out.push(ageCity);
  const deed = d.deed ? d.deed.replace(/[.!\s]+$/, '') : '';
  out.push(P ? (deed ? [{t:'Mas o que mais me deixou contente foi saber que, este ano, ',k:'body'},{t:deed,k:'hl'},{t:'. Que orgulho!',k:'body'}] : [{t:'Mas o que mais me deixou contente foi saber de todas as coisas boas que fizeste este ano. Que orgulho!',k:'body'}])
             : (deed ? [{t:'But what made me happiest was hearing that, this year, ',k:'body'},{t:deed,k:'hl'},{t:'. How proud I am!',k:'body'}] : [{t:'But what made me happiest was hearing about all the good things you did this year. How proud I am!',k:'body'}]));
  const gift = d.gift ? d.gift.replace(/[.!\s]+$/, '') : '';
  out.push(P ? [{t: gift ? 'O teu pedido chegou-me às mãos e li-o com muita atenção: ' : 'O teu pedido chegou-me às mãos e li-o com muita atenção.',k:'body'}, ...(gift ? [{t:gift,k:'hl'},{t:'.',k:'body'}] : []), {t:' Vou falar com os duendes e fazer o meu melhor. Mas lembra-te: o trenó leva muita coisa, por isso nem sempre consigo trazer tudo. O que nunca falha é a magia do Natal, e essa vive nos abraços, nas boas ações e nas gargalhadas cá de casa.',k:'body'}]
             : [{t: gift ? 'Your wish reached my hands and I read it very carefully: ' : 'Your wish reached my hands and I read it very carefully.',k:'body'}, ...(gift ? [{t:gift,k:'hl'},{t:'.',k:'body'}] : []), {t:" I will talk to the elves and do my very best. But remember: the sleigh carries a lot, so I can't always bring everything. What never fails is the magic of Christmas, and it lives in hugs, kind deeds and laughter at home.",k:'body'}]);
  if (d.msg) out.push([{t:d.msg,k:'em'}]);
  out.push(P ? [{t:'Na noite de 24, deixa o sapatinho junto à janela ou à lareira, uma cenoura para as renas e, se sobrar, uma fatia de bolo-rei para mim. Passo sem fazer barulho, por isso fecha os olhos!',k:'body'}]
             : [{t:'On the night of the 24th, leave your stocking by the window or the fireplace, a carrot for the reindeer and, if there is any left, a slice of cake for me. I will come by very quietly, so close your eyes!',k:'body'}]);
  return { name, paras: out };
}

/* ---------- renderers ---------- */
async function drawLetter(cv, d) {
  const W = 1240, H = 1754; cv.width = W; cv.height = H; const ctx = cv.getContext('2d');
  const th = THEMES[d.style] || THEMES.pergaminho; const P = lang === 'pt';
  ctx.drawImage(await loadImg(`./assets/bg/${d.style || 'pergaminho'}.jpg`), 0, 0, W, H);
  frame(ctx, W, H, th, d.style);
  let y = th.top;
  ctr(ctx, P ? 'OFICINA DO PAI NATAL' : "SANTA'S WORKSHOP", W / 2, y, '600 50px Cinzel', th.acc, 'center', 5);
  ctr(ctx, P ? 'POLO NORTE  ·  TERRA DAS RENAS' : 'NORTH POLE  ·  LAND OF THE REINDEER', W / 2, y + 40, '400 20px Cinzel', th.gold, 'center', 6);
  ornament(ctx, W / 2, y + 66, 420, th.gold);
  const L = 177, Wd = W - 354;
  y += 128;
  ctr(ctx, (P ? 'Polo Norte, ' : 'North Pole, ') + val(d.date, defDate()), L, y, 'italic 400 29px EBG', th.ink, 'left');
  postmark(ctx, W - 270, y - 30, 76, val(d.stamp, defStamp()), '', th.acc);
  const { name, paras } = letterSegs(d);
  y += 92;
  const gs = fitFont(ctx, (P ? 'Para ' : 'Dear ') + name + ',', Wd - 120, 84, s => `${s}px GreatVibes`);
  ctr(ctx, (P ? 'Para ' : 'Dear ') + name + ',', L, y, `${gs}px GreatVibes`, th.acc, 'left');
  y += 26;
  // auto-fit body between y and limit
  const limit = d.style === 'azulejo' ? 1360 : 1310;
  let size = 30, gap;
  const measure = s => { gap = s * .55; return paras.reduce((a, p) => a + rich(ctx, p, L, 0, Wd, s, th, false) + gap, 0) - gap; };
  while (size > 21 && y + measure(size) > limit) size -= 1;
  measure(size);
  paras.forEach(p => { y += rich(ctx, p, L, y, Wd, size, th, true) + gap; });
  y += 34;
  ctr(ctx, P ? 'Com um grande abraço,' : 'With a big hug,', L, y, `italic 400 ${size + 1}px EBG`, th.ink, 'left');
  y += 96;
  ctr(ctx, P ? 'Pai Natal' : 'Santa', L + 10, y, '112px GreatVibes', th.acc, 'left');
  waxSeal(ctx, L + Wd - 80, y - 40, 70, d.seal || (d.style === 'azulejo' ? 'blue' : 'red'), P ? 'PN' : 'SC');
  y += 54;
  ctr(ctx, P ? 'P.S.: As renas mandam-te um beijinho de focinho gelado!' : 'P.S. The reindeer send you a frosty-nosed kiss!', L, y, `italic 400 ${Math.max(20, size - 4)}px EBG`, th.ink, 'left');
  credit(ctx, W, H, th.rule);
}
async function drawCert(cv, d) {
  const W = 1754, H = 1240; cv.width = W; cv.height = H; const ctx = cv.getContext('2d'); const P = lang === 'pt';
  const th = { ink:'#3b2418', acc:'#9e1b2b', gold:'#b8892f', rule:'#a8916a' };
  ctx.drawImage(await loadImg('./assets/bg/cert.jpg'), 0, 0, W, H);
  ctx.strokeStyle = '#9e1b2b'; ctx.lineWidth = 4; ctx.strokeRect(46, 46, W - 92, H - 92);
  ctx.strokeStyle = '#b8892f'; ctx.lineWidth = 1.5; ctx.strokeRect(64, 64, W - 128, H - 128);
  ctr(ctx, P ? 'CERTIFICADO OFICIAL' : 'OFFICIAL CERTIFICATE', W / 2, 318, '600 62px Cinzel', th.acc, 'center', 8);
  ctr(ctx, P ? 'da Lista dos Bem-Comportados do Pai Natal' : "of Santa's Nice List", W / 2, 392, '64px GreatVibes', th.gold);
  ornament(ctx, W / 2, 430, 560, th.gold);
  ctr(ctx, P ? 'Certifica-se que' : 'This certifies that', W / 2, 500, 'italic 400 34px EBG', th.ink);
  const name = val(d.name, P ? 'o nome da criança' : "the child's name");
  const ns = fitFont(ctx, name, 1100, 150, s => `${s}px GreatVibes`);
  ctr(ctx, name, W / 2, 640, `${ns}px GreatVibes`, th.acc);
  ctx.strokeStyle = th.rule; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(W / 2 - 480, 668); ctx.lineTo(W / 2 + 480, 668); ctx.stroke();
  let who = '';
  if (P) who = d.age && d.city ? `de ${d.age} anos, de ${d.city},` : d.age ? `de ${d.age} anos,` : d.city ? `de ${d.city},` : '';
  else who = d.age && d.city ? `aged ${d.age}, from ${d.city},` : d.age ? `aged ${d.age},` : d.city ? `from ${d.city},` : '';
  let yy = 722;
  if (who) { ctr(ctx, who, W / 2, yy, '400 34px EBG', th.ink); yy += 50; }
  const reason = (d.reason || d.deed || '').replace(/[.!\s]+$/, '');
  const line = d.reason ? (P ? 'consta este ano na Lista dos Bem-Comportados por:' : "is on this year's Nice List for:") : (reason ? (P ? 'consta este ano na Lista dos Bem-Comportados. No Grande Livro ficou escrito:' : "is on this year's Nice List. In the Great Book it is written:") : (P ? 'consta este ano na Lista dos Bem-Comportados, com todo o mérito.' : "is on this year's Nice List, with full honours."));
  ctr(ctx, line, W / 2, yy, '400 34px EBG', th.ink); yy += 54;
  if (reason) { const rs = fitFont(ctx, '«' + reason + '»', 1150, 40, s => `700 ${s}px Cormorant`); ctr(ctx, P ? '«' + reason + '»' : '“' + reason + '”', W / 2, yy, `700 ${rs}px Cormorant`, th.acc); yy += 54; }
  ctr(ctx, (P ? 'Dado na Oficina do Polo Norte, a ' : 'Given at the North Pole Workshop on ') + val(d.date, defDate()) + '.', W / 2, yy, 'italic 400 28px EBG', th.ink);
  // signatures
  const sy = 1040;
  ctr(ctx, P ? 'Pai Natal' : 'Santa', 460, sy - 14, '84px GreatVibes', th.acc);
  ctr(ctx, P ? 'Faísca' : 'Sparkle', W - 460, sy - 18, '70px Caveat', '#1f5a3a');
  ctx.strokeStyle = th.ink; ctx.lineWidth = 1.5;
  [[460], [W - 460]].forEach(([x]) => { ctx.beginPath(); ctx.moveTo(x - 190, sy); ctx.lineTo(x + 190, sy); ctx.stroke(); });
  ctr(ctx, P ? 'PAI NATAL' : 'SANTA CLAUS', 460, sy + 34, '400 20px Cinzel', th.gold, 'center', 4);
  ctr(ctx, P ? 'DUENDE-CHEFE DA LISTA' : 'HEAD ELF OF THE LIST', W - 460, sy + 34, '400 20px Cinzel', th.gold, 'center', 4);
  goldSeal(ctx, W / 2, 990, 110);
  credit(ctx, W, H, th.rule);
}
async function drawWish(cv, d) {
  const W = 1240, H = 1754; cv.width = W; cv.height = H; const ctx = cv.getContext('2d'); const P = lang === 'pt';
  const style = d.style || 'floresta'; const th = THEMES[style];
  ctx.drawImage(await loadImg(`./assets/bg/${style}.jpg`), 0, 0, W, H); frame(ctx, W, H, th, style);
  let y = th.top;
  ctr(ctx, P ? 'A MINHA LISTA DE DESEJOS' : 'MY CHRISTMAS WISH LIST', W / 2, y, '600 46px Cinzel', th.acc, 'center', 4);
  ctr(ctx, P ? 'para o Pai Natal · Natal de ' + YEAR : 'for Santa · Christmas ' + YEAR, W / 2, y + 52, '52px GreatVibes', th.gold);
  ornament(ctx, W / 2, y + 86, 420, th.gold);
  const L = 177, R = W - 177; y += 170;
  ctr(ctx, (P ? 'Nome: ' : 'Name: '), L, y, 'italic 400 32px EBG', th.ink, 'left');
  ctx.font = 'italic 400 32px EBG'; const nx = L + ctx.measureText(P ? 'Nome: ' : 'Name: ').width + 6;
  ctr(ctx, d.name || '', nx, y, '52px Caveat', th.acc, 'left');
  ctx.strokeStyle = th.rule; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(nx, y + 10); ctx.lineTo(R, y + 10); ctx.stroke();
  y += 76;
  const wishes = (d.wishes || d.gift || '').split('\n').map(s => s.trim()).filter(Boolean).slice(0, 6);
  for (let i = 0; i < 6; i++) {
    y += 86;
    ctr(ctx, '★', L + 8, y, '34px EBG', th.gold, 'left');
    ctr(ctx, String(i + 1) + '.', L + 52, y, '700 34px Cormorant', th.acc, 'left');
    if (wishes[i]) { const s = fitFont(ctx, wishes[i], R - L - 120, 50, z => `${z}px Caveat`); ctr(ctx, wishes[i], L + 100, y - 2, `${s}px Caveat`, th.ink, 'left'); }
    ctx.strokeStyle = th.rule; ctx.beginPath(); ctx.moveTo(L + 100, y + 12); ctx.lineTo(R, y + 12); ctx.stroke();
  }
  y += 110;
  ctr(ctx, P ? 'Este ano portei-me bem porque…' : 'This year I was good because…', L, y, 'italic 400 32px EBG', th.ink, 'left');
  const deed = (d.deed || '').replace(/[.!\s]+$/, '');
  const deedTxt = deed ? (P ? deed.replace(/^aprendeste/i, 'aprendi').replace(/^ajudaste/i, 'ajudei').replace(/^foste/i, 'fui').replace(/^fizeste/i, 'fiz') : deed.replace(/^you /i, 'I ')) : '';
  for (let i = 0; i < 2; i++) { y += 66; ctx.strokeStyle = th.rule; ctx.beginPath(); ctx.moveTo(L, y + 12); ctx.lineTo(R, y + 12); ctx.stroke(); }
  if (deedTxt) { const s = fitFont(ctx, deedTxt, R - L, 46, z => `${z}px Caveat`); ctr(ctx, deedTxt, L, y - 66, `${s}px Caveat`, th.ink, 'left'); }
  y += 110;
  ctr(ctx, P ? 'Assinatura:' : 'Signed:', L, y, 'italic 400 30px EBG', th.ink, 'left');
  ctx.beginPath(); ctx.moveTo(L + 160, y + 10); ctx.lineTo(L + 560, y + 10); ctx.stroke();
  waxSeal(ctx, R - 90, y - 30, 66, d.seal || (style === 'azulejo' ? 'blue' : 'red'), '★');
  credit(ctx, W, H, th.rule);
}
function storyHTML(d) {
  const P = lang === 'pt'; const n = esc(val(d.name, P ? 'querida criança' : 'dear child'));
  const gift = d.gift ? esc(d.gift.replace(/[.!\s]+$/, '')) : ''; const deed = d.deed ? esc(d.deed.replace(/[.!\s]+$/, '')) : '';
  const city = d.city ? esc(d.city) : '';
  if (P) return `<h3>A noite em que o Pai Natal leu o teu nome</h3>
<p>Lá longe, no Polo Norte, onde a neve brilha como açúcar, o Pai Natal acendeu a lareira da Oficina e abriu o Grande Livro dos Bons Corações.</p>
<p>Folheou devagar, página a página, até que parou e sorriu. Ali estava, escrito a dourado: <b>${n}</b>${city ? `, de <b>${city}</b>` : ''}.</p>
<p>— Faísca! — chamou ele ao duende-chefe. — Lembras-te disto? ${deed ? `Este ano, ${deed}!` : 'Este ano foi um ano cheio de coisas boas!'}</p>
<p>O Faísca deu um salto de alegria e os guizos do gorro tilintaram. — Lembro-me, Pai Natal! Até as renas bateram as patas de contentes.</p>
${gift ? `<p>O Pai Natal pegou na pena e anotou com cuidado: <b>${gift}</b>. — Vamos fazer o nosso melhor — disse —, mas o mais importante já ${n} tem: um coração cheio de magia.</p>` : `<p>O Pai Natal pegou na pena e escreveu uma nota especial ao lado do teu nome: «coração cheio de magia».</p>`}
${d.msg ? `<p><i>E deixou um recado só para ti: ${esc(d.msg)}</i></p>` : ''}
<p>Agora, na noite de 24, o trenó vai cruzar o céu. Se ouvires um guizo ao longe, fecha os olhos e sorri: é o Pai Natal a dizer-te boa noite.</p>
<p class="sig">Pai Natal</p>`;
  return `<h3>The night Santa read your name</h3>
<p>Far away at the North Pole, where the snow sparkles like sugar, Santa lit the Workshop fire and opened the Great Book of Kind Hearts.</p>
<p>He turned the pages slowly until he stopped and smiled. There it was, written in gold: <b>${n}</b>${city ? `, from <b>${city}</b>` : ''}.</p>
<p>"Sparkle!" he called to the head elf. "Do you remember this? ${deed ? `This year, ${deed}!` : 'This year was full of good things!'}"</p>
<p>Sparkle jumped for joy and the bells on his hat jingled. "I remember, Santa! Even the reindeer stamped their hooves."</p>
${gift ? `<p>Santa took his quill and carefully wrote down: <b>${gift}</b>. "We'll do our very best," he said, "but ${n} already has the most important thing: a heart full of magic."</p>` : `<p>Santa took his quill and wrote a special note beside your name: "a heart full of magic".</p>`}
${d.msg ? `<p><i>And he left a message just for you: ${esc(d.msg)}</i></p>` : ''}
<p>Now, on the night of the 24th, the sleigh will cross the sky. If you hear a bell far away, close your eyes and smile: it's Santa saying goodnight.</p>
<p class="sig">Santa</p>`;
}
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]));

/* ---------- UI ---------- */
let doc = 'letter', renderTok = 0;
const cv = $('#doc');
async function render() {
  const d = readForm(); const tok = ++renderTok;
  $$('.docopt').forEach(el => el.classList.toggle('show', el.dataset.for === doc));
  const isStory = doc === 'story';
  $('#docView').hidden = isStory; $('#storyView').hidden = !isStory;
  $('#readBtn').hidden = !(isStory && 'speechSynthesis' in window);
  $('#dlBtn').hidden = isStory; $('#pdfBtn').hidden = isStory; $('#imgShareBtn').hidden = isStory;
  if (isStory) { $('#storyView').innerHTML = storyHTML(d); return; }
  await fontsReady;
  const off = document.createElement('canvas');
  if (doc === 'letter') await drawLetter(off, d); else if (doc === 'cert') await drawCert(off, d); else await drawWish(off, d);
  if (tok !== renderTok) return;
  cv.width = off.width; cv.height = off.height; cv.getContext('2d').drawImage(off, 0, 0);
  cv.classList.toggle('land', off.width > off.height);
}
let deb; const schedule = () => { clearTimeout(deb); deb = setTimeout(() => { render(); save(); }, 120); };
function toast(msg) { const el = $('#toast'); el.textContent = msg; clearTimeout(toast.t); toast.t = setTimeout(() => el.textContent = '', 4000); }
const fname = () => { const n = (readForm().name || 'crianca').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/gi, '-').toLowerCase(); return ({ letter: lang === 'pt' ? 'carta-pai-natal' : 'santa-letter', cert: lang === 'pt' ? 'certificado' : 'certificate', wish: lang === 'pt' ? 'lista-desejos' : 'wish-list' })[doc] + '-' + n + '.png'; };
const blobToB64 = blob => new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(String(r.result || '').split(',')[1] || ''); r.onerror = rej; r.readAsDataURL(blob); });
const canvasBlob = (type, q) => new Promise(res => cv.toBlob(res, type, q));
async function saveBlob(blob, name) {
  const b = BRIDGE();
  if (b && b.saveFile) { b.saveFile(name, blob.type || 'application/octet-stream', await blobToB64(blob)); return; }
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
}
async function download() {
  haptic();
  const b = await canvasBlob('image/png'); if (!b) return;
  await saveBlob(b, fname()); toast(t('saved'));
}
/* PDF A4 gerado no dispositivo (imagem JPEG incorporada, sem bibliotecas externas) */
async function jpegPdf(jpeg, imgW, imgH, landscape) {
  const pw = landscape ? 841.89 : 595.28, ph = landscape ? 595.28 : 841.89;
  const enc = new TextEncoder(); const parts = []; const offsets = []; let len = 0;
  const push = x => { const u = typeof x === 'string' ? enc.encode(x) : x; parts.push(u); len += u.length; };
  const obj = (n, body, stream) => { offsets[n] = len; push(n + ' 0 obj\n' + body + '\n'); if (stream) { push('stream\n'); push(stream); push('\nendstream\n'); } push('endobj\n'); };
  push('%PDF-1.4\n%\xE2\xE3\xCF\xD3\n');
  obj(1, '<< /Type /Catalog /Pages 2 0 R >>');
  obj(2, '<< /Type /Pages /Kids [3 0 R] /Count 1 >>');
  obj(3, '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ' + pw + ' ' + ph + '] /Resources << /XObject << /Im0 4 0 R >> /ProcSet [/PDF /ImageC] >> /Contents 5 0 R >>');
  obj(4, '<< /Type /XObject /Subtype /Image /Width ' + imgW + ' /Height ' + imgH + ' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ' + jpeg.length + ' >>', jpeg);
  const content = 'q ' + pw + ' 0 0 ' + ph + ' 0 0 cm /Im0 Do Q';
  obj(5, '<< /Length ' + content.length + ' >>', content);
  const xref = len;
  let x = 'xref\n0 6\n0000000000 65535 f \n';
  for (let i = 1; i <= 5; i++) x += String(offsets[i]).padStart(10, '0') + ' 00000 n \n';
  push(x + 'trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n' + xref + '\n%%EOF\n');
  return new Blob(parts, { type: 'application/pdf' });
}
async function downloadPdf() {
  haptic();
  const jb = await canvasBlob('image/jpeg', .95); if (!jb) return;
  const pdf = await jpegPdf(new Uint8Array(await jb.arrayBuffer()), cv.width, cv.height, cv.width > cv.height);
  await saveBlob(pdf, fname().replace(/\.png$/, '.pdf')); toast(t('pdfSaved'));
}
async function shareImage() {
  haptic();
  const d = readForm();
  const text = lang === 'pt' ? 'Uma carta do Polo Norte' + (d.name ? ' para ' + d.name : '') + '! ✉️🎅' : 'A letter from the North Pole' + (d.name ? ' for ' + d.name : '') + '! ✉️🎅';
  const blob = await canvasBlob('image/png'); if (!blob) return;
  const b = BRIDGE();
  if (b && b.sharePngBase64) { b.sharePngBase64(await blobToB64(blob), fname(), text); return; }
  if (typeof File !== 'undefined' && navigator.canShare && navigator.share) {
    try { const file = new File([blob], fname(), { type: 'image/png' }); if (navigator.canShare({ files: [file] })) { await navigator.share({ files: [file], title: text, text }); return; } } catch (e) { if (e && e.name === 'AbortError') return; }
  }
  await saveBlob(blob, fname()); toast(t('saved'));
}
function doPrint() {
  const pa = $('#printArea'); pa.className = ''; pa.innerHTML = '';
  if (doc === 'story') { pa.innerHTML = `<div class="storyprint">${storyHTML(readForm())}</div>`; }
  else { const land = cv.width > cv.height; pa.classList.add(land ? 'land' : 'port'); const im = new Image(); im.src = cv.toDataURL('image/jpeg', .95); im.alt = ''; pa.appendChild(im); }
  haptic();
  const b = BRIDGE();
  const go = () => { if (b && b.printPage) b.printPage(); else window.print(); };
  const img = pa.querySelector('img');
  if (img && !img.complete) { img.onload = () => setTimeout(go, 60); img.onerror = go; } else setTimeout(go, 250);
}
/* share link: data in URL fragment, never sent to a server */
const b64e = s => btoa(String.fromCharCode(...new TextEncoder().encode(s))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const b64d = s => new TextDecoder().decode(Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0)));
async function share() {
  const d = readForm(); if (!d.name) { toast(t('needName')); $('#form').name.focus(); return; }
  const url = `${appBase()}#c=${b64e(JSON.stringify(d))}`;
  const text = lang === 'pt' ? `Chegou uma carta do Polo Norte para ${d.name}! ✉️🎅` : `A letter from the North Pole has arrived for ${d.name}! ✉️🎅`;
  haptic();
  const br = BRIDGE();
  if (br && br.shareText) { br.shareText(text, text + ' ' + url); return; }
  if (navigator.share && matchMedia('(pointer:coarse)').matches) { try { await navigator.share({ title: text, text, url }); return; } catch (e) { if (e && e.name === 'AbortError') return; } }
  try { await navigator.clipboard.writeText(text + ' ' + url); toast(t('copied')); }
  catch (e) { window.prompt(t('copied'), url); }
}
function readAloud() {
  const s = window.speechSynthesis; if (s.speaking) { s.cancel(); $('#readBtn').textContent = t('read'); return; }
  const u = new SpeechSynthesisUtterance($('#storyView').innerText); u.lang = lang === 'pt' ? 'pt-PT' : 'en-GB'; u.rate = .92;
  const v = s.getVoices().find(v => v.lang && v.lang.toLowerCase() === u.lang.toLowerCase()); if (v) u.voice = v;
  u.onend = () => $('#readBtn').textContent = t('read'); s.speak(u); $('#readBtn').textContent = t('stop');
}
/* countdown */
function tick() {
  const now = new Date(); let target = new Date(now.getFullYear(), 11, 25, 0, 0, 0);
  const xmasDay = now.getMonth() === 11 && now.getDate() === 25;
  if (xmasDay) { $('#cdLabel').textContent = t('merry'); ['D','H','M','S'].forEach(k => $('#cd' + k).textContent = '0'); return; }
  if (now > target) target = new Date(now.getFullYear() + 1, 11, 25);
  let s = Math.floor((target - now) / 1000); const D = Math.floor(s / 86400); s %= 86400;
  $('#cdD').textContent = D; $('#cdH').textContent = String(Math.floor(s / 3600)).padStart(2, '0'); $('#cdM').textContent = String(Math.floor(s % 3600 / 60)).padStart(2, '0'); $('#cdS').textContent = String(s % 60).padStart(2, '0');
}
/* snow */
let snowOn = localStorage.getItem('cpn_snow') !== 'off' && !matchMedia('(prefers-reduced-motion: reduce)').matches;
function updateSnowBtn() { const b = $('#snowBtn'); b.textContent = snowOn ? t('snowOn') : t('snowOff'); b.setAttribute('aria-pressed', String(snowOn)); }
const sc = $('#snow'), sx = sc.getContext('2d'); let flakes = [];
function resizeSnow() { sc.width = innerWidth * devicePixelRatio; sc.height = innerHeight * devicePixelRatio; const n = Math.min(110, Math.round(innerWidth / 12)); flakes = Array.from({ length: n }, () => ({ x: Math.random() * sc.width, y: Math.random() * sc.height, r: (Math.random() * 2.2 + .8) * devicePixelRatio, v: (Math.random() * .6 + .35) * devicePixelRatio, w: Math.random() * 6.28 })); }
function snowLoop() {
  sx.clearRect(0, 0, sc.width, sc.height);
  if (snowOn && !document.hidden) { sx.fillStyle = 'rgba(255,255,255,.75)'; flakes.forEach(f => { f.y += f.v; f.w += .01; f.x += Math.sin(f.w) * .4; if (f.y > sc.height) { f.y = -5; f.x = Math.random() * sc.width; } sx.beginPath(); sx.arc(f.x, f.y, f.r, 0, 7); sx.fill(); }); requestAnimationFrame(snowLoop); }
}
/* arrival (shared link) */
function openShared(d) {
  if (d.lang && d.lang !== lang) { lang = d.lang; applyLang(); }
  writeForm(d); applyLang();
  $('#arrTitle').textContent = t('arrived')(d.name);
  $('#arrival').hidden = false; document.body.style.overflow = 'hidden';
  $('#envBtn').addEventListener('click', () => {
    haptic([18, 40, 18]);
    $('#envBtn').classList.add('open');
    setTimeout(() => { $('#arrival').hidden = true; document.body.style.overflow = ''; history.replaceState(null, '', location.pathname); setDoc('letter'); document.getElementById('oficina').scrollIntoView(); }, 1500);
  }, { once: true });
}
function setDoc(k) { doc = k; $$('.tab').forEach(b => { const on = b.dataset.doc === k; b.classList.toggle('active', on); b.setAttribute('aria-selected', String(on)); }); if (window.speechSynthesis) speechSynthesis.cancel(); render(); }

function init() {
  $$('[data-i18n]').forEach(el => PT_DEFAULTS[el.dataset.i18n] = el.textContent);
  $$('[data-i18n-ph]').forEach(el => PT_DEFAULTS[el.dataset.i18nPh] = el.placeholder);
  const f = $('#form');
  let shared = null;
  if (location.hash.startsWith('#c=')) { try { shared = JSON.parse(b64d(location.hash.slice(3))); } catch (e) { shared = null; } }
  if (!shared) { try { const s = JSON.parse(localStorage.getItem('cpn_data') || 'null'); if (s) writeForm(s); } catch (e) {} }
  applyLang();
  f.addEventListener('input', e => { if (e.target.name === 'date' || e.target.name === 'stamp') e.target.dataset.touched = e.target.value ? '1' : ''; schedule(); });
  f.addEventListener('change', schedule);
  f.addEventListener('submit', e => e.preventDefault());
  $$('.tab').forEach(b => b.addEventListener('click', () => { haptic(8); setDoc(b.dataset.doc); }));
  $$('.sw input, #langBtn, #snowBtn').forEach(b => b.addEventListener('click', () => haptic(8)));
  $('#langBtn').addEventListener('click', () => { lang = lang === 'pt' ? 'en' : 'pt'; localStorage.setItem('cpn_lang', lang); applyLang(); render(); });
  $('#snowBtn').addEventListener('click', () => { snowOn = !snowOn; localStorage.setItem('cpn_snow', snowOn ? 'on' : 'off'); updateSnowBtn(); if (snowOn) snowLoop(); else sx.clearRect(0, 0, sc.width, sc.height); });
  $('#dlBtn').addEventListener('click', download);
  $('#pdfBtn').addEventListener('click', downloadPdf);
  $('#imgShareBtn').addEventListener('click', shareImage);
  $('#printBtn').addEventListener('click', doPrint);
  $('#shareBtn').addEventListener('click', share);
  $('#readBtn').addEventListener('click', readAloud);
  $('#resetBtn').addEventListener('click', () => { f.reset(); f.date.dataset.touched = ''; f.stamp.dataset.touched = ''; localStorage.removeItem('cpn_data'); applyLang(); render(); });
  document.addEventListener('visibilitychange', () => { if (!document.hidden && snowOn) snowLoop(); });
  addEventListener('resize', resizeSnow); resizeSnow(); updateSnowBtn(); if (snowOn) snowLoop();
  tick(); setInterval(tick, 1000);
  if (shared) openShared(shared);
  render();
  if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('./sw.js').catch(() => {});
}
init();
})();
