/* Shared code for every page: storage, cart, wishlist, header, footer, product cards */

const $  = (s, el=document) => el.querySelector(s);
const $$ = (s, el=document) => [...el.querySelectorAll(s)];
const inr = n => '₹' + Number(n).toLocaleString('en-IN');
const off = p => Math.round((1 - p.price / p.mrp) * 100);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const qs  = k => new URLSearchParams(location.search).get(k);
const byId = id => PRODUCTS.find(p => p.id === id);
const catName = k => (CATEGORIES.find(c => c.k === k) || {name:k}).name;
const productUrl = (p, ci) => `product.html?id=${encodeURIComponent(p.id)}${ci ? '&color=' + ci : ''}`;
const shoe = (p, ci=0) => drawShoe(p.type, p.colors[ci].o ? Object.assign({}, p.colors[ci].o, {img:p.colors[ci].img}) : p.colors[ci]);
const BGS = ['bg0','bg1','bg2','bg3'];
const bgFor = p => BGS[PRODUCTS.indexOf(p) % 4];
const waLink = msg => `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(msg)}`;

/* ---------- storage (safe) ---------- */
const store = {
  get(k, d){ try{ const v = JSON.parse(localStorage.getItem(k)); return v ?? d; }catch(e){ return d; } },
  set(k, v){ try{ localStorage.setItem(k, JSON.stringify(v)); }catch(e){} }
};

/* ---------- cart ---------- */
const Cart = {
  items(){
    const l = store.get('tz_cart', []);
    return (Array.isArray(l) ? l : []).filter(i => { const p = i && byId(i.id); return p && Number.isInteger(i.ci) && p.colors[i.ci] && p.sizes.map(String).includes(String(i.size)) && Number.isInteger(i.qty) && i.qty>0 && i.qty<=10; });
  },
  save(list){ store.set('tz_cart', list); updateBadges(); },
  add(id, ci, size, qty=1){
    const list = this.items();
    const ex = list.find(i => i.id===id && i.ci===ci && String(i.size)===String(size));
    ex ? ex.qty = Math.min(10, ex.qty + qty) : list.push({id, ci, size, qty});
    this.save(list);
  },
  setQty(idx, q){ const l = this.items(); if(!l[idx]) return; l[idx].qty = Math.max(1, Math.min(10, q)); this.save(l); },
  remove(idx){ const l = this.items(); l.splice(idx,1); this.save(l); },
  clear(){ this.save([]); },
  count(){ return this.items().reduce((a,i)=>a+i.qty,0); },
  totals(){ let sub=0, mrp=0; this.items().forEach(i=>{ const p=byId(i.id); sub+=p.price*i.qty; mrp+=p.mrp*i.qty; }); return {sub, mrp, save:mrp-sub}; }
};

/* ---------- wishlist & recently viewed ---------- */
const Wish = {
  list(){ const l = store.get('tz_wish', []); return (Array.isArray(l)?l:[]).filter(byId); },
  has(id){ return this.list().includes(id); },
  toggle(id){ let l = this.list(); const on = !l.includes(id); l = on ? [id, ...l] : l.filter(x=>x!==id); store.set('tz_wish', l); updateBadges(); return on; }
};
const Recent = {
  list(){ const l = store.get('tz_recent', []); return (Array.isArray(l)?l:[]).filter(byId); },
  push(id){ store.set('tz_recent', [id, ...this.list().filter(x=>x!==id)].slice(0,8)); }
};

/* ---------- toast ---------- */
let _tt;
function toast(html){
  let t = $('#toast'); if(!t){ t = document.createElement('div'); t.id='toast'; t.className='toast'; document.body.appendChild(t); }
  t.innerHTML = html; t.classList.add('show'); clearTimeout(_tt); _tt = setTimeout(()=>t.classList.remove('show'), 2600);
}

/* ---------- product card ---------- */
function productCard(p){
  const on = Wish.has(p.id);
  const my = (typeof mySizeFor==='function') ? mySizeFor(p) : null;
  const avail = (ci,sz) => STORES.some(s=>stockOf(p.id,ci,sz,s.k)>0);
  const pre = my && avail(0,my) ? my : '';
  const rv = (typeof REVIEWS!=='undefined' ? REVIEWS : []).filter(r=>r.product===p.id);
  const avg = rv.length ? (rv.reduce((a,r)=>a+r.rating,0)/rv.length).toFixed(1) : null;
  return `<article class="pcard" data-pid="${p.id}" data-ci="0" data-size="${esc(pre)}">
    <a href="${productUrl(p)}" class="img" aria-label="${esc(p.name)}">
      <div class="stage ${bgFor(p)}"><div class="shoe">${shoe(p,0)}</div></div>
      ${p.tag ? `<span class="pill ${p.tag==='Sale'?'red':p.tag==='New'?'dark':''}">${p.tag}</span>` : ''}
    </a>
    <button class="heart ${on?'on':''}" data-wish="${p.id}" aria-label="Save to wishlist">${on?'♥':'♡'}</button>
    <button class="qvBtn" data-qv="${p.id}" aria-label="Quick view ${esc(p.name)}" title="Quick view">👁</button>
    <div class="b">
      <a href="${productUrl(p)}" class="bl">
        <small>${catName(p.cat)} · ${p.sub}</small>
        <h4>${esc(p.name)}</h4>
        <div class="pr"><b>${inr(p.price)}</b><s>${inr(p.mrp)}</s><em>${off(p)}% off</em></div>
      </a>
      <div class="cline"><span class="clbl">Colour</span><span class="cname">${esc(p.colors[0].name)}</span>${avg?`<span class="crate">★ ${avg}</span>`:''}</div>
      <div class="dots">${p.colors.map((c,ci)=>`<button class="cdot ${ci?'':'on'}" data-cc="${p.id}|${ci}" style="--c:${(c.o||c).body||(c.o||c).strap}" title="${esc(c.name)}" aria-label="Colour ${esc(c.name)}"></button>`).join('')}</div>
      <div class="cline"><span class="clbl">Size</span>${pre?`<span class="cname ok">your size ${esc(pre)} ✓</span>`:''}</div>
      <div class="csizes">${p.sizes.map(sz=>`<button class="csz ${String(sz)===pre?'on':''}" data-cs="${sz}" ${avail(0,sz)?'':'disabled'} aria-label="Size ${sz}">${sz}</button>`).join('')}</div>
      <button class="cadd" data-cadd="${p.id}">${pre?`Add to cart · ${esc(pre)}`:'Select size & add'}</button>
    </div>
  </article>`;
}
/* card: colour dots swap the picture */
document.addEventListener('click', e=>{
  const d = e.target.closest('[data-cc]'); if(!d) return;
  e.preventDefault();
  const [pid, ci] = d.dataset.cc.split('|'), p = byId(pid), card = d.closest('.pcard');
  card.dataset.ci = ci;
  card.querySelector('.img .shoe').innerHTML = shoe(p, +ci);
  card.querySelector('.cname').textContent = p.colors[+ci].name;
  card.querySelectorAll('a[href^="product.html"]').forEach(a=>a.href = productUrl(p, +ci || ''));
  card.querySelectorAll('.cdot').forEach(x=>x.classList.toggle('on', x===d));
  card.querySelectorAll('.csz').forEach(b=>{ const ok = STORES.some(s=>stockOf(pid,+ci,b.dataset.cs,s.k)>0); b.disabled = !ok; if(!ok && b.classList.contains('on')){ b.classList.remove('on'); card.dataset.size=''; } });
  updateCardBtn(card);
});
/* card: pick a size, add to cart */
function updateCardBtn(card){ const s = card.dataset.size; card.querySelector('.cadd').textContent = s ? `Add to cart · ${s}` : 'Select size & add'; card.querySelector('.cadd').classList.toggle('ready', !!s); }
document.addEventListener('click', e=>{
  const sz = e.target.closest('.csz'); if(sz && !sz.disabled){
    const card = sz.closest('.pcard'); card.dataset.size = sz.dataset.cs;
    card.querySelectorAll('.csz').forEach(b=>b.classList.toggle('on', b===sz));
    if(typeof saveMySize==='function') saveMySize(byId(card.dataset.pid), sz.dataset.cs);
    updateCardBtn(card); return;
  }
  const add = e.target.closest('[data-cadd]'); if(!add) return;
  const card = add.closest('.pcard'), p = byId(card.dataset.pid), ci = +card.dataset.ci||0, size = card.dataset.size;
  if(!size){ toast('Please select a size'); card.querySelector('.csizes').classList.add('shake'); setTimeout(()=>card.querySelector('.csizes').classList.remove('shake'),500); return; }
  Cart.add(p.id, ci, size, 1);
  if(typeof flyToCart==='function') flyToCart(card.querySelector('.img .shoe'));
  if(typeof addedSheet==='function') setTimeout(()=>addedSheet(p, ci, size, 1), 550); else toast('Added to cart ✓ <a href="cart.html">View cart</a>');
});
/* missing photos fall back quietly */
document.addEventListener('error', e=>{ const t=e.target; if(t && t.tagName==='IMG' && t.hasAttribute('data-fallback')) t.remove(); }, true);
document.addEventListener('click', e => {
  const b = e.target.closest('[data-wish]'); if(!b) return;
  e.preventDefault();
  const on = Wish.toggle(b.dataset.wish);
  if(on && typeof heartBurst==='function') heartBurst(b);
  $$(`[data-wish="${b.dataset.wish}"]`).forEach(x=>{ x.classList.toggle('on',on); if(!x.dataset.keep) x.textContent = on?'♥':'♡'; });
  toast(on ? 'Saved to wishlist · <a href="wishlist.html">View</a>' : 'Removed from wishlist');
});

/* ---------- header & footer ---------- */
function renderChrome(active){
  const nav = [...CATEGORIES.map(c=>({href:`shop.html?cat=${c.k}`, label:c.k==='sandals'?'Sandals':c.name, k:c.k})),
               {href:'shop.html?cat=sale', label:'Sale', k:'sale', cls:'sale'}, {href:'index.html#reels', label:'Reels', k:'reels'}, {href:'index.html#stores', label:'Stores', k:'stores'}, {href:'about.html', label:'About', k:'about'}];
  const h = $('#site-header');
  if(h) h.outerHTML = `
  ${SITE.announce ? `<div class="strip">${esc(SITE.announce)}</div>` : ''}
  <header class="hdr">
    <div class="wrap nav">
      <a class="logo" href="index.html"><i>T</i><div>${SITE.short}<small>${SITE.name}</small></div></a>
      <nav class="menu">${nav.map(n=>`<a href="${n.href}" class="${n.cls||''} ${active===n.k?'on':''}">${n.label}</a>`).join('')}</nav>
      <div class="icons">
        <form class="search" action="shop.html" role="search">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
          <input name="q" autocomplete="off" placeholder="Search e.g. men shoes…" aria-label="Search products" value="${esc(qs('q')||'')}">
        </form>
        <button class="ibtn" id="themeBtn" aria-label="Switch to dark mode">🌙</button>
        <a class="ibtn" href="wishlist.html" aria-label="Wishlist">♡<span class="dot" id="wishCount"></span></a>
        <a class="ibtn" href="cart.html" aria-label="Cart"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 6h15l-1.5 9h-12z"/><path d="M6 6 5 3H2"/><circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/></svg><span class="dot" id="cartCount"></span></a>
      </div>
    </div>
    <nav class="mnav wrap">${nav.map(n=>`<a href="${n.href}" class="${n.cls||''} ${active===n.k?'on':''}">${n.label}</a>`).join('')}</nav>
  </header>`;

  const f = $('#site-footer');
  if(f) f.outerHTML = `
  <footer class="ftr">
    <div class="wrap">
      <div class="foot">
        <div><a class="logo" href="index.html"><i>T</i><div>${SITE.short}<small>${SITE.name}</small></div></a>
          <p>Shoes &amp; trendy styles for the whole family. Fresh arrivals every week, two stores in Meerut.</p></div>
        <div><h5>Shop</h5><ul><li><a href="shop.html">All shoes</a></li>${CATEGORIES.map(c=>`<li><a href="shop.html?cat=${c.k}">${c.name}</a></li>`).join('')}<li><a href="shop.html?cat=sale">Sale</a></li></ul></div>
        <div><h5>Stores</h5><ul>${STORES.map(s=>`<li><a href="${s.map}" target="_blank" rel="noopener">${s.short}</a></li>`).join('')}<li><a href="shop.html?store=sn">In stock at Shastri Nagar</a></li></ul></div>
        <div><h5>Contact</h5><ul><li><a href="tel:${SITE.phone.replace(/\s/g,'')}">${SITE.phone}</a></li><li><a href="https://wa.me/${SITE.whatsapp}" target="_blank" rel="noopener">WhatsApp</a></li><li><a href="${SITE.instagram}" target="_blank" rel="noopener">Instagram</a></li></ul></div>
      </div>
      <div class="fb"><span>© ${new Date().getFullYear()} ${SITE.name}, Meerut</span><span><a href="about.html">About us</a> · <a href="${SITE.instagram}" target="_blank" rel="noopener">Instagram</a></span></div>
    </div>
  </footer>
  <a class="wa-float" href="https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent('Hi Trend Zone! I have a question.')}" target="_blank" rel="noopener" aria-label="Chat on WhatsApp">
    <svg viewBox="0 0 24 24" width="28" height="28" fill="#fff"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-3.9-4.7-4.1-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .5l-.3.5-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l2 1c.3.1.5.2.5.3.1.2.1.7-.1 1.2z"/></svg></a>`;
  const sf = $('.search'); if(sf) sf.addEventListener('click', e=>{ if(!e.target.closest('.suggest')) sf.querySelector('input').focus(); });
  initSuggest();
  updateBadges();
  if(typeof Theme!=='undefined') Theme.apply(Theme.get());
  if(typeof startUX==='function') setTimeout(startUX);
}
function updateBadges(){
  const c = Cart.count(), w = Wish.list().length;
  const cc = $('#cartCount'), wc = $('#wishCount');
  if(cc){ cc.textContent = c; cc.style.display = c ? 'grid' : 'none'; }
  if(wc){ wc.textContent = w; wc.style.display = w ? 'grid' : 'none'; }
}
window.addEventListener('storage', updateBadges);

/* ================= SEARCH ================= */
const _stem = w => w.replace(/['’]/g,'').replace(/ies$/,'y').replace(/([^s])s$/,'$1');
const _words = t => String(t).toLowerCase().replace(/[^a-z0-9ऀ-ॿ]+/g,' ').split(' ').filter(Boolean);
function _productWords(p){
  if(p._w) return p._w;
  const extra = [...(SYNONYMS[p.cat]||[]), ...(SYNONYMS[p.type]||[]), ...(SYNONYMS[p.sub.toLowerCase()]||[])];
  const text = [p.name, p.sub, catName(p.cat), p.cat, p.type, p.tag, ...p.colors.map(c=>c.name), ...extra, ...p.details].join(' ');
  return p._w = [...new Set(_words(text).map(_stem))];
}
/* returns {list, exact, max, terms} */
function searchProducts(q){
  let max = null;
  q = String(q||'').toLowerCase();
  const m = q.match(/(?:under|below|less than|upto|up to|within|max)\s*(?:rs\.?|₹|inr)?\s*(\d{2,5})/) || q.match(/(?:rs\.?|₹)\s*(\d{2,5})/);
  if(m){ max = +m[1]; q = q.replace(m[0],' '); }
  const terms = _words(q).filter(w=>!STOPWORDS.includes(w) && !/^\d+$/.test(w)).map(_stem).filter(Boolean);
  const hit = (p,t) => _productWords(p).some(w => w===t || (t.length>=3 && w.startsWith(t)));
  const base = PRODUCTS.filter(p => max===null || p.price<=max);
  if(!terms.length) return {list:base, exact:true, max, terms};
  const exact = base.filter(p => terms.every(t=>hit(p,t)));
  if(exact.length) return {list:exact, exact:true, max, terms};
  const scored = base.map(p=>[p, terms.filter(t=>hit(p,t)).length]).filter(x=>x[1]>0).sort((a,b)=>b[1]-a[1]).map(x=>x[0]);
  return {list:scored, exact:false, max, terms};
}

/* live suggestions under the header search box */
function initSuggest(){
  const form = $('.search'); if(!form) return;
  const input = form.querySelector('input');
  const box = document.createElement('div'); box.className='suggest'; box.hidden=true; form.appendChild(box);
  let idx=-1;
  const close = ()=>{ box.hidden=true; idx=-1; };
  input.addEventListener('input', ()=>{
    const q=input.value.trim(); if(q.length<2){ close(); return; }
    const r = searchProducts(q);
    const cats = CATEGORIES.filter(c=>_words(c.name+' '+(SYNONYMS[c.k]||[]).join(' ')).map(_stem).some(w=>r.terms.some(t=>w.startsWith(t))));
    const items = r.list.slice(0,5);
    if(!items.length && !cats.length){ box.innerHTML = `<div class="sgEmpty">No match for "${esc(q)}" · <a href="https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent('Hi! Do you have '+q+'?')}" target="_blank" rel="noopener">Ask on WhatsApp</a></div>`; box.hidden=false; return; }
    box.innerHTML =
      cats.map(c=>`<a class="sgCat" href="shop.html?cat=${c.k}">🔎 All ${esc(c.name)}</a>`).join('') +
      (r.exact?'':`<div class="sgNote">Similar products</div>`) +
      items.map(p=>`<a class="sgItem" href="${productUrl(p)}"><span class="sgImg ${bgFor(p)}">${shoe(p,0)}</span><span><b>${esc(p.name)}</b><small>${catName(p.cat)} · ${inr(p.price)}</small></span></a>`).join('') +
      `<a class="sgAll" href="shop.html?q=${encodeURIComponent(q)}">See all results for "${esc(q)}" →</a>`;
    box.hidden=false; idx=-1;
  });
  input.addEventListener('keydown', e=>{
    const links=[...box.querySelectorAll('a')]; if(box.hidden||!links.length) return;
    if(e.key==='ArrowDown'||e.key==='ArrowUp'){ e.preventDefault(); idx=(idx+(e.key==='ArrowDown'?1:-1)+links.length)%links.length; links.forEach((a,i)=>a.classList.toggle('on',i===idx)); }
    if(e.key==='Enter' && idx>=0){ e.preventDefault(); location.href=links[idx].href; }
    if(e.key==='Escape') close();
  });
  document.addEventListener('click', e=>{ if(!form.contains(e.target)) close(); });
}

/* ================= DELIVERY ================= */
const Ship = {
  get(){ const v = Object.assign({mode:'home', pin:''}, store.get('tz_ship', {}));
    if(!['home',...STORES.map(s=>s.k)].includes(v.mode)) v.mode='home'; v.pin = String(v.pin||'').replace(/\D/g,'').slice(0,6); return v; },
  set(v){ store.set('tz_ship', Object.assign(this.get(), v)); }
};
function fmtDate(d){ return d.toLocaleDateString('en-IN',{weekday:'short', day:'numeric', month:'short'}); }
function addDays(n){ const d=new Date(); d.setDate(d.getDate()+n); return d; }
/* quote for a pincode and order value */
function deliveryQuote(pin, amount){
  pin = String(pin||'').trim();
  if(!/^[1-9]\d{5}$/.test(pin)) return {ok:false, msg: pin ? 'Enter a valid 6-digit pincode' : 'Enter your pincode to see charges & date'};
  const local = DELIVERY.localPins.some(x=>pin.startsWith(x));
  const days = local ? DELIVERY.localDays : DELIVERY.courierDays;
  const fee = local ? (amount >= DELIVERY.freeAbove ? 0 : DELIVERY.localFee) : DELIVERY.courierFee;
  const eta = `${fmtDate(addDays(days[0]))} – ${fmtDate(addDays(days[1]))}`;
  return {ok:true, local, fee, days, eta,
    label: local ? `Local delivery in ${DELIVERY.localName}` : 'Courier delivery (all India)',
    msg: `${local?'🛵 '+DELIVERY.localName+' delivery':'📦 Courier'} · ${fee?inr(fee):'FREE'} · arrives ${eta}`};
}
function pickupInfo(sk, items){
  // items: [{id,ci,size}] – ready today if every item is in stock at that store
  if(!STOCK_LIVE()) return {ready:null, msg:`Free · reserve and we'll keep it ready`};
  if(!items.length || items.some(i=>i.size===null||i.size===undefined)) return {ready:null, msg:'Free · select a size to check stock'};
  const ready = items.every(i=>stockOf(i.id,i.ci,i.size,sk)>0);
  return {ready, msg: ready ? `Free · ready for pickup today` : `Free · ready ${fmtDate(addDays(1))} (we'll bring it in)`};
}
