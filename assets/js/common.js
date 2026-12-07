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
  items(){ return store.get('tz_cart', []).filter(i => byId(i.id)); },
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
  list(){ return store.get('tz_wish', []).filter(byId); },
  has(id){ return this.list().includes(id); },
  toggle(id){ let l = this.list(); const on = !l.includes(id); l = on ? [id, ...l] : l.filter(x=>x!==id); store.set('tz_wish', l); updateBadges(); return on; }
};
const Recent = {
  list(){ return store.get('tz_recent', []).filter(byId); },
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
  return `<article class="pcard">
    <a href="${productUrl(p)}" class="img" aria-label="${esc(p.name)}">
      <div class="stage ${bgFor(p)}"><div class="shoe">${shoe(p,0)}</div></div>
      ${p.tag ? `<span class="pill ${p.tag==='Sale'?'red':p.tag==='New'?'dark':''}">${p.tag}</span>` : ''}
    </a>
    <button class="heart ${on?'on':''}" data-wish="${p.id}" aria-label="Save to wishlist">${on?'♥':'♡'}</button>
    <a href="${productUrl(p)}" class="b">
      <small>${catName(p.cat)} · ${p.sub}</small>
      <h4>${esc(p.name)}</h4>
      <div class="pr"><b>${inr(p.price)}</b><s>${inr(p.mrp)}</s><em>${off(p)}% off</em></div>
      <div class="dots">${p.colors.map(c=>`<i style="background:${(c.o||c).body||(c.o||c).strap}"></i>`).join('')}<span>${p.colors.length} colour${p.colors.length>1?'s':''} · ★ ${p.rating}</span></div>
    </a>
  </article>`;
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-wish]'); if(!b) return;
  e.preventDefault();
  const on = Wish.toggle(b.dataset.wish);
  $$(`[data-wish="${b.dataset.wish}"]`).forEach(x=>{ x.classList.toggle('on',on); if(!x.dataset.keep) x.textContent = on?'♥':'♡'; });
  toast(on ? 'Saved to wishlist · <a href="wishlist.html">View</a>' : 'Removed from wishlist');
});

/* ---------- header & footer ---------- */
function renderChrome(active){
  const nav = [...CATEGORIES.map(c=>({href:`shop.html?cat=${c.k}`, label:c.k==='sandals'?'Sandals':c.name, k:c.k})),
               {href:'shop.html?cat=sale', label:'Sale', k:'sale', cls:'sale'}, {href:'index.html#stores', label:'Stores', k:'stores'}];
  const h = $('#site-header');
  if(h) h.outerHTML = `
  ${SITE.demo ? `<div class="strip">🛠️ <b>Demo website</b> — sample prices, stock &amp; reviews · product images are illustrations</div>` : ''}
  <header class="hdr">
    <div class="wrap nav">
      <a class="logo" href="index.html"><i>T</i><div>${SITE.short}<small>${SITE.name}</small></div></a>
      <nav class="menu">${nav.map(n=>`<a href="${n.href}" class="${n.cls||''} ${active===n.k?'on':''}">${n.label}</a>`).join('')}</nav>
      <div class="icons">
        <form class="search" action="shop.html" role="search">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
          <input name="q" placeholder="Search shoes…" aria-label="Search products" value="${esc(qs('q')||'')}">
        </form>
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
        <div><h5>Shop</h5><ul>${CATEGORIES.map(c=>`<li><a href="shop.html?cat=${c.k}">${c.name}</a></li>`).join('')}<li><a href="shop.html?cat=sale">Sale</a></li></ul></div>
        <div><h5>Stores</h5><ul>${STORES.map(s=>`<li><a href="${s.map}" target="_blank" rel="noopener">${s.short}</a></li>`).join('')}<li><a href="shop.html?store=sn">In stock at Shastri Nagar</a></li></ul></div>
        <div><h5>Contact</h5><ul><li><a href="tel:${SITE.phone.replace(/\s/g,'')}">${SITE.phone}</a></li><li><a href="https://wa.me/${SITE.whatsapp}" target="_blank" rel="noopener">WhatsApp</a></li><li><a href="${SITE.instagram}" target="_blank" rel="noopener">Instagram</a></li></ul></div>
      </div>
      <div class="fb"><span>© ${new Date().getFullYear()} ${SITE.name}, Meerut</span><span>${SITE.demo?'Demo site · sample data':''}</span></div>
    </div>
  </footer>
  <a class="wa-float" href="https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent('Hi Trend Zone! I have a question.')}" target="_blank" rel="noopener" aria-label="Chat on WhatsApp">
    <svg viewBox="0 0 24 24" width="28" height="28" fill="#fff"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-3.9-4.7-4.1-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .5l-.3.5-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l2 1c.3.1.5.2.5.3.1.2.1.7-.1 1.2z"/></svg></a>`;
  const sf = $('.search'); if(sf) sf.addEventListener('click', ()=>sf.querySelector('input').focus());
  updateBadges();
}
function updateBadges(){
  const c = Cart.count(), w = Wish.list().length;
  const cc = $('#cartCount'), wc = $('#wishCount');
  if(cc){ cc.textContent = c; cc.style.display = c ? 'grid' : 'none'; }
  if(wc){ wc.textContent = w; wc.style.display = w ? 'grid' : 'none'; }
}
window.addEventListener('storage', updateBadges);
