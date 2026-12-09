/* =====================================================
   XỬ LÝ CỦA TRANG – thường không cần sửa file này
   (nội dung sửa ở js/data.js và js/lang.js)
   ===================================================== */
const $ = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);
const savedLang = localStorage.getItem('tns-lang');
let lang = T[savedLang] ? savedLang : ((navigator.language||'de').toLowerCase().startsWith('de') ? 'de' : 'en');
let shown = PAGE;
const esc = s => String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const loc = () => lang==='de' ? 'de-DE' : 'en-GB';
const eur = n => n.toLocaleString(loc(),{minimumFractionDigits:n%1?2:0,maximumFractionDigits:2}) + ' €';
const descLine = d => d.split('\n').map(x=>x.replace(/^\s*•\s*/,'').trim()).filter(Boolean).join(' · ');
const AV_COLORS = ['#c8a04a','#2a2724','#b9707f','#6e9a8a','#8a7aa8','#b07a5a'];

/* ---------- bảng giá ---------- */
const priceRow = s => `
        <div class="svc-item">
          <div class="l">
            <p class="nm">${esc(s.name[lang])}</p>
            ${s.desc?`<p class="ds">${esc(descLine(s.desc[lang]))}</p>`:''}
            ${s.min?`<span class="du"><svg><use href="#clock"/></svg>${s.min} ${T[lang].min}</span>`:''}
          </div>
          <span class="dots"></span>
          <span class="pr">${s.from?`<small>${T[lang].from}</small> `:''}${s.plus?'+ ':''}${eur(s.price)}</span>
        </div>`;
const pkgCard = p => `
        <div class="pkg">
          <h4>${esc(p.name[lang])}</h4>
          <p class="pkg-pr">${eur(p.price)}</p>
          ${p.sub?`<p class="pkg-sub">${esc(p.sub[lang])}</p>`:''}
          <ul class="pkg-steps">${p.steps.map(x=>`<li>${esc(x[lang])}</li>`).join('')}</ul>
          <div class="pkg-incl">
            <p class="pkg-incl-h">${esc(p.name[lang])} ${T[lang].incl}</p>
            ${p.incl.map(priceRow).join('')}
          </div>
        </div>`;
const CHEV = '<svg class="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 9 6 6 6-6"/></svg>';
const openCats = {0:true};            // mục đang mở (mặc định mở mục đầu)
function renderPrices(){
  $('#chips').innerHTML = SERVICES.map((c,ci)=>`<a href="#cat-${ci}" style="--c:${c.color}">${c.cat[lang]}</a>`).join('');
  $('#cats').innerHTML = SERVICES.map((c,ci)=>{
    const n = c.packages ? `${c.packages.length} ${T[lang].pkgs}` : `${c.items.length} ${T[lang].avail}`;
    const body = c.packages ? `
      <div class="pkgs">${c.packages.map(pkgCard).join('')}</div>
      ${c.items.length?`<p class="pkg-extra-h">${T[lang].extras}</p><div class="pkg-extras">${c.items.map(priceRow).join('')}</div>`:''}`
      : c.items.map(priceRow).join('');
    return `
    <details class="mcat${c.packages?' mcat-wide':''}" id="cat-${ci}" style="--c:${c.color}"${openCats[ci]?' open':''}>
      <summary class="mcat-h">${CHEV}<span class="t"><h3>${c.cat[lang]}</h3><span>${n}</span></span></summary>
      <div class="mcat-b">${body}</div>
    </details>`;}).join('');
  $$('#cats details').forEach((d,ci)=>d.addEventListener('toggle',()=>{ openCats[ci]=d.open; }));
}
/* mở mục rồi cuộn tới (dùng cho chips & thẻ dịch vụ) */
function openCat(id){
  const t=document.getElementById(id); if(!t) return;
  t.open=true; t.scrollIntoView({behavior:'smooth',block:'start'});
}

/* ---------- giờ mở cửa ---------- */
function renderHours(){
  const now=new Date(), d=now.getDay(), h=now.getHours()+now.getMinutes()/60, t=HOURS[d];
  const fmt=x=>String(Math.floor(x)).padStart(2,'0')+':'+String(Math.round((x%1)*60)).padStart(2,'0');
  const isOpen=t&&h>=t[0]&&h<t[1];
  const bd=$('#open-badge'); bd.className='badge-open '+(isOpen?'on':'off'); bd.textContent=isOpen?T[lang].open_now:T[lang].closed_now;
  $('#today-hrs').textContent=`${T[lang].today}: ${t?fmt(t[0])+' – '+fmt(t[1]):T[lang].closed}`;
  $('#hrs-list').innerHTML=[1,2,3,4,5,6,0].map(i=>`<li class="${i===d?'today':''}"><span>${T[lang].days[i]}</span><span>${HOURS[i]?fmt(HOURS[i][0])+' – '+fmt(HOURS[i][1]):T[lang].closed}</span></li>`).join('');
}

/* ---------- đánh giá ---------- */
function ago(iso){
  const d = new Date(iso); if(isNaN(d)) return '';
  const days = Math.max(0, Math.round((Date.now()-d)/864e5));
  const rtf = new Intl.RelativeTimeFormat(lang,{numeric:'auto'});
  if(days < 30) return rtf.format(-days,'day');
  if(days < 365) return rtf.format(-Math.round(days/30),'month');
  return rtf.format(-Math.round(days/365),'year');
}
const STAR_ROW = n => `<span class="stars">${'★'.repeat(n)}<span class="off">${'★'.repeat(5-n)}</span></span>`;

function renderReviews(){
  const list = [...REVIEWS].sort((a,b)=>String(b.date||'').localeCompare(String(a.date||'')));
  const n = list.length;
  if(!n){ $('#bewertungen').hidden = true; return; }
  const g = (typeof GOOGLE_RATING!=='undefined' && GOOGLE_RATING && GOOGLE_RATING.score) ? GOOGLE_RATING : null;
  $('#rv-sum').hidden = !g && !GOOGLE_REVIEW_URL && !GOOGLE_REVIEWS_ALL;
  $('.rv-score').hidden = !g;
  if(g){
    $('#avg').textContent = lang==='de' ? g.score.toFixed(1).replace('.',',') : g.score.toFixed(1);
    $('#avg-stars').innerHTML = STAR_ROW(Math.round(g.score));
    $('#count').textContent = `${T[lang].r_from} ${g.count} ${T[lang].reviews} · Google`;
  }
  $('#rv').innerHTML = list.slice(0,shown).map((r,i)=>`<article class="rv">
    <span class="q" aria-hidden="true">“</span>
    ${r.stars?STAR_ROW(r.stars):''}
    <p class="txt">${esc(r.text)}</p>
    <div class="rv-by"><span class="av" style="background:${AV_COLORS[i%AV_COLORS.length]}">${esc((r.name.trim()[0]||'?').toUpperCase())}</span>
      <div><b>${esc(r.name)}</b><small>${[r.source?`${T[lang].src_from} ${esc(r.source)}`:'', r.date?ago(r.date):''].filter(Boolean).join(' · ')}</small></div></div>
    ${r.reply?`<div class="reply"><b>${T[lang].owner_reply}</b><p>${esc(r.reply.text)}</p></div>`:''}
  </article>`).join('');
  $('#more-btn').hidden = shown >= n;
}
$('#more-btn').onclick = () => { shown += PAGE; renderReviews(); observeReveal(); };

/* ---------- link, số điện thoại, bản đồ ---------- */
function setLinks(){
  $$('.js-wa').forEach(a=>a.href=`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(T[lang].wa)}`);
  $$('.js-tel').forEach(a=>{a.href='tel:'+PHONE_TEL; a.textContent=PHONE;});
  $$('.js-telbtn').forEach(a=>a.href='tel:'+PHONE_TEL);
  $$('.js-phone').forEach(a=>a.textContent=PHONE);
  $$('.js-ig').forEach(a=>{a.href=INSTAGRAM; a.hidden=!INSTAGRAM;});
  $$('.js-fb').forEach(a=>{a.href=FACEBOOK; a.hidden=!FACEBOOK;});
  $$('.js-review').forEach(a=>{a.href=GOOGLE_REVIEW_URL; a.hidden=!GOOGLE_REVIEW_URL;});
  $$('.js-review-all').forEach(a=>{a.href=GOOGLE_REVIEWS_ALL; a.hidden=!GOOGLE_REVIEWS_ALL;});
  $$('.js-addr').forEach(a=>a.textContent=ADDRESS);
  const q = encodeURIComponent(ADDRESS);
  $$('.js-route').forEach(a=>a.href=`https://www.google.com/maps/dir/?api=1&destination=${q}`);
  $$('.js-maps').forEach(a=>a.href=`https://www.google.com/maps/search/?api=1&query=${q}`);
  const fr = $('#map-frame iframe');
  if(fr) fr.src = mapSrc();
}
/* Bản đồ Google chỉ tải khi khách bấm "Karte anzeigen" (DSGVO), nhớ lựa chọn */
const mapSrc = () => `https://www.google.com/maps?q=${encodeURIComponent(ADDRESS)}&hl=${lang}&z=16&output=embed`;
function loadMap(){
  const f = $('#map-frame');
  f.innerHTML = `<iframe title="Google Maps" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen src="${mapSrc()}"></iframe>`;
  localStorage.setItem('tns-map','1');
}
$('#map-load').onclick = loadMap;
if(localStorage.getItem('tns-map')) loadMap();

/* ---------- ngôn ngữ ---------- */
function applyLang(){
  document.documentElement.lang = lang;
  $$('[data-i18n]').forEach(el=>{const v=T[lang][el.dataset.i18n]; if(v) el.innerHTML=v;});
  $$('.flag').forEach(b=>b.classList.toggle('on',b.dataset.lang===lang));
  renderPrices(); renderHours(); renderReviews(); setLinks();
  observeReveal(); setupSpy();
}
const tip = $('#lang-tip');
const hideTip = () => { tip.hidden = true; localStorage.setItem('tns-tip','1'); };
$$('.flag').forEach(b=>b.onclick=()=>{lang=b.dataset.lang;localStorage.setItem('tns-lang',lang);hideTip();applyLang();});
if(!savedLang && !localStorage.getItem('tns-tip')){ setTimeout(()=>tip.hidden=false,1000); setTimeout(hideTip,4500); }
tip.querySelector('button').onclick = hideTip;

/* thẻ dịch vụ: cuộn thẳng tới danh mục tương ứng */
$$('.scard[data-cat]').forEach(c=>c.addEventListener('click',e=>{
  if(!document.getElementById('cat-'+c.dataset.cat)) return;
  e.preventDefault(); openCat('cat-'+c.dataset.cat);
}));
$('#chips').addEventListener('click',e=>{
  const a=e.target.closest('a'); if(!a) return;
  e.preventDefault(); openCat(a.getAttribute('href').slice(1));
});

/* ---------- video ---------- */
$$('.vid video').forEach(vid=>vid.parentElement.addEventListener('click',()=>{
  $$('.vid video').forEach(o=>{if(o!==vid){o.pause();o.parentElement.classList.remove('playing')}});
  if(vid.paused){vid.play();vid.parentElement.classList.add('playing')}else{vid.pause();vid.parentElement.classList.remove('playing')}
}));

/* ---------- lightbox ---------- */
const imgs=[...$$('#gal img')], lb=$('#lb'); let cur=0;
const show=i=>{cur=(i+imgs.length)%imgs.length;lb.querySelector('img').src=imgs[cur].src;lb.querySelector('img').alt=imgs[cur].alt;lb.classList.add('on')};
imgs.forEach((im,i)=>im.parentElement.onclick=()=>show(i));
lb.querySelector('.x').onclick=()=>lb.classList.remove('on');
lb.querySelector('.pv').onclick=e=>{e.stopPropagation();show(cur-1)};
lb.querySelector('.nx').onclick=e=>{e.stopPropagation();show(cur+1)};
lb.onclick=e=>{if(e.target===lb)lb.classList.remove('on')};
document.addEventListener('keydown',e=>{if(!lb.classList.contains('on'))return;if(e.key==='Escape')lb.classList.remove('on');if(e.key==='ArrowLeft')show(cur-1);if(e.key==='ArrowRight')show(cur+1)});
let tx=0; lb.addEventListener('touchstart',e=>tx=e.touches[0].clientX,{passive:true});
lb.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-tx;if(Math.abs(dx)>50)show(cur+(dx<0?1:-1))});

/* ---------- hiệu ứng khi cuộn ---------- */
const REVEAL_SEL = '.head,.scard,.infobar,.mcat,.about-img,.about-text,.w,.gal figure,.vid,.rv,.map-card,.map-frame,.fcol';
const revealIO = 'IntersectionObserver' in window ? new IntersectionObserver(entries=>{
  entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); revealIO.unobserve(e.target); } });
},{threshold:.1, rootMargin:'0px 0px -40px 0px'}) : null;
function observeReveal(){
  $$(REVEAL_SEL).forEach(el=>{
    if(el.classList.contains('reveal')) return;
    if(!revealIO){ el.classList.add('reveal','in'); return; }
    const i = [...el.parentElement.children].indexOf(el);
    el.style.setProperty('--d', (i % 4) * 0.08 + 's');
    el.classList.add('reveal');
    revealIO.observe(el);
  });
}
let spyIO;
function setupSpy(){
  if(!('IntersectionObserver' in window)) return;
  spyIO && spyIO.disconnect();
  const chips = $('#chips');
  spyIO = new IntersectionObserver(entries=>{
    entries.forEach(e=>{
      if(!e.isIntersecting) return;
      chips.querySelectorAll('a').forEach(a=>a.classList.toggle('on', a.getAttribute('href') === '#'+e.target.id));
      const on = chips.querySelector('a.on');
      if(on) chips.scrollTo({left: on.offsetLeft - chips.clientWidth/2 + on.offsetWidth/2, behavior:'smooth'});
    });
  },{rootMargin:'-45% 0px -50% 0px'});
  $$('.mcat').forEach(c=>spyIO.observe(c));
}
const hdr = $('header');
addEventListener('scroll', ()=>hdr.classList.toggle('scrolled', scrollY > 10), {passive:true});

$('#year').textContent = new Date().getFullYear();
applyLang();
