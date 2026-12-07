/* Customer experience features shared by every page:
   dark mode, fade-in, fly-to-cart, heart burst, quick view, "added" sheet,
   remember my size, store open/closed, chat bubble, festive themes, confetti, welcome back */

const reduceMotion = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- dark mode ---------- */
const Theme = {
  get(){ return store.get('tz_theme', (window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches) ? 'dark' : 'light'); },
  apply(t){ document.documentElement.dataset.theme = t; const b=$('#themeBtn'); if(b){ b.textContent = t==='dark'?'☀️':'🌙'; b.setAttribute('aria-label', t==='dark'?'Switch to light mode':'Switch to dark mode'); } },
  toggle(){ const t = this.get()==='dark' ? 'light' : 'dark'; store.set('tz_theme', t); this.apply(t); }
};
Theme.apply(Theme.get());
document.addEventListener('click', e=>{ if(e.target.closest('#themeBtn')) Theme.toggle(); });

/* ---------- fade-in on scroll ---------- */
const revealIO = ('IntersectionObserver' in window && !reduceMotion) ? new IntersectionObserver(es=>es.forEach(en=>{
  if(en.isIntersecting){ en.target.classList.add('in'); revealIO.unobserve(en.target); }
}), {rootMargin:'0px 0px -40px 0px'}) : null;
function reveal(root=document){
  if(!revealIO) return;
  $$('.sec, .pcard, .storeCard, .hl, .rev, .member, .tl li, .value', root).forEach(el=>{
    if(el.dataset.rv) return; el.dataset.rv=1; el.classList.add('reveal'); revealIO.observe(el);
  });
}
if(revealIO) new MutationObserver(()=>reveal()).observe(document.body, {childList:true, subtree:true});

/* ---------- remember my size ---------- */
const sizeSys = p => p.sizes===WOMEN ? 'w' : p.sizes===KIDS ? 'k' : 'm';
function mySizeFor(p){ const v = store.get('tz_sizes', {})[sizeSys(p)]; return (v!==undefined && p.sizes.map(String).includes(String(v))) ? String(v) : null; }
function saveMySize(p, size){ const m = store.get('tz_sizes', {}); m[sizeSys(p)] = String(size); store.set('tz_sizes', m); }

/* ---------- store open / closed (India time) ---------- */
function storeStatus(s){
  const parts = new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Kolkata',hour:'2-digit',minute:'2-digit',hour12:false}).formatToParts(new Date());
  const now = (+parts.find(x=>x.type==='hour').value)*60 + (+parts.find(x=>x.type==='minute').value);
  const toMin = t => { const [h,m]=t.split(':').map(Number); return h*60+m; };
  const fmt = t => { const [h,m]=t.split(':').map(Number); return `${((h+11)%12)+1}${m?':'+String(m).padStart(2,'0'):''} ${h<12?'AM':'PM'}`; };
  const o = toMin(s.open), c = toMin(s.close);
  if(now>=o && now<c) return c-now<=60 ? {cls:'soon', text:`Closing soon · ${fmt(s.close)}`} : {cls:'open', text:`Open now · closes ${fmt(s.close)}`};
  return {cls:'closed', text:`Closed · opens ${fmt(s.open)}${now>=c?' tomorrow':''}`};
}
const statusBadge = s => { const st = storeStatus(s); return `<span class="openBadge ${st.cls}"><i></i>${st.text}</span>`; };

/* ---------- heart burst ---------- */
function heartBurst(el){
  if(reduceMotion) return;
  const r = el.getBoundingClientRect();
  for(let i=0;i<8;i++){
    const h = document.createElement('span'); h.className='burst'; h.textContent='♥';
    const a = (Math.PI*2*i)/8, d = 26 + Math.random()*14;
    h.style.left = (r.left + r.width/2) + 'px'; h.style.top = (r.top + r.height/2) + 'px';
    h.style.setProperty('--x', Math.cos(a)*d + 'px'); h.style.setProperty('--y', Math.sin(a)*d + 'px');
    document.body.appendChild(h); setTimeout(()=>h.remove(), 700);
  }
}

/* ---------- fly to cart ---------- */
function flyToCart(fromEl){
  const cart = $('a.ibtn[href="cart.html"]');
  const bump = ()=>{ if(cart){ cart.classList.remove('bump'); void cart.offsetWidth; cart.classList.add('bump'); } };
  if(!fromEl || !cart || reduceMotion){ bump(); return; }
  const a = fromEl.getBoundingClientRect(), b = cart.getBoundingClientRect();
  const fly = document.createElement('div'); fly.className='fly';
  fly.innerHTML = fromEl.innerHTML;
  Object.assign(fly.style,{left:a.left+'px', top:a.top+'px', width:a.width+'px', height:a.height+'px'});
  document.body.appendChild(fly);
  requestAnimationFrame(()=>requestAnimationFrame(()=>{
    fly.style.transform = `translate(${b.left + b.width/2 - (a.left + a.width/2)}px, ${b.top + b.height/2 - (a.top + a.height/2)}px) scale(.08) rotate(-25deg)`;
    fly.style.opacity = '.4';
  }));
  setTimeout(()=>{ fly.remove(); bump(); }, 750);
}

/* ---------- modal helper ---------- */
function openModal(html, cls=''){
  closeModal();
  const m = document.createElement('div'); m.className='modal'; m.id='modal';
  m.innerHTML = `<div class="modalBox ${cls}" role="dialog" aria-modal="true"><button class="mClose" aria-label="Close">✕</button>${html}</div>`;
  document.body.appendChild(m); document.body.classList.add('noScroll');
  requestAnimationFrame(()=>m.classList.add('open'));
  m.addEventListener('click', e=>{ if(e.target===m || e.target.closest('.mClose')) closeModal(); });
  setTimeout(()=>{ const f = m.querySelector('button:not(.mClose), a, input'); f && f.focus({preventScroll:true}); }, 50);
  return m;
}
function closeModal(){ const m=$('#modal'); if(m){ m.remove(); document.body.classList.remove('noScroll'); } }
document.addEventListener('keydown', e=>{ if(e.key==='Escape') closeModal(); });

/* ---------- "added to cart" sheet with complete-the-look ---------- */
function addedSheet(p, ci, size, qty){
  const picks = [...PRODUCTS.filter(x=>x.id!==p.id && x.cat!==p.cat), ...PRODUCTS.filter(x=>x.id!==p.id && x.cat===p.cat)].slice(0,3);
  const t = Cart.totals(), left = DELIVERY.freeAbove - t.sub;
  openModal(`
    <div class="added"><div class="addedImg stage ${bgFor(p)}"><div class="shoe">${shoe(p,ci)}</div></div>
      <div><b>✓ Added to cart</b><div class="muted">${esc(p.name)} · ${esc(p.colors[ci].name)} · Size ${esc(size)} × ${qty}</div>
      <div class="muted" style="margin-top:4px">${left>0?`Add ${inr(left)} more for free delivery in ${DELIVERY.localName} 🚚`:`🎉 Free delivery in ${DELIVERY.localName} unlocked`}</div></div></div>
    <h4 style="margin:18px 0 10px">Complete your look</h4>
    <div class="lookRow">${picks.map(x=>`<button class="lookItem" data-qv="${x.id}"><span class="stage ${bgFor(x)}"><span class="shoe">${shoe(x,0)}</span></span><b>${esc(x.name)}</b><small>${inr(x.price)}</small></button>`).join('')}</div>
    <div class="mActs"><button class="btn line" data-close>Continue shopping</button><a class="btn dark" href="cart.html">View cart (${Cart.count()}) →</a></div>`, 'sheet');
  $('#modal [data-close]').onclick = closeModal;
}

/* ---------- quick view ---------- */
function quickView(id, ci=0){
  const p = byId(id); if(!p) return;
  let size = mySizeFor(p), qty = 1;
  const avail = s => STORES.some(sr=>stockOf(p.id,ci,s,sr.k)>0);
  if(size && !avail(size)) size = null;
  const m = openModal(`
    <div class="qv">
      <a class="qvImg stage ${bgFor(p)}" href="${productUrl(p,ci)}"><div class="shoe" id="qvShoe">${shoe(p,ci)}</div></a>
      <div class="qvInfo">
        <small class="eyebrow">${catName(p.cat)} · ${p.sub}</small>
        <h3>${esc(p.name)}</h3>
        <div class="pr" style="margin:6px 0 12px"><b style="font-size:24px">${inr(p.price)}</b><s>${inr(p.mrp)}</s><em>${off(p)}% off</em></div>
        <div class="label"><span>Colour: <span class="muted" id="qvColor">${esc(p.colors[ci].name)}</span></span></div>
        <div class="swatches" id="qvSw">${p.colors.map((c,i)=>`<button class="sw ${i===ci?'on':''}" data-c="${i}" aria-label="${esc(c.name)}">${shoe(p,i)}</button>`).join('')}</div>
        <div class="label" style="margin-top:14px"><span>Size <span class="muted" id="qvHint"></span></span></div>
        <div class="sizes" id="qvSizes"></div>
        <div class="buy" style="margin-top:16px"><div class="qty"><button data-q="-1" aria-label="Decrease">−</button><span id="qvQty">1</span><button data-q="1" aria-label="Increase">+</button></div><button class="btn dark" id="qvAdd">Add to cart</button></div>
        <a class="link" style="display:inline-block;margin-top:14px" href="${productUrl(p,ci)}" id="qvMore">View full details →</a>
      </div>
    </div>`, 'wide');
  const drawSizes = ()=>{
    $('#qvSizes').innerHTML = p.sizes.map(s=>`<button class="sz ${String(size)===String(s)?'on':''} ${avail(s)?'':'out'}" data-s="${s}" ${avail(s)?'':'disabled'}>${s}</button>`).join('');
    $('#qvHint').textContent = size ? (String(size)===mySizeFor(p) ? `· your size ${size} ✓` : `· ${size} selected`) : '';
  };
  drawSizes();
  m.addEventListener('click', e=>{
    const c = e.target.closest('[data-c]'); if(c){ ci=+c.dataset.c; $('#qvShoe').innerHTML=shoe(p,ci); $('#qvColor').textContent=p.colors[ci].name; $$('#qvSw .sw').forEach((b,i)=>b.classList.toggle('on',i===ci)); $('#qvMore').href=productUrl(p,ci); if(size&&!avail(size)) size=null; drawSizes(); }
    const s = e.target.closest('[data-s]'); if(s && !s.disabled){ size=s.dataset.s; saveMySize(p,size); drawSizes(); }
    const q = e.target.closest('[data-q]'); if(q){ qty=Math.max(1,Math.min(10,qty+ +q.dataset.q)); $('#qvQty').textContent=qty; }
    if(e.target.closest('#qvAdd')){
      if(!size){ toast('Please select a size'); return; }
      const img = $('#qvShoe'); Cart.add(p.id, ci, size, qty); flyToCart(img);
      setTimeout(()=>addedSheet(p, ci, size, qty), 500);
    }
  });
}
document.addEventListener('click', e=>{ const b=e.target.closest('[data-qv]'); if(b){ e.preventDefault(); quickView(b.dataset.qv); } });

/* ---------- confetti ---------- */
function confetti(){
  if(reduceMotion) return;
  const c = document.createElement('canvas'); c.className='confetti'; document.body.appendChild(c);
  const ctx = c.getContext('2d'); c.width = innerWidth; c.height = innerHeight;
  const cols = ['#e0262b','#f5b700','#25d366','#3aa0ff','#ff7eb6','#111'];
  const ps = Array.from({length:140}, ()=>({x:innerWidth/2, y:innerHeight/3, vx:(Math.random()-.5)*14, vy:Math.random()*-12-4, s:4+Math.random()*6, c:cols[Math.random()*cols.length|0], r:Math.random()*6, vr:(Math.random()-.5)*.4}));
  let t=0; (function frame(){
    ctx.clearRect(0,0,c.width,c.height);
    ps.forEach(p=>{ p.vy+=.35; p.x+=p.vx; p.y+=p.vy; p.vx*=.99; p.r+=p.vr; ctx.save(); ctx.translate(p.x,p.y); ctx.rotate(p.r); ctx.fillStyle=p.c; ctx.fillRect(-p.s/2,-p.s/4,p.s,p.s/2); ctx.restore(); });
    if(++t<160) requestAnimationFrame(frame); else c.remove();
  })();
}

/* ---------- chat bubble (once per visit, after 20 s) ---------- */
function chatBubble(){
  try{ if(sessionStorage.getItem('tz_bubble')) return; }catch(e){}
  setTimeout(()=>{
    if($('#modal') || !$('.wa-float')) return;
    try{ sessionStorage.setItem('tz_bubble','1'); }catch(e){}
    const pName = (typeof P!=='undefined' && P) ? P.name : null;
    const b = document.createElement('div'); b.className='bubble';
    b.innerHTML = `<button class="bx" aria-label="Close">✕</button><b>👋 Hi! Need help?</b><span>${pName?`Questions about the ${esc(pName)}? Ask us your size.`:'Ask us about sizes, colours or delivery.'}</span>`;
    b.onclick = e=>{ if(e.target.closest('.bx')){ b.remove(); return; } window.open(waLink(pName?`Hi Trend Zone! I have a question about ${pName}.`:'Hi Trend Zone! I need help choosing shoes.'),'_blank','noopener'); b.remove(); };
    document.body.appendChild(b); requestAnimationFrame(()=>b.classList.add('show'));
    setTimeout(()=>b.remove(), 15000);
  }, 20000);
}

/* ---------- festive themes ---------- */
function activeFestival(){
  const pv = qs('festival'); if(pv) return FESTIVALS.find(f=>f.k===pv) || null;
  const ymd = new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Kolkata',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date()), md = ymd.slice(5);
  return FESTIVALS.find(f=>{
    if(f.from.length===10) return ymd>=f.from && ymd<=f.to;
    return f.from<=f.to ? (md>=f.from && md<=f.to) : (md>=f.from || md<=f.to);
  }) || null;
}
function festive(){
  const f = activeFestival(); if(!f) return;
  try{ if(sessionStorage.getItem('tz_fest_off')===f.k) return; }catch(e){}
  document.documentElement.dataset.fest = f.k;
  const hdr = $('.hdr');
  const bar = document.createElement('div'); bar.className='festBar';
  bar.innerHTML = `<span>${esc(f.msg)}</span><button aria-label="Hide">✕</button>`;
  hdr && hdr.parentNode.insertBefore(bar, hdr);
  if(reduceMotion) return;
  const c = document.createElement('canvas'); c.className='festFx'; document.body.appendChild(c);
  const ctx = c.getContext('2d'); const rs=()=>{ c.width=innerWidth; c.height=innerHeight; }; rs(); addEventListener('resize', rs);
  const presets = {
    snow:{cols:['#ffffff','#e8f1ff'], n:60, vy:[.4,1.2], size:[2,4], shape:'dot'},
    sparkle:{cols:['#f5b700','#ffd86b','#ffffff','#e0262b'], n:45, vy:[.3,.9], size:[2,4], shape:'star'},
    colors:{cols:['#ff2d75','#ffb400','#00c2ff','#7ed957','#a259ff'], n:55, vy:[.5,1.4], size:[4,8], shape:'dot'},
    lights:{cols:['#ffb400','#ff7a00','#ffd86b'], n:40, vy:[-.6,-.2], size:[2,4], shape:'glow'}
  }[f.fx] || {cols:['#f5b700'], n:30, vy:[.4,1], size:[2,4], shape:'dot'};
  const rnd=(a,b)=>a+Math.random()*(b-a);
  const ps = Array.from({length:presets.n}, ()=>({x:rnd(0,innerWidth), y:rnd(0,innerHeight), vy:rnd(...presets.vy), vx:rnd(-.3,.3), s:rnd(...presets.size), c:presets.cols[Math.random()*presets.cols.length|0], t:rnd(0,6)}));
  let on = true, frames = 0;
  bar.querySelector('button').onclick = ()=>{ on=false; c.remove(); bar.remove(); delete document.documentElement.dataset.fest; try{ sessionStorage.setItem('tz_fest_off', f.k); }catch(e){} };
  (function loop(){
    if(!on) return; ctx.clearRect(0,0,c.width,c.height);
    ps.forEach(p=>{
      p.y+=p.vy; p.x+=p.vx+Math.sin((p.t+=.02))*.3;
      if(p.y>c.height+10) p.y=-10; if(p.y<-10) p.y=c.height+10; if(p.x<-10) p.x=c.width+10; if(p.x>c.width+10) p.x=-10;
      ctx.globalAlpha = presets.shape==='glow' ? .5+.5*Math.sin(p.t*3) : .85; ctx.fillStyle=p.c;
      if(presets.shape==='star'){ ctx.save(); ctx.translate(p.x,p.y); ctx.rotate(p.t); ctx.fillRect(-p.s,-.6,p.s*2,1.2); ctx.fillRect(-.6,-p.s,1.2,p.s*2); ctx.restore(); }
      else { ctx.beginPath(); ctx.arc(p.x,p.y,p.s,0,7); ctx.fill(); }
    });
    if(++frames < 60*40) requestAnimationFrame(loop); else c.remove();      // stops after ~40 s to save battery
  })();
}

/* ---------- welcome back ---------- */
function welcomeBack(){
  const n = (store.get('tz_checkout',{}).name||'').split(' ')[0];
  if(!n) return null;
  try{ if(!sessionStorage.getItem('tz_welcome')){ sessionStorage.setItem('tz_welcome','1'); setTimeout(()=>toast(`Welcome back, ${esc(n)} 👋`), 900); } }catch(e){}
  return n;
}

/* ---------- start ---------- */
function startUX(){ reveal(); chatBubble(); festive(); welcomeBack(); }
