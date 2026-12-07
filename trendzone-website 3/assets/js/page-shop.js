/* shop.html */
const F = {
  cat:  qs('cat') || 'all',
  store: (qs('store')||'').split(',').filter(k=>STORES.some(s=>s.k===k)),
  max:  Math.min(2500, Math.max(400, +(qs('max')) || 2500)),
  sort: ['pop','new','low','high','off'].includes(qs('sort')) ? qs('sort') : 'pop',
  q:    (qs('q')||'').trim().slice(0,80)
};
if(!['all','sale',...CATEGORIES.map(c=>c.k)].includes(F.cat)) F.cat = 'all';
renderChrome(F.cat==='all' ? '' : F.cat);

const CAT_OPTS = [{k:'all',name:'All shoes'}, ...CATEGORIES, {k:'sale',name:'Sale'}];
const inStoreAt = (p, sk) => p.colors.some((c,ci)=>p.sizes.some(z=>stockOf(p.id,ci,z,sk)>0));
const matchCat = (p, k) => k==='all' || (k==='sale' ? off(p)>=38 : p.cat===k);

function apply(){
  const sr = searchProducts(F.q);
  const allowed = new Set(sr.list.map(p=>p.id));
  let list = PRODUCTS.filter(p =>
    allowed.has(p.id) &&
    matchCat(p, F.cat) &&
    p.price <= F.max &&
    F.store.every(sk => inStoreAt(p, sk))
  );
  const s = F.sort, idx = p => PRODUCTS.indexOf(p);
  list.sort((a,b)=> s==='low'?a.price-b.price : s==='high'?b.price-a.price : s==='off'?off(b)-off(a)
      : s==='new'?((b.tag==='New')-(a.tag==='New')) || idx(a)-idx(b) : idx(a)-idx(b));

  $('#grid').innerHTML = list.length ? list.map(productCard).join('')
    : `<div class="empty"><div class="big">👟</div><h3 style="color:var(--ink);margin:8px 0">No shoes match these filters</h3><p>Try removing a filter, or <a href="https://wa.me/${SITE.whatsapp}" style="text-decoration:underline" target="_blank" rel="noopener">ask us on WhatsApp</a> — we may have it in store.</p></div>`;
  $('#count').textContent = `${list.length} product${list.length===1?'':'s'}`;
  $('#note').hidden = !(F.q && !sr.exact && list.length);
  $('#note').innerHTML = `No exact match for <b>"${esc(F.q)}"</b> — showing the closest products. <a href="https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent('Hi! Do you have '+F.q+'?')}" target="_blank" rel="noopener">Ask us on WhatsApp</a>`;

  // heading
  const cn = CAT_OPTS.find(c=>c.k===F.cat).name;
  $('#title').textContent = F.q ? `Results for "${F.q}"` : (F.cat==='all' ? 'All shoes' : F.cat==='sale' ? 'Sale' : cn);
  $('#subtitle').textContent = F.cat==='sale' ? `Big savings — up to ${Math.max(...PRODUCTS.map(off))}% off.` : (CATEGORIES.find(c=>c.k===F.cat)||{blurb:'Fresh styles from both our Meerut stores.'}).blurb;
  document.title = $('#title').textContent + ' – Trend Zone Collection';
  $('#crumbs').innerHTML = `<a href="index.html">Home</a> › ${F.cat==='all'&&!F.q ? '<b>Shop</b>' : `<a href="shop.html">Shop</a> › <b>${esc($('#title').textContent)}</b>`}`;

  // filter UI
  $('#fCat').innerHTML = CAT_OPTS.map(c=>`<label class="opt"><input type="radio" name="cat" value="${c.k}" ${F.cat===c.k?'checked':''}>${c.name}<span class="n">${PRODUCTS.filter(p=>matchCat(p,c.k)).length}</span></label>`).join('');
  $('#fStore').innerHTML = STORES.map(s=>`<label class="opt"><input type="checkbox" value="${s.k}" ${F.store.includes(s.k)?'checked':''}>${s.short}<span class="n">${PRODUCTS.filter(p=>inStoreAt(p,s.k)).length}</span></label>`).join('');
  $('#fPrice').value = F.max; $('#priceVal').textContent = 'up to ' + inr(F.max);
  $('#sort').value = F.sort;

  const chips = [];
  if(F.q) chips.push(['q', `"${esc(F.q)}"`]);
  F.store.forEach(sk=>chips.push(['store:'+sk, 'In stock: '+STORES.find(s=>s.k===sk).short]));
  if(F.max<2500) chips.push(['max', 'Under '+inr(F.max)]);
  $('#active').innerHTML = chips.map(([k,l])=>`<button class="chip on" data-rm="${k}">${l}<span class="x">✕</span></button>`).join('');

  // keep URL in sync (shareable links)
  const u = new URLSearchParams();
  if(F.cat!=='all') u.set('cat',F.cat); if(F.store.length) u.set('store',F.store.join(','));
  if(F.max<2500) u.set('max',F.max); if(F.sort!=='pop') u.set('sort',F.sort); if(F.q) u.set('q',F.q);
  history.replaceState(null,'', 'shop.html' + (u.toString()?'?'+u:''));
}

$('#filters').addEventListener('change', e=>{
  const t = e.target;
  if(t.name==='cat') F.cat = t.value;
  if(t.type==='checkbox') F.store = $$('#fStore input:checked').map(i=>i.value);
  apply();
});
$('#fPrice').addEventListener('input', e=>{ F.max = +e.target.value; apply(); });
$('#sort').addEventListener('change', e=>{ F.sort = e.target.value; apply(); });
$('#reset').onclick = ()=>{ Object.assign(F,{cat:'all',store:[],max:2500,q:''}); const si=$('.search input'); if(si) si.value=''; apply(); };
$('#filterBtn').onclick = ()=> $('#filters').classList.toggle('open');
$('#active').addEventListener('click', e=>{
  const b = e.target.closest('[data-rm]'); if(!b) return; const k = b.dataset.rm;
  if(k==='q'){ F.q=''; const si=$('.search input'); if(si) si.value=''; }
  else if(k==='max') F.max=2500; else F.store = F.store.filter(s=>'store:'+s!==k);
  apply();
});
apply();
