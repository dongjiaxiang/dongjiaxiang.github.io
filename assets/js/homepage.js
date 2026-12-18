const root = document.documentElement;
const canvas = document.querySelector('#surface');
const theme = document.querySelector('#theme');
const language = document.querySelector('#language');
const nav = document.querySelector('#nav');
const toggle = document.querySelector('#toggle');
root.classList.add('js');

let themeTimer;
let manualUntil = 0;

function renderTheme(mode) {
  const changed = root.dataset.theme !== mode;
  root.dataset.theme = mode;
  const dark = mode === 'dark';
  theme.setAttribute('aria-pressed', String(dark));
  theme.querySelector('use').setAttribute('href', dark ? '#sun' : '#moon');
  if (changed) drawSurface();
}

function syncTheme() {
  const now = Date.now();
  const schedule = beijingTheme(now);
  if (now >= manualUntil) renderTheme(schedule.theme);
  clearTimeout(themeTimer);
  themeTimer = setTimeout(syncTheme, schedule.nextChange - now);
}

theme.addEventListener('click', () => {
  manualUntil = beijingTheme().nextChange;
  renderTheme(root.dataset.theme === 'dark' ? 'light' : 'dark');
});
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) syncTheme();
});
window.addEventListener('pageshow', syncTheme);

function setMenu(open) {
  toggle.setAttribute('aria-expanded', String(open));
  toggle.querySelector('use').setAttribute('href', open ? '#close' : '#menu');
  nav.classList.toggle('open', open);
}
toggle.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
document.addEventListener('click', event => {
  if (nav.classList.contains('open') && !toggle.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    setMenu(false);
    toggle.focus();
  }
});

const sections = [...nav.querySelectorAll('a')].map(link => ({
  link, section: document.querySelector(link.hash)
}));
function highlightSection() {
  const bottom = window.scrollY + innerHeight >= root.scrollHeight - 2;
  // On tall screens, multiple anchors can reach the same scroll limit.
  const target = bottom && sections.find(entry => entry.link.hash === location.hash &&
    entry.section.getBoundingClientRect().top >= parseFloat(getComputedStyle(root).scrollPaddingTop) - 1);
  const active = bottom ? target || sections[sections.length - 1] :
    sections.filter(({ section }) => section.getBoundingClientRect().top < 110).pop();
  language.hash = active && active.link.hash !== '#about' ? active.link.hash : '';
  sections.forEach(entry => {
    if (entry === active) entry.link.setAttribute('aria-current', 'location');
    else entry.link.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll', highlightSection, { passive: true });
window.addEventListener('resize', highlightSection);
window.addEventListener('hashchange', highlightSection);
highlightSection();

const query = document.querySelector('#query');
const year = document.querySelector('#year');
const groups = document.querySelectorAll('.group');
const papers = [...document.querySelectorAll('article')].map(row => ({
  row, text: (row.textContent + ' ' + (row.dataset.alt || '')).toLowerCase().replace(/[*#]/g, '').replace(/\s+/g, ' ')
}));

function filterPapers() {
  const terms = query.value.trim().toLowerCase().split(/\s+/);
  let count = 0;
  papers.forEach(({row, text}) => {
    const matches = (!year.value || year.value === row.dataset.year) && terms.every(term => text.includes(term));
    row.hidden = !matches;
    if (matches) count++;
  });
  groups.forEach(group => { group.hidden = !group.querySelector('article:not([hidden])'); });
  document.querySelector('#empty').hidden = count > 0;
  document.querySelector('.legend').hidden = !count;
  document.querySelector('#status').textContent = root.lang === 'zh-CN'
    ? count + ' 篇论文'
    : count + (count === 1 ? ' publication' : ' publications');
  highlightSection();
}
query.addEventListener('input', filterPapers);
year.addEventListener('change', filterPapers);
document.querySelector('#reset').addEventListener('click', () => {
  query.value = year.value = '';
  filterPapers();
  query.focus();
});
// Pass only the current tab's filters and temporary theme to the other language.
const switchKey = 'homepage-language-switch';
language.addEventListener('click', () => {
  try {
    sessionStorage.setItem(switchKey, JSON.stringify({
      lang: language.lang, time: Date.now(), query: query.value, year: year.value,
      mode: root.dataset.theme, manualUntil
    }));
  } catch { /* The ordinary link also works with storage disabled. */ }
});
try {
  const state = JSON.parse(sessionStorage.getItem(switchKey));
  sessionStorage.removeItem(switchKey);
  if (state && state.lang === root.lang && Date.now() - state.time < 30000) {
    query.value = state.query;
    year.value = state.year;
    if (state.manualUntil > Date.now()) {
      manualUntil = state.manualUntil;
      renderTheme(state.mode);
    }
  }
} catch { /* Use defaults when storage is unavailable. */ }
document.querySelector('.filters').hidden = false;
filterPapers();

// A synthetic time-series surface. Draw once per size or palette change.
function drawSurface() {
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  const scale = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = width * scale;
  canvas.height = height * scale;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  ctx.scale(scale, scale);
  const dark = root.dataset.theme === 'dark';
  const period = Math.max(720, width);
  const x0 = (period - width) * .58;
  const fade = ctx.createLinearGradient(0, 0, 0, height);
  fade.addColorStop(0, 'rgba(0,0,0,.6)');
  fade.addColorStop(.28, '#000');
  fade.addColorStop(.72, '#000');
  fade.addColorStop(1, 'transparent');

  const hue = ctx.createLinearGradient(0,0,width,0);
  const colors = dark ? ['#636afa','#4784ff','#47d5ff','#4680ff','#ab87ff','#5373ff'] :
    ['#474be2','#345ee9','#0091d9','#244ff8','#8340f4','#6752e8'];
  colors.forEach((color,i) => hue.addColorStop(i / (colors.length-1),color));
  ctx.fillStyle = dark ? '#4871ba' : '#3d63c6';
  ctx.globalAlpha = dark ? .18 : .12;
  for(let x = 16; x < width; x += 44) ctx.fillRect(x,0,.65,height);
  for(let y = 16; y < height; y += 44) ctx.fillRect(0,y,width,.65);
  ctx.globalAlpha = .46;
  for(let x = 60; x < width; x += 176) {
    for(let y = 16; y < height; y += 88) {
      ctx.fillRect(x-3,y,7,1);
      ctx.fillRect(x,y-3,1,7);
    }
  }

  function value(x,z) {
    const t = (x+x0)/period;
    const p = t + .072*z;
    const wave = Math.sin(p*15 + 1.6*z) * .11 + Math.cos(p*31 - 3*z) * .062;
    const crest = (center, spread) => Math.exp(-Math.pow((p-center)/spread,2));
    return height * (.56 + z*.44 + wave - .255*crest(.31,.055) - .268*crest(.696,.072)
      + .06*Math.sin(51*p+6*z) - .245*crest(.91,.04));
  }
  ctx.strokeStyle = hue;
  ctx.fillStyle = hue;
  ctx.lineWidth = .75;
  const rows = Math.round(height / 3.2);
  const step = width < 700 ? 3.6 : 4.6;
  for(let i = 0; i <= rows; i++) {
    const z = i/rows;
    const alpha = .38 + .58 * Math.sin(z*Math.PI);
    ctx.globalAlpha = (dark ? .36 : .25)*alpha;
    ctx.beginPath();
    for(let x = 0; x <= width+step; x += step) ctx.lineTo(x,value(x,z));
    ctx.stroke();
    ctx.globalAlpha = (dark ? 1 : .84)*alpha;
    const r = .66 + z*.5;
    ctx.beginPath();
    for(let x = -step + (step*i*.18)%step; x <= width; x += step) {
      const y = value(x,z);
      ctx.moveTo(x+r,y);
      ctx.arc(x,y,r,0,2*Math.PI);
    }
    ctx.fill();
  }
  // Pick out samples on a single slice of the surface.
  ctx.strokeStyle = hue;
  ctx.lineWidth = 1.2;
  ctx.globalAlpha = .95;
  ctx.beginPath();
  for(let x = 0; x <= width; x++) ctx.lineTo(x,value(x,.26));
  ctx.stroke();
  for(const t of [.056,.282,.438,.565,.68,.79,.935]) {
    const x = period*t-x0;
    const y = value(x,.26);
    ctx.globalAlpha = .32;
    ctx.fillRect(x,y,1,height-y);
    ctx.globalAlpha = 1;
    ctx.beginPath();
    ctx.arc(x,y,4,0,Math.PI*2);
    ctx.fill();
    ctx.save();
    ctx.fillStyle = 'white';
    ctx.beginPath();
    ctx.arc(x,y,2,0,Math.PI*2);
    ctx.fill();
    ctx.restore();
  }
  ctx.globalCompositeOperation = 'destination-in';
  ctx.fillStyle = fade;
  ctx.fillRect(0,0,width,height);
}
new ResizeObserver(drawSurface).observe(canvas);
syncTheme();
theme.hidden = false;

// Both language editions use one counter. Exclude local previews, query strings and fragments.
async function showTraffic() {
  const site = new URL(document.querySelector('link[hreflang="x-default"]').href);
  if (location.origin !== site.origin || navigator.globalPrivacyControl || navigator.doNotTrack === '1') return;

  // Match Vercount’s per-browser flag. It holds no unique identifier.
  const key = 'vercount_uv_' + site.host.replace(/[^a-zA-Z0-9_-]/g, '_');
  const isNewUv = navigator.cookieEnabled && !document.cookie.split('; ').includes(key + '=1');
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 6000);
  try {
    const response = await fetch('https://events.vercount.one/api/v2/log', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'omit',
      referrerPolicy: 'origin',
      body: JSON.stringify({ url: site.href, isNewUv }),
      signal: controller.signal
    });
    if (!response.ok) return;
    const { status, data } = await response.json();
    if (status !== 'success' || !data) return;
    const values = [data.site_pv, data.site_uv];
    if (!values.every(n => Number.isSafeInteger(n) && n >= 0)) return;
    if (isNewUv) document.cookie = key + '=1; Path=/; Max-Age=31536000; SameSite=Lax; Secure';

    const panel = document.querySelector('.traffic');
    const desktop = matchMedia('(min-width: 901px)');
    const placePanel = () => {
      document.querySelector(desktop.matches ? '.profile' : '.layout').append(panel);
    };
    placePanel();
    desktop.addEventListener('change', placePanel);
    // Baselines are labeled display offsets. Vercount receives only actual visits.
    const displayCount = (el, measured) => {
      const count = measured + Number(el.dataset.start || 0);
      el.textContent = count.toLocaleString(root.lang, count >= 1000000 ? { notation: 'compact' } : {});
      el.title = count.toLocaleString(root.lang);
    };
    displayCount(panel.querySelector('#views'), data.site_pv);
    displayCount(panel.querySelector('#visitors'), data.site_uv);
    panel.hidden = false;
  } catch {
    // Keep the panel hidden if the counter is unavailable or blocked.
  } finally {
    clearTimeout(timeout);
  }
}
showTraffic();
