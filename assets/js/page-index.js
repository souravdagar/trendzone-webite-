/* index.html */
renderChrome('home');
const maxOff = Math.max(...PRODUCTS.map(off));
$('#bigOff').innerHTML = `${maxOff}%<small>OFF up to</small>`;
$('#snDir').href = STORES.find(x=>x.k==='sn').map;
const wn = (store.get('tz_checkout',{}).name||'').split(' ')[0];
if(wn) $('#heroTag').innerHTML = `<i></i>Welcome back, ${esc(wn)} 👋 · new styles this week`;
$('#heroShoe').innerHTML = shoe(byId('black-runner'), 0);
$('#statProducts').textContent = PRODUCTS.length;

// categories – first product of each category as the picture
$('#cats').innerHTML = CATEGORIES.map((c,i)=>{
  const p = PRODUCTS.find(x=>x.cat===c.k);
  return `<a class="cat" href="shop.html?cat=${c.k}"><div class="stage ${BGS[i%4]}"><div class="shoe">${shoe(p,0)}</div></div>
    <div class="lbl"><div><b>${c.name}</b><small>${c.blurb}</small></div><span>→</span></div></a>`;
}).join('');

$('#best').innerHTML = PRODUCTS.filter(p=>p.tag==='Bestseller'||p.tag==='Sale').map(productCard).join('');
$('#newGrid').innerHTML = PRODUCTS.filter(p=>p.tag==='New').slice(0,4).map(productCard).join('');

const rec = Recent.list();
if(rec.length){ $('#recentSec').hidden=false; $('#recent').innerHTML = rec.map(id=>productCard(byId(id))).join(''); }

$('#storeGrid').innerHTML = STORES.map(s=>{
  const inStock = PRODUCTS.filter(p=>p.colors.some((c,ci)=>p.sizes.some(z=>stockOf(p.id,ci,z,s.k)>0))).length;
  return `<div class="storeCard">
    <span class="eyebrow">${s.k==='sn'?'New · 2nd branch':'Main store'}</span>
    <h3>${s.name.replace(' store','')}</h3>
    ${statusBadge(s)}
    <ul><li>📍 ${s.addr}</li><li>🕙 ${s.hours}</li><li>📞 ${SITE.phone}</li><li>👟 ${inStock} styles to try</li></ul>
    <div class="acts"><a class="btn dark sm" href="shop.html?store=${s.k}">See what's in stock</a><a class="btn line sm" href="${s.map}" target="_blank" rel="noopener">Directions</a><a class="btn line sm" href="tel:${SITE.phone.replace(/\s/g,'')}">Call</a></div>
  </div>`;
}).join('');

/* ---------- reels ---------- */
const daysAgo = d => Math.floor((Date.now() - new Date(d+'T12:00:00')) / 864e5);
const ago = d => { const n = daysAgo(d); return n<=0?'Today':n===1?'Yesterday':n<7?`${n} days ago`:new Date(d).toLocaleDateString('en-IN',{day:'numeric',month:'short'}); };
const reelUrl = r => `https://www.instagram.com/reel/${r.code}/`;
const newest = REELS[0];
$('#reelFresh').textContent = daysAgo(newest.date) < 7 ? `New reel · ${ago(newest.date).toLowerCase()}` : 'Latest reels';
$('#reelFollow').href = SITE.instagram;
$('#reelRail').innerHTML = REELS.map((r,i)=>{ const p = r.product && byId(r.product);
  return `<article class="reel" data-i="${i}">
    <div class="reelMedia">
      ${r.video ? `<video muted loop playsinline preload="metadata" ${r.poster?`poster="${r.poster}"`:''} src="${r.video}"></video><button class="sound" aria-label="Sound on/off">🔇</button>`
               : `<div class="reelPoster stage ${p?bgFor(p):'bg3'}">${p?`<div class="shoe">${shoe(p,0)}</div>`:'<div class="reelLogo">T</div>'}<span class="loading">Loading reel…</span></div>`}
      ${daysAgo(r.date)<7?'<span class="pill red newTag">NEW</span>':''}
    </div>
    <div class="reelMeta">
      <small>${ago(r.date)} · @${r.account||INSTA.handle}</small>
      <b>${esc(r.caption)}</b>
      <div class="reelActs">${p?`<a class="btn dark sm" href="${productUrl(p)}">Shop this · ${inr(p.price)}</a>`:`<a class="btn dark sm" href="#stores">Visit store</a>`}<a class="btn line sm" href="${reelUrl(r)}" target="_blank" rel="noopener">Instagram ↗</a></div>
    </div>
  </article>`; }).join('');

// load / play reels only when they scroll into view
if('IntersectionObserver' in window){
  const io = new IntersectionObserver(entries=>entries.forEach(en=>{
    const card = en.target, r = REELS[+card.dataset.i], v = card.querySelector('video');
    if(v){ en.isIntersecting && en.intersectionRatio>.55 ? v.play().catch(()=>{}) : v.pause(); return; }
    if(en.isIntersecting && !card.dataset.loaded){
      card.dataset.loaded = 1;
      const f = document.createElement('iframe');
      f.src = `${reelUrl(r)}embed/`; f.loading='lazy'; f.allow='autoplay; encrypted-media; picture-in-picture'; f.title = r.caption; f.setAttribute('scrolling','no');
      f.setAttribute('sandbox','allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox allow-presentation'); f.referrerPolicy='strict-origin-when-cross-origin';
      f.onload = ()=> card.classList.add('ready');
      card.querySelector('.reelMedia').appendChild(f);
    }
  }), {threshold:[0,.55,.9], rootMargin:'0px 120px 0px 120px'});
  $$('.reel').forEach(c=>io.observe(c));
}
document.addEventListener('click', e=>{
  const b = e.target.closest('.sound') || (e.target.tagName==='VIDEO' && e.target.closest('.reelMedia') ? e.target.closest('.reelMedia').querySelector('.sound') : null);
  if(!b) return; const v=b.parentElement.querySelector('video'); const on = v.muted;
  $$('.reel video').forEach(x=>{ x.muted=true; const s=x.parentElement.querySelector('.sound'); if(s) s.textContent='🔇'; });   // only one reel plays sound
  v.muted = !on; b.textContent = v.muted?'🔇':'🔊'; if(!v.muted) v.play().catch(()=>{});
});

/* ---------- about ---------- */
$('#aboutShoe').innerHTML = shoe(byId('black-runner'),3);
$('#aboutTitle').textContent = ABOUT.title;
$('#aboutStory').innerHTML = ABOUT.story.slice(0,2).map(t=>`<p>${esc(t)}</p>`).join('');
$('#miles').innerHTML = ABOUT.milestones.map(([b,s])=>`<div><b>${esc(b)}</b><span>${esc(s)}</span></div>`).join('');
/* ---------- instagram profile ---------- */
$$('[data-ig]').forEach(a=>a.href = SITE.instagram);
$('#igHandle').textContent = INSTA.handle;
$('#igFollowers').textContent = INSTA.followers;
$('#igReels').textContent = REELS.length;
$('#igName').textContent = INSTA.name;
$('#igBio').innerHTML = INSTA.bio.map(l=>`<div>${esc(l)}</div>`).join('');
$('#igLink').textContent = 'instagram.com/' + INSTA.handle;
$('#igMsg').href = `https://ig.me/m/${INSTA.handle}`;
$('#igHl').innerHTML = INSTA.highlights.map((h,i)=>`<a class="hlItem" href="${SITE.instagram}" target="_blank" rel="noopener"><span class="hlRing"><span class="hlIn ${BGS[i%4]}">${shoe(PRODUCTS[(i*3)%PRODUCTS.length],0)}</span></span><small>${esc(h)}</small></a>`).join('');
$('#igGrid').innerHTML = REELS.slice(0,6).map(r=>{ const p=r.product&&byId(r.product);
  return `<a class="igTile" href="${reelUrl(r)}" target="_blank" rel="noopener"><div class="stage ${p?bgFor(p):'bg3'}">${p?`<div class="shoe">${shoe(p,0)}</div>`:'<div class="reelLogo">T</div>'}</div><span class="igPlay">▶</span><span class="igCap">${esc(r.caption)}</span></a>`; }).join('');

document.addEventListener('click', e=>{
  const b = e.target.closest('[data-rail]'); if(!b) return;
  const r = document.getElementById(b.dataset.rail); r.scrollBy({left: r.clientWidth*.8*(+b.dataset.dir), behavior:'smooth'});
});
