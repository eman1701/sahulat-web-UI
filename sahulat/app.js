const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const CATS = [{ id: 'Home Services', icon: '🛠️', ur: 'گھریلو خدمات', c: 'bg-green-50 text-sg' }, { id: 'Health', icon: '🩺', ur: 'صحت', c: 'bg-blue-50 text-sb' }, { id: 'Bills & Top-ups', icon: '💡', ur: 'بل اور ٹاپ اپ', c: 'bg-amber-50 text-amber-700' }, { id: 'Education', icon: '📚', ur: 'تعلیم', c: 'bg-purple-50 text-purple-700' }];
const AREAS = ['DHA', 'Clifton', 'Gulshan', 'PECHS', 'North Nazimabad'];
const SLOTS = ['09:00 – 11:00', '11:00 – 13:00', '14:00 – 16:00', '16:00 – 18:00', '18:00 – 20:00'];
const T = {
    en: { nav_home: 'Home', nav_providers: 'Providers', nav_bookings: 'My Bookings', h1: 'Everyday services, one place.', sub: 'Book home services, health appointments, bills and tutoring — in Urdu or English.', search: 'Search e.g. plumber, doctor, tutor', go: 'Search', cats: 'What do you need today?', top: 'Top rated near you', all: 'All', area: 'All areas', view: 'View profile', book: 'Book now', none: 'No providers match. Try another category or area.', mine: 'My Bookings', empty: 'No bookings yet. Pick a provider to get started.', browse: 'Browse providers' },
    ur: { nav_home: 'ہوم', nav_providers: 'خدمت فراہم کنندگان', nav_bookings: 'میری بکنگز', h1: 'روزمرہ خدمات، ایک ہی جگہ۔', sub: 'گھریلو خدمات، صحت، بل اور ٹیوشن بُک کریں — اردو یا انگریزی میں۔', search: 'تلاش کریں: پلمبر، ڈاکٹر، ٹیوٹر', go: 'تلاش', cats: 'آج آپ کو کیا چاہیے؟', top: 'سب سے بہتر ریٹنگ', all: 'سب', area: 'تمام علاقے', view: 'پروفائل دیکھیں', book: 'ابھی بُک کریں', none: 'کوئی فراہم کنندہ نہیں ملا۔', mine: 'میری بکنگز', empty: 'ابھی کوئی بکنگ نہیں۔', browse: 'فراہم کنندگان دیکھیں' }
};
let lang = localStorage.getItem('sl_lang') || 'en', providers = [], F = { cat: 'All', area: 'All', q: '' };
const t = k => T[lang][k] || T.en[k];
const catName = c => lang === 'ur' ? (CATS.find(x => x.id === c) || { ur: c }).ur : c;

async function load() {
    let d; try { const r = await fetch('providers.json'); d = await r.json(); if (d.providers) d = d.providers } catch (e) { d = window.PROVIDERS }
    providers = (Array.isArray(d) ? d : window.PROVIDERS).map((p, i) => ({ id: p.id ?? i + 1, name: p.name || p.provider_name || 'Provider', service: p.service || p.service_name || 'Service', category: p.category || 'Home Services', areas: p.areas || p.service_areas || (p.area ? [p.area] : AREAS.slice(0, 2)), rating: +p.rating || 4.5, reviews: p.reviews || p.review_count || 0, exp: p.exp ?? p.experience_years ?? 5, min: p.min ?? p.price_min ?? 1000, max: p.max ?? p.price_max ?? 3000, bio: p.bio || p.description || 'Trusted local professional.', verified: p.verified ?? p.is_verified ?? false }));
    route();
}
const stars = r => `<span class="text-amber-500" aria-label="${r} out of 5">★</span> <b>${r.toFixed(1)}</b>`;
const pkr = n => 'PKR ' + Number(n).toLocaleString('en-PK');
const initials = n => n.replace(/^(Dr\.|Ms\.|Sir)\s/, '').split(' ').slice(0, 2).map(w => w[0]).join('');
const verified = `<span class="chip bg-green-100 text-sg">✔ Verified</span>`;

function card(p) {
    const c = CATS.find(x => x.id === p.category) || CATS[0]; return `<article class="card flex flex-col gap-3 hover:shadow-lg hover:-translate-y-0.5 transition">
 <div class="flex gap-3 items-start"><div class="w-12 h-12 shrink-0 rounded-full grid place-items-center font-bold ${c.c}">${esc(initials(p.name))}</div>
 <div class="min-w-0"><h3 class="font-bold text-ink truncate">${esc(p.name)}</h3><p class="text-sm">${esc(p.service)}</p></div></div>
 <div class="flex flex-wrap items-center gap-2 text-sm">${stars(p.rating)}<span class="text-gray-500">(${p.reviews})</span>${p.verified ? verified : ''}</div>
 <p class="text-sm text-gray-600">📍 ${p.areas.map(esc).join(', ')}</p>
 <p class="text-sm font-semibold text-ink">${pkr(p.min)} – ${pkr(p.max)}</p>
 <div class="flex gap-2 mt-auto pt-1"><button class="btn-outline flex-1 text-sm" data-profile="${p.id}">${t('view')}</button><button class="btn flex-1 text-sm" data-book="${p.id}">${t('book')}</button></div></article>`
}

function landing() {
    const top = [...providers].sort((a, b) => b.rating - a.rating).slice(0, 3);
    return `<section class="hero-bg text-white"><div class="max-w-6xl mx-auto px-4 py-14 sm:py-20">
 <h1 class="text-3xl sm:text-5xl font-bold max-w-2xl leading-tight">${t('h1')}</h1>
 <p class="mt-4 text-white/85 max-w-xl text-base sm:text-lg">${t('sub')}</p>
 <form id="heroSearch" class="mt-8 flex flex-col sm:flex-row gap-2 max-w-2xl bg-white rounded-2xl p-2" role="search">
  <label class="sr-only" for="hq">Search</label>
  <input id="hq" class="flex-1 min-w-0 px-4 py-3 rounded-xl text-body outline-none" placeholder="${t('search')}">
  <button class="btn">${t('go')}</button></form></div></section>
<section class="max-w-6xl mx-auto px-4 mt-10"><h2 class="text-2xl font-bold text-ink mb-5">${t('cats')}</h2>
 <div class="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">${CATS.map(c => `<button data-cat="${c.id}" class="card text-left hover:shadow-lg hover:border-sf transition">
  <div class="w-12 h-12 rounded-xl grid place-items-center text-2xl ${c.c}">${c.icon}</div><div class="mt-3 font-bold text-ink">${catName(c.id)}</div>
  <div class="text-xs text-gray-500">${providers.filter(p => p.category === c.id).length} providers</div></button>`).join('')}</div></section>
<section class="max-w-6xl mx-auto px-4 mt-12"><h2 class="text-2xl font-bold text-ink mb-5">${t('top')}</h2>
 <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">${top.map(card).join('')}</div></section>`
}

function listing() {
    return `<section class="max-w-6xl mx-auto px-4 pt-8">
 <h1 class="text-2xl sm:text-3xl font-bold text-ink">${t('nav_providers')}</h1>
 <div class="mt-5 flex flex-col md:flex-row gap-3">
  <input id="fq" type="search" aria-label="Search providers" class="field md:max-w-xs" placeholder="${t('search')}" value="${esc(F.q)}">
  <select id="fa" aria-label="Filter by area" class="field md:max-w-[12rem]"><option value="All">${t('area')}</option>${AREAS.map(a => `<option ${F.area === a ? 'selected' : ''}>${a}</option>`).join('')}</select></div>
 <div id="pills" class="mt-4 flex gap-2 overflow-x-auto pb-2" role="group" aria-label="Categories"></div>
 <div id="grid" class="mt-4 grid sm:grid-cols-2 lg:grid-cols-3 gap-4"></div></section>`}
function drawGrid() {
    $('#pills').innerHTML = ['All', ...CATS.map(c => c.id)].map(c => `<button data-pill="${c}" aria-pressed="${F.cat === c}" class="chip !text-sm !px-4 !py-2 whitespace-nowrap border ${F.cat === c ? 'bg-sg text-white border-sg' : 'bg-white border-gray-300'}">${c === 'All' ? t('all') : catName(c)}</button>`).join('');
 const q=F.q.toLowerCase().trim().split(/\s+/).filter(Boolean);
 const l=providers.filter(p=>{
  const hay=[p.name,p.service,p.category,...p.areas].join(' ').toLowerCase();
  return (F.cat==='All'||p.category===F.cat)&&(F.area==='All'||p.areas.includes(F.area))&&q.every(w=>hay.includes(w));
 });
    $('#grid').innerHTML = l.length ? l.map(card).join('') : `<p class="card sm:col-span-2 lg:col-span-3 text-center text-gray-600">${t('none')}</p>`
}

function openModal(h) { $('#modalBox').innerHTML = h; $('#modal').classList.remove('hidden'); document.body.classList.add('overflow-hidden'); const f = $('#modalBox').querySelector('input,select,button'); f && f.focus() }
function closeModal() { $('#modal').classList.add('hidden'); document.body.classList.remove('overflow-hidden') }
const closeBtn = `<button data-close class="absolute top-3 right-3 w-9 h-9 rounded-full hover:bg-mint text-xl" aria-label="Close">×</button>`;

function profile(id) {
    const p = providers.find(x => x.id == id);
    openModal(`<div class="relative p-6">${closeBtn}<div class="flex gap-4 items-center"><div class="w-16 h-16 rounded-full bg-mint text-sg grid place-items-center text-xl font-bold">${esc(initials(p.name))}</div>
 <div><h2 class="text-xl font-bold text-ink">${esc(p.name)}</h2><p>${esc(p.service)}</p><div class="mt-1 text-sm flex gap-2 items-center">${stars(p.rating)}<span class="text-gray-500">(${p.reviews} reviews)</span>${p.verified ? verified : ''}</div></div></div>
 <p class="mt-4 text-sm">${esc(p.bio)}</p>
 <dl class="mt-4 grid grid-cols-2 gap-3 text-sm"><div class="bg-mint rounded-xl p-3"><dt class="text-gray-500">Experience</dt><dd class="font-bold text-ink">${p.exp} years</dd></div>
 <div class="bg-mint rounded-xl p-3"><dt class="text-gray-500">Price range</dt><dd class="font-bold text-ink">${pkr(p.min)} – ${pkr(p.max)}</dd></div>
 <div class="bg-mint rounded-xl p-3 col-span-2"><dt class="text-gray-500">Areas served</dt><dd class="font-bold text-ink">${p.areas.map(esc).join(', ')}</dd></div></dl>
 <button class="btn w-full mt-5" data-book="${p.id}">${t('book')}</button></div>`)
}

function bookForm(id) {
    const p = providers.find(x => x.id == id), today = new Date().toISOString().slice(0, 10);
    const f = (k, l, inp, hint = '') => `<div><label for="f_${k}" class="text-sm font-semibold text-ink">${l}</label>${inp}<p class="err" id="e_${k}" role="alert"></p></div>`;
    openModal(`<form id="bookForm" data-id="${p.id}" class="relative p-6 space-y-3" novalidate>${closeBtn}
 <h2 class="text-xl font-bold text-ink">Book ${esc(p.service)}</h2><p class="text-sm text-gray-600">with ${esc(p.name)}</p>
 ${f('name', 'Full name', `<input id="f_name" class="field mt-1" autocomplete="name">`)}
 ${f('phone', 'Phone number', `<input id="f_phone" class="field mt-1" inputmode="tel" placeholder="03XX XXXXXXX" autocomplete="tel">`)}
 ${f('area', 'Area', `<select id="f_area" class="field mt-1"><option value="">Select area</option>${p.areas.map(a => `<option>${esc(a)}</option>`).join('')}</select>`)}
 <div class="grid grid-cols-2 gap-3">${f('date', 'Date', `<input id="f_date" type="date" min="${today}" class="field mt-1">`)}
 ${f('slot', 'Time slot', `<select id="f_slot" class="field mt-1"><option value="">Select</option>${SLOTS.map(s => `<option>${s}</option>`).join('')}</select>`)}</div>
 ${f('notes', 'Notes', `<textarea id="f_notes" rows="3" class="field mt-1" placeholder="Describe what you need"></textarea>`)}
 <button class="btn w-full">Confirm booking</button></form>`)
}

function submitBooking(form) {
    const v = k => $('#f_' + k).value.trim(), today = new Date().toISOString().slice(0, 10), e = {};
    if (v('name').length < 3) e.name = 'Enter your full name (at least 3 letters).';
    if (!/^(03\d{9}|\+923\d{9})$/.test(v('phone').replace(/[\s-]/g, ''))) e.phone = 'Enter a valid mobile number, e.g. 0300 1234567.';
    if (!v('area')) e.area = 'Choose your area.';
    if (!v('date')) e.date = 'Pick a date.'; else if (v('date') < today) e.date = 'Date cannot be in the past.';
    if (!v('slot')) e.slot = 'Choose a time slot.';
    if (v('notes').length < 5) e.notes = 'Add a short note (at least 5 characters).';
    ['name', 'phone', 'area', 'date', 'slot', 'notes'].forEach(k => { $('#e_' + k).textContent = e[k] || ''; $('#f_' + k).classList.toggle('bad', !!e[k]); $('#f_' + k).setAttribute('aria-invalid', !!e[k]) });
    const first = Object.keys(e)[0]; if (first) return $('#f_' + first).focus();
    const p = providers.find(x => x.id == form.dataset.id), b = { ref: 'SH' + Date.now().toString().slice(-6), pid: p.id, provider: p.name, service: p.service, name: v('name'), phone: v('phone'), area: v('area'), date: v('date'), slot: v('slot'), notes: v('notes'), status: 'Pending', created: Date.now() };
    const all = getB(); all.unshift(b); localStorage.setItem('sl_bookings', JSON.stringify(all));
    $('#modalBox').innerHTML = `<div class="p-8 text-center"><div class="w-16 h-16 mx-auto rounded-full bg-green-100 text-sg grid place-items-center text-3xl">✓</div>
 <h2 class="mt-4 text-xl font-bold text-ink">Booking received</h2><p class="mt-2 text-sm">Reference <b>${b.ref}</b>. ${esc(p.name)} will confirm for ${b.date}, ${b.slot}.</p>
 <a href="#/bookings" data-close class="btn w-full mt-5">View my bookings</a></div>`;
}
function getB() { try { return JSON.parse(localStorage.getItem('sl_bookings')) || [] } catch (e) { return [] } }
const chipC = { Pending: 'bg-amber-100 text-amber-800', Confirmed: 'bg-blue-100 text-sb', Completed: 'bg-green-100 text-sg', Cancelled: 'bg-red-100 text-red-700' };
function bookings() {
    const l = getB();
    return `<section class="max-w-3xl mx-auto px-4 pt-8"><h1 class="text-2xl sm:text-3xl font-bold text-ink">${t('mine')}</h1><div class="mt-5 space-y-3">` +
        (l.length ? l.map(b => `<article class="card"><div class="flex justify-between gap-3 items-start"><div class="min-w-0"><h3 class="font-bold text-ink">${esc(b.service)}</h3><p class="text-sm">${esc(b.provider)}</p></div><span class="chip ${chipC[b.status]}">${b.status}</span></div>
 <p class="mt-2 text-sm text-gray-600">📅 ${esc(b.date)} · ${esc(b.slot)} · 📍 ${esc(b.area)}</p><p class="text-sm mt-1 break-words">“${esc(b.notes)}”</p>
 <div class="mt-3 flex items-center justify-between text-xs text-gray-500"><span>Ref ${b.ref}</span>${['Pending', 'Confirmed'].includes(b.status) ? `<button class="btn-outline !py-1 !text-sm" data-cancel="${b.ref}">Cancel</button>` : ''}</div></article>`).join('') :
            `<div class="card text-center py-10"><p>${t('empty')}</p><a href="#/providers" class="btn mt-4">${t('browse')}</a></div>`) + `</div></section>`
}
function progress() { // demo: pending → confirmed after 30s → completed after 2min
    const l = getB(); l.forEach(b => { const a = Date.now() - b.created; if (b.status === 'Pending' && a > 3e4) b.status = 'Confirmed'; if (b.status === 'Confirmed' && a > 12e4) b.status = 'Completed' }); localStorage.setItem('sl_bookings', JSON.stringify(l))
}

function route() {
    progress(); const r = (location.hash.replace('#/', '') || 'home');
    $('#main').innerHTML = r === 'providers' ? listing() : r === 'bookings' ? bookings() : landing();
    if (r === 'providers') drawGrid();
    $$('[data-nav]').forEach(a => a.classList.toggle('active', a.dataset.nav === r));
    $$('[data-i18n]').forEach(n => n.textContent = t(n.dataset.i18n));
    $('#langBtn').textContent = lang === 'en' ? 'اردو' : 'English';
    document.documentElement.lang = lang; document.documentElement.dir = lang === 'ur' ? 'rtl' : 'ltr';
    $('#mobileNav').classList.add('hidden'); window.scrollTo(0, 0)
}

document.addEventListener('click', e => {
    const d = e.target.closest('[data-profile],[data-book],[data-cat],[data-pill],[data-close],[data-cancel]');
    if (e.target.id === 'modal') return closeModal(); if (!d) return; const s = d.dataset;
    if (s.profile) profile(s.profile); else if (s.book) bookForm(s.book);
    else if (s.cat) { F.cat = s.cat; location.hash = '#/providers'; route() }
    else if (s.pill) { F.cat = s.pill; drawGrid() }
    else if ('close' in s) closeModal();
    else if (s.cancel) { const l = getB(); l.find(b => b.ref === s.cancel).status = 'Cancelled'; localStorage.setItem('sl_bookings', JSON.stringify(l)); route() }
});
document.addEventListener('submit', e => {
    e.preventDefault(); if (e.target.id === 'bookForm') submitBooking(e.target);
    if (e.target.id === 'heroSearch') { F.q = $('#hq').value; F.cat = 'All'; location.hash = '#/providers' }
});
document.addEventListener('input', e => { if (e.target.id === 'fq') { F.q = e.target.value; drawGrid() } });
document.addEventListener('change', e => { if (e.target.id === 'fa') { F.area = e.target.value; drawGrid() } });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal() });
$('#langBtn').onclick = () => { lang = lang === 'en' ? 'ur' : 'en'; localStorage.setItem('sl_lang', lang); route() };
$('#menuBtn').onclick = () => { const m = $('#mobileNav'); m.classList.toggle('hidden'); m.classList.toggle('flex'); $('#menuBtn').setAttribute('aria-expanded', !m.classList.contains('hidden')) };
window.addEventListener('hashchange', route);
load();