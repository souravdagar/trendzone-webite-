/* product.html */
const P = byId(qs('id'));
if(!P){
  renderChrome('');
  $('#page').innerHTML = `<div class="done" style="margin-top:40px"><div class="big">🔍</div><h2>Product not found</h2><p style="color:var(--soft)">It may have sold out or the link is wrong.</p><a class="btn dark" href="shop.html">Browse all shoes</a></div>`;
  $('#sticky').remove();
} else {
renderChrome(P.cat);
Recent.push(P.id);
document.title = `${P.name} – ${SITE.name}`;

const SIZE_CM = {6:24.5,7:25.4,8:26.2,9:27.1,10:27.9, 3:22.0,4:22.8,5:23.7, '10C':17.1,'11C':18.0,'12C':18.8,'13C':19.7,'1':20.5,'2':21.4};
const VIEWS = (P.type==='sneaker'
  ? [{label:'Side view',bg:'bg0',t:'rotate(-6deg)'},{label:'Inside view',bg:'bg1',t:'scaleX(-1) rotate(-4deg)'},{label:'Detail — sole & grip',bg:'bg2',t:'scale(1.85) translate(-14%,-6%)'},{label:'Lifestyle angle',bg:'bg3',t:'rotate(-22deg) scale(.92) translateY(-4%)'}]
  : [{label:'Side view',bg:'bg0',t:'none'},{label:'Other side',bg:'bg1',t:'scaleX(-1)'},{label:'Detail — footbed',bg:'bg2',t:'scale(1.7) translate(-6%,-10%)'},{label:'Angled',bg:'bg3',t:'rotate(-14deg) scale(.95)'}])
  .concat([{label:'360° — drag to spin', bg:'bg0', spin:true}]);

let st = {color: Math.max(0, Math.min(parseInt(qs('color'),10) || 0, P.colors.length-1)), view:0, size:null, qty:1, rating:0, zoom:false};
const total = (ci,s) => STORES.reduce((a,sr)=>a+stockOf(P.id,ci,s,sr.k),0);
const live = STOCK_LIVE();

/* remembered size */
const mine = mySizeFor(P);
if(mine && total(st.color, mine) > 0) st.size = mine;

/* static info */
$('#crumbs').innerHTML = `<a href="index.html">Home</a> › <a href="shop.html?cat=${P.cat}">${catName(P.cat)}</a> › <a href="shop.html?cat=${P.cat}&q=${encodeURIComponent(P.sub)}">${esc(P.sub)}</a> › <b>${esc(P.name)}</b>`;
$('#eyebrow').textContent = `${catName(P.cat)} · ${P.sub}`;
$('#name').textContent = P.name;
$('#desc').textContent = P.desc;
$('#price').textContent = inr(P.price); $('#mrp').textContent = inr(P.mrp); $('#offPct').textContent = off(P)+'% OFF';
$('#tags').innerHTML = (P.tag?`<span class="pill ${P.tag==='Sale'?'red':P.tag==='New'?'dark':'red'}">${P.tag}</span>`:'') + `<span class="pill">${P.colors.length} colour${P.colors.length>1?'s':''}</span>`;
$('#offerFree').innerHTML = `🛵 <span><b>Free delivery in ${DELIVERY.localName}</b> on orders above ${inr(DELIVERY.freeAbove)} · courier across India</span>`;
$('#details').innerHTML = P.details.map(d=>`<li>${esc(d)}</li>`).join('');
$('#sizeTable').innerHTML = `<table><tr><th>Size</th>${P.sizes.map(s=>`<th>${s}</th>`).join('')}</tr><tr><td>Foot length (cm)</td>${P.sizes.map(s=>`<td>${SIZE_CM[s]||'–'}</td>`).join('')}</tr></table><p style="margin-top:10px">Between sizes? Go one size up. Not sure? Try it in store or ask us on WhatsApp.</p>`;
$('#highlights').innerHTML = HIGHLIGHTS[P.type].map(([i,b,s])=>`<div class="hl"><div class="n">${i}</div><b>${b}</b><span>${s}</span></div>`).join('');
$('#styleTips').innerHTML = (STYLE_TIPS[P.type]||[]).map(([i,b,s])=>`<div class="tip"><span class="tipIc">${i}</span><div><b>${b}</b><small>${s}</small></div><span class="tipShoe stage ${bgFor(P)}"><span class="shoe">${shoe(P,st.color)}</span></span></div>`).join('');

/* ---------- gallery: views, 360° spin, zoom, swipe ---------- */
let spinA = -20, spinAuto = null;
function renderGallery(){
  const v = VIEWS[st.view];
  stopZoom();
  $('#stage').className = 'stage ' + v.bg;
  if(v.spin){
    $('#shoe').style.transform = '';
    $('#shoe').innerHTML = `<div class="spin3d" id="spin"><div class="face">${shoe(P,st.color)}</div><div class="face back">${shoe(P,st.color)}</div></div><span class="spinHint">↔ Drag to spin</span>`;
    setSpin(spinA); startAutoSpin();
  } else {
    stopAutoSpin();
    $('#shoe').innerHTML = shoe(P, st.color);
    $('#shoe').style.transform = v.t;
  }
  $('#viewLabel').textContent = v.label;
  $('#zoomBtn').hidden = !!v.spin;
  $('#thumbs').innerHTML = VIEWS.map((w,i)=>`<button class="thumb ${i===st.view?'on':''}" data-view="${i}" aria-label="${w.label}"><div class="stage ${w.bg}"><div class="shoe" style="transform:${w.t||'rotate(-20deg)'}">${shoe(P,st.color)}</div></div>${w.spin?'<span class="t360">360°</span>':''}</button>`).join('');
  $('#gDots').innerHTML = VIEWS.map((w,i)=>`<i class="${i===st.view?'on':''}"></i>`).join('');
}
function go(i){ st.view = (i+VIEWS.length)%VIEWS.length; renderGallery(); }
$('#thumbs').addEventListener('click', e=>{ const b=e.target.closest('[data-view]'); if(b) go(+b.dataset.view); });
$('#prev').onclick = ()=>go(st.view-1);
$('#next').onclick = ()=>go(st.view+1);

function setSpin(a){ spinA = a; const s=$('#spin'); if(s) s.style.transform = `rotateY(${a}deg)`; }
function startAutoSpin(){ stopAutoSpin(); if(reduceMotion) return; spinAuto = setInterval(()=>setSpin(spinA+0.6), 16); }
function stopAutoSpin(){ if(spinAuto){ clearInterval(spinAuto); spinAuto=null; } }

/* pointer handling: drag = spin (360 view) · swipe = next/prev (other views) · zoom follows pointer */
const main = $('.mainImg');
let drag = null;
main.addEventListener('pointerdown', e=>{
  if(e.target.closest('button,a')) return;
  drag = {x:e.clientX, y:e.clientY, a:spinA, moved:false};
  if(VIEWS[st.view].spin){ stopAutoSpin(); main.setPointerCapture(e.pointerId); }
});
main.addEventListener('pointermove', e=>{
  if(st.zoom){ zoomAt(e); return; }
  if(!drag) return;
  const dx = e.clientX-drag.x;
  if(Math.abs(dx)>4) drag.moved = true;
  if(VIEWS[st.view].spin) setSpin(drag.a + dx*0.8);
});
main.addEventListener('pointerup', e=>{
  if(!drag) return;
  const dx = e.clientX-drag.x, dy = e.clientY-drag.y;
  if(!VIEWS[st.view].spin && !st.zoom && Math.abs(dx)>45 && Math.abs(dx)>Math.abs(dy)) go(st.view + (dx<0?1:-1));
  drag = null;
});
main.addEventListener('pointercancel', ()=>{ drag=null; });
main.addEventListener('dblclick', e=>{ if(!VIEWS[st.view].spin){ st.zoom ? stopZoom() : startZoom(e); } });
$('#zoomBtn').onclick = e=>{ e.stopPropagation(); st.zoom ? stopZoom() : startZoom(); };
function startZoom(e){ st.zoom = true; main.classList.add('zooming'); $('#zoomBtn').textContent='✕'; $('#zoomBtn').setAttribute('aria-label','Zoom out'); if(e) zoomAt(e); else { $('#stage').style.transformOrigin='50% 50%'; } }
function stopZoom(){ st.zoom = false; main.classList.remove('zooming'); const z=$('#zoomBtn'); if(z){ z.textContent='🔍'; z.setAttribute('aria-label','Zoom in'); } $('#stage').style.transformOrigin=''; }
function zoomAt(e){ const r = main.getBoundingClientRect(); $('#stage').style.transformOrigin = `${((e.clientX-r.left)/r.width*100).toFixed(1)}% ${((e.clientY-r.top)/r.height*100).toFixed(1)}%`; }
document.addEventListener('keydown', e=>{ if(e.target.matches('input,textarea')) return; if(e.key==='ArrowRight') go(st.view+1); if(e.key==='ArrowLeft') go(st.view-1); });

/* ---------- colours ---------- */
function renderSwatches(){
  $('#swatches').innerHTML = P.colors.map((c,i)=>`<button class="sw ${i===st.color?'on':''}" data-color="${i}" title="${esc(c.name)}" aria-label="${esc(c.name)}">${shoe(P,i)}</button>`).join('');
  $('#colorName').textContent = P.colors[st.color].name;
}
$('#swatches').addEventListener('click', e=>{
  const b=e.target.closest('[data-color]'); if(!b) return; st.color=+b.dataset.color;
  history.replaceState(null,'',productUrl(P, st.color||''));
  renderSwatches(); renderGallery(); renderSizes(); renderStores(); updateSticky(); updateShip(); updateUrgent();
  $$('#styleTips .shoe').forEach(s=>s.innerHTML = shoe(P,st.color));
});

/* ---------- sizes ---------- */
function renderSizes(){
  if(st.size!==null && total(st.color,st.size)===0) st.size=null;
  $('#sizes').innerHTML = P.sizes.map(s=>{ const t=total(st.color,s);
    return `<button class="sz ${String(st.size)===String(s)?'on':''} ${t===0?'out':(live&&t<=2)?'low':''} ${String(s)===mine?'mine':''}" data-size="${s}" ${t===0?'disabled aria-disabled="true" title="Out of stock"':''}>${s}</button>`; }).join('');
  $('#sizeHint').textContent = st.size!==null ? (String(st.size)===mySizeFor(P) ? `· your size ${st.size} ✓` : `· ${st.size} selected`) : (P.cat==='kids' ? '(kids UK)' : '(UK)');
}
$('#sizes').addEventListener('click', e=>{
  const b=e.target.closest('[data-size]'); if(!b||b.disabled) return;
  st.size=b.dataset.size; saveMySize(P, st.size);
  renderSizes(); renderStores(); updateSticky(); updateShip(); updateUrgent();
});
function updateUrgent(){
  const u = $('#urgent');
  if(!live || st.size===null){ u.hidden = true; return; }
  const t = total(st.color, st.size);
  u.hidden = !(t>0 && t<=2);
  if(!u.hidden){ const where = STORES.filter(s=>stockOf(P.id,st.color,st.size,s.k)>0).map(s=>s.short).join(' & '); u.innerHTML = `🔥 Only ${t} left in size ${esc(st.size)} · at ${where}`; }
}

/* ---------- store availability ---------- */
function renderStores(){
  $('#storeFor').textContent = st.size!==null ? `${P.colors[st.color].name} · size ${st.size}` : 'Pick a size to check';
  let best=null;
  if(live && st.size!==null){ const q = STORES.map(s=>stockOf(P.id,st.color,st.size,s.k)); const m=Math.max(...q); if(m>0) best=STORES[q.indexOf(m)].k; }
  $('#stores').innerHTML = STORES.map(sr=>{
    let status, q=1;
    if(!live){
      status = `<div class="status ok"><i></i>${st.size!==null?`Size ${esc(st.size)} — reserve and we'll keep it ready`:'Reserve any size to try here'}</div>`;
    } else if(st.size===null){
      const n = P.sizes.filter(s=>stockOf(P.id,st.color,s,sr.k)>0);
      status = n.length ? `<div class="status ok"><i></i>Sizes in stock: ${n.join(', ')}</div>` : `<div class="status no"><i></i>This colour is not here — we can bring it</div>`;
    } else {
      q = stockOf(P.id,st.color,st.size,sr.k);
      status = q>0 ? `<div class="status ok"><i></i>In stock${q<=2?' · only '+q+' left':''} · ready for pickup today</div>` : `<div class="status no"><i></i>Not here — we can bring it in 1 day</div>`;
    }
    return `<div class="store ${best===sr.k?'best':''}"><div class="ic">${sr.icon}</div>
      <div><h4>${sr.name}${best===sr.k?' <span style="font-size:11px;color:var(--green)">· best pick</span>':''}</h4><p>${sr.sub}</p>${statusBadge(sr)}${status}</div>
      <div class="acts"><button class="mini g" data-reserve="${sr.k}">${q>0?'Reserve to try':'Request transfer'}</button><a class="mini" target="_blank" rel="noopener" href="${sr.map}">Directions</a></div></div>`;
  }).join('');
}
function needSize(){ if(st.size===null){ toast('Please select a size'); $('#sizes').scrollIntoView({behavior:'smooth',block:'center'}); return true; } return false; }
$('#stores').addEventListener('click', e=>{
  const b=e.target.closest('[data-reserve]'); if(!b||needSize()) return;
  const sr = STORES.find(s=>s.k===b.dataset.reserve);
  window.open(waLink(`Hi Trend Zone! 👋\nPlease ${stockOf(P.id,st.color,st.size,sr.k)>0?'reserve':'bring'} this for me to try:\n\n👟 ${P.name}\nColour: ${P.colors[st.color].name}\nSize: ${st.size}\nStore: ${sr.name}\n\n${location.href}`),'_blank','noopener');
});

/* ---------- buy ---------- */
$('#minus').onclick=()=>{ st.qty=Math.max(1,st.qty-1); $('#qty').textContent=st.qty; updateSticky(); updateShip(); };
$('#plus').onclick =()=>{ st.qty=Math.min(10,st.qty+1); $('#qty').textContent=st.qty; updateSticky(); updateShip(); };
function addCart(){
  if(needSize()) return;
  Cart.add(P.id, st.color, st.size, st.qty);
  flyToCart($('#shoe'));
  setTimeout(()=>addedSheet(P, st.color, st.size, st.qty), 550);
}
$('#addCart').onclick = addCart; $('#sAdd').onclick = addCart;
$('#buyWa').onclick = ()=>{ if(needSize()) return;
  const ss = shipState();
  if(ss.mode==='home' && !ss.q.ok){ toast('Enter your pincode for home delivery'); $('#ship').scrollIntoView({behavior:'smooth',block:'center'}); setTimeout(()=>$('#pin').focus(),400); return; }
  const tot = P.price*st.qty + ss.fee;
  window.open(waLink(`🛍️ Order – ${SITE.name} website\n\n👟 ${P.name}\nColour: ${P.colors[st.color].name}\nSize: ${st.size}\nQty: ${st.qty}\nPrice: ${inr(P.price*st.qty)}\n\n🚚 ${ss.text}${ss.fee?`\nDelivery charge: ${inr(ss.fee)}`:''}\n*Total: ${inr(tot)}*\nPayment: ${DELIVERY.payment}\n\nPlease confirm availability.${ss.mode==='home'?' I will share my address.':''}`),'_blank','noopener'); };
function syncFav(){ const on=Wish.has(P.id); $('#fav').classList.toggle('on',on); $('#fav').textContent=on?'♥':'♡'; }
$('#fav').dataset.wish = P.id; syncFav(); document.addEventListener('click', e=>{ if(e.target.closest('#fav')) setTimeout(syncFav); });

/* ---------- delivery or pickup ---------- */
function renderShip(){
  const sh = Ship.get();
  const opts = [{k:'home', ic:'🚚', t:'Home delivery'}, ...STORES.map(s=>({k:s.k, ic:s.icon, t:'Pick up at '+s.short}))];
  $('#ship').innerHTML = opts.map(o=>`<label class="shipOpt"><input type="radio" name="ship" value="${o.k}" ${sh.mode===o.k?'checked':''}><span class="ic">${o.ic}</span>
    <span><b>${o.t}</b><small id="sub_${o.k}"></small>${o.k==='home'?`<div class="shipPin" id="pinRow" ${sh.mode==='home'?'':'hidden'}><input id="pin" inputmode="numeric" maxlength="6" placeholder="Enter pincode" aria-label="Pincode" value="${esc(sh.pin)}"></div>`:''}</span></label>`).join('');
  $('#shipInfo').innerHTML = `<span>💵 ${DELIVERY.payment}</span><span>🛵 Free ${DELIVERY.localName} delivery above ${inr(DELIVERY.freeAbove)}</span><span>📦 All-India courier ${inr(DELIVERY.courierFee)}</span>`;
  updateShip();
}
function shipState(){
  const sh = Ship.get(), amt = P.price*st.qty;
  if(sh.mode==='home'){ const q = deliveryQuote(sh.pin, amt); return {mode:'home', q, fee:q.ok?q.fee:0, text: q.ok ? `Home delivery to ${sh.pin} (${q.fee?inr(q.fee):'free'}, arrives ${q.eta})` : null}; }
  const sr = STORES.find(s=>s.k===sh.mode), pi = pickupInfo(sh.mode, [{id:P.id, ci:st.color, size:st.size}]);
  return {mode:sh.mode, fee:0, text:`Pick up at ${sr.name}${pi.ready===false?' (ready '+fmtDate(addDays(1))+')':pi.ready?' (ready today)':''}`};
}
function updateShip(){
  const sh = Ship.get(), amt = P.price*st.qty, q = deliveryQuote(sh.pin, amt);
  const hs = $('#sub_home'); hs.textContent = q.msg; hs.className = q.ok ? 'ok' : (sh.pin ? 'warn' : '');
  STORES.forEach(s=>{ const pi = pickupInfo(s.k, st.size===null?[]:[{id:P.id, ci:st.color, size:st.size}]); const el=$('#sub_'+s.k); el.textContent=pi.msg; el.className = pi.ready===true?'ok':pi.ready===false?'warn':''; });
  $('#pinRow').hidden = sh.mode!=='home';
  $('#shipSum').textContent = sh.mode==='home' ? (q.ok ? `${q.fee?inr(q.fee):'Free'} · ${q.eta}` : '') : 'Free pickup';
}
$('#ship').addEventListener('change', e=>{ if(e.target.name==='ship'){ Ship.set({mode:e.target.value}); updateShip(); if(e.target.value==='home') setTimeout(()=>$('#pin').focus(),50); } });
$('#ship').addEventListener('input', e=>{ if(e.target.id==='pin'){ e.target.value=e.target.value.replace(/\D/g,'').slice(0,6); Ship.set({pin:e.target.value}); updateShip(); } });

/* ---------- reviews (real ones from data.js; new ones are sent on WhatsApp) ---------- */
const RV = REVIEWS.filter(r=>r.product===P.id);
function renderReviews(){
  if(RV.length){
    const avg = RV.reduce((a,r)=>a+r.rating,0)/RV.length, stars = n => '★★★★★'.slice(0,Math.round(n)) + '☆☆☆☆☆'.slice(0,5-Math.round(n));
    $('#ratingLine').innerHTML = `<span class="stars">${stars(avg)}</span><b style="color:var(--ink)">${avg.toFixed(1)}</b> · <a href="#reviews" style="text-decoration:underline">${RV.length} review${RV.length>1?'s':''}</a>`;
    $('#revSub').textContent = `What customers say about the ${P.name}.`;
    const dist = [5,4,3,2,1].map(s=>[s, Math.round(RV.filter(r=>r.rating===s).length/RV.length*100)]);
    $('#revWrap').innerHTML = `<div class="score"><div class="big">${avg.toFixed(1)}</div><div class="stars" style="font-size:18px;margin-top:6px">${stars(avg)}</div><div style="font-size:13px;color:var(--soft);margin-top:4px">${RV.length} review${RV.length>1?'s':''}</div>
      <div class="bars">${dist.map(([s,p])=>`<div class="bar"><span>${s}★</span><div><i style="width:${p}%"></i></div><span>${p}%</span></div>`).join('')}</div></div>
      <div class="rlist">${RV.map((r,i)=>`<div class="rev"><div class="top"><div class="who"><div class="av" style="background:${['#e0262b','#1d2a4a','#1f9d55'][i%3]}">${esc((r.name||'?')[0].toUpperCase())}</div><div><b>${esc(r.name)}</b><small>${r.store?esc((STORES.find(s=>s.k===r.store)||{short:''}).short)+' store · ':''}${r.date?new Date(r.date).toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'}):''}</small></div></div></div>
        <div class="stars" style="margin-top:10px">${'★'.repeat(r.rating)}<span style="color:#ddd">${'★'.repeat(5-r.rating)}</span></div>${r.title?`<h5>${esc(r.title)}</h5>`:''}<p>${esc(r.text)}</p>${r.size?`<div class="meta"><span>Size: ${esc(r.size)}</span></div>`:''}</div>`).join('')}</div>`;
  } else {
    $('#ratingLine').innerHTML = `<span style="color:var(--soft)">✨ New in store</span> · <a href="#reviews" style="text-decoration:underline">Be the first to review</a>`;
    $('#revSub').textContent = 'Bought this pair? Tell us how you like it.';
    $('#revWrap').innerHTML = `<div class="noRev"><div class="big">⭐</div><b>No reviews yet</b><p>Be the first to share how this pair fits and feels.</p></div>`;
  }
}
$('#starpick').innerHTML = [1,2,3,4,5].map(v=>`<button type="button" data-v="${v}" aria-label="${v} star">★</button>`).join('');
$('#starpick').addEventListener('click', e=>{ const b=e.target.closest('[data-v]'); if(!b) return; st.rating=+b.dataset.v; $$('#starpick button').forEach(x=>x.classList.toggle('on',+x.dataset.v<=st.rating)); });
$('#writeBtn').onclick = ()=>{ $('#rform').classList.toggle('open'); if($('#rform').classList.contains('open')) $('#rName').focus(); };
$('#rform').onsubmit = e=>{
  e.preventDefault(); if(!st.rating){ toast('Tap the stars to rate'); return; }
  const msg = `⭐ Review – ${P.name}\n\nRating: ${'★'.repeat(st.rating)}${'☆'.repeat(5-st.rating)} (${st.rating}/5)\nName: ${$('#rName').value.trim()}\nColour: ${P.colors[st.color].name}${st.size?`\nSize: ${st.size}`:''}\n\n${$('#rText').value.trim()}`;
  window.open(waLink(msg),'_blank','noopener');
  e.target.reset(); st.rating=0; $$('#starpick button').forEach(x=>x.classList.remove('on'));
  $('#rform').classList.remove('open'); toast('Thank you! Your review was sent to the shop 💛');
};

/* ---------- suggestions ---------- */
const sameCat = PRODUCTS.filter(p=>p.id!==P.id && p.cat===P.cat), others = PRODUCTS.filter(p=>p.id!==P.id && p.cat!==P.cat);
$('#likeSub').textContent = `More ${catName(P.cat).toLowerCase()} styles first, then the rest of the collection.`;
$('#rail').innerHTML = [...sameCat, ...others].slice(0,8).map(productCard).join('');
$$('.railNav button').forEach(b=>b.onclick=()=>$('#rail').scrollBy({left:$('#rail').clientWidth*.8*(+b.dataset.dir),behavior:'smooth'}));
const pairA = P.type==='sneaker' ? byId('sport-sandals') : byId('black-runner');
const pairB = PRODUCTS.find(p=>p.id!==P.id && p.id!==pairA.id && p.cat!==P.cat && p.type==='sneaker') || byId('retro-low');
$('#look').innerHTML = [[pairA,'linear-gradient(135deg,#1a1a1a,#3a3a3a)', P.type==='sneaker'?'Gym to street, sorted.':'Add a sneaker.'],[pairB,'linear-gradient(135deg,#e0262b,#ff7a59)','Try something new.']].map(([p,bg,h])=>
  `<div class="lookCard" style="background:${bg}"><div><h3>${h}</h3><p>${esc(p.name)} · ${inr(p.price)}</p></div><div class="shoe">${shoe(p,0)}</div><div style="display:flex;gap:8px;position:relative;z-index:2"><button class="btn white sm" data-qv="${p.id}">Quick add</button><a class="btn white sm" href="${productUrl(p)}">View →</a></div></div>`).join('');

/* ---------- sticky bar ---------- */
function updateSticky(){ $('#sPrice').textContent = inr(P.price*st.qty); $('#sInfo').textContent = P.colors[st.color].name + (st.size!==null?` · size ${st.size}`:' · select a size'); }
if('IntersectionObserver' in window) new IntersectionObserver(([e])=>$('#sticky').classList.toggle('show',!e.isIntersecting && e.boundingClientRect.top<0)).observe($('#addCart'));

$('#sgBtn').onclick = ()=>{ const d=$('#sizeguide'); d.open=true; d.scrollIntoView({behavior:'smooth',block:'center'}); };
renderSwatches(); renderGallery(); renderSizes(); renderStores(); renderShip(); renderReviews(); updateSticky(); updateUrgent();
}
