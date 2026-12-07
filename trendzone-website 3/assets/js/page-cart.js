/* cart.html */
renderChrome('');
const form = Object.assign({name:'', phone:'', addr:'', note:''}, store.get('tz_checkout', {}), {mode:Ship.get().mode, pin:Ship.get().pin});

function render(){
  const items = Cart.items();
  $('#moreSec').hidden = false;
  const inCart = new Set(items.map(i=>i.id));
  $('#more').innerHTML = PRODUCTS.filter(p=>!inCart.has(p.id)).slice(0,8).map(productCard).join('');

  if(!items.length){
    $('#sub').textContent = '';
    $('#content').innerHTML = `<div class="done"><div class="big">🛒</div><h2>Your cart is empty</h2><p style="color:var(--soft)">Find your next favourite pair.</p><div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center"><a class="btn dark" href="shop.html">Start shopping</a>${Wish.list().length?'<a class="btn line" href="wishlist.html">Open wishlist</a>':''}</div></div>`;
    return;
  }
  const t = Cart.totals();
  $('#sub').textContent = `${Cart.count()} item${Cart.count()>1?'s':''} · order on WhatsApp, pick up in store or get it delivered.`;
  $('#content').innerHTML = `<div class="cartLayout">
    <div class="citems">${items.map((i,idx)=>{ const p=byId(i.id), c=p.colors[i.ci]||p.colors[0];
      return `<div class="citem">
        <a class="thumbImg" href="${productUrl(p,i.ci)}"><div class="stage ${bgFor(p)}"><div class="shoe">${shoe(p,i.ci)}</div></div></a>
        <div><a href="${productUrl(p,i.ci)}"><h4>${esc(p.name)}</h4></a>
          <div class="meta">${esc(c.name)} · Size ${esc(i.size)} · ${inr(p.price)} each</div>
          <div class="qty"><button data-q="${idx}" data-d="-1" aria-label="Decrease">−</button><span>${i.qty}</span><button data-q="${idx}" data-d="1" aria-label="Increase">+</button></div></div>
        <div class="right"><b>${inr(p.price*i.qty)}</b><button class="rm" data-rm="${idx}">Remove</button></div>
      </div>`; }).join('')}
      <div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-top:6px"><a class="btn line sm" href="shop.html">← Continue shopping</a><button class="btn line sm" id="clear">Clear cart</button></div>
    </div>

    <form class="summary" id="checkout" novalidate>
      <h3>Order summary</h3>
      <div class="freeBar" id="freeBar"><div class="fbText" id="fbText"></div><div class="fbTrack"><i id="fbFill"></i></div></div>
      <div class="row"><span>MRP total</span><span>${inr(t.mrp)}</span></div>
      <div class="row" style="color:var(--green)"><span>You save</span><span>− ${inr(t.save)}</span></div>
      <div class="row"><span>Subtotal</span><span>${inr(t.sub)}</span></div>
      <div class="row"><span id="shipLbl">Delivery</span><span id="shipVal">Free</span></div>
      <div class="row total"><span>Total</span><span id="totalVal">${inr(t.sub)}</span></div>
      <div class="note" id="etaNote" style="text-align:left"></div>

      <div class="field" id="fName"><label for="name">Your name</label><input id="name" autocomplete="name" value="${esc(form.name)}"><span class="err">Please enter your name</span></div>
      <div class="field" id="fPhone"><label for="phone">Mobile number</label><input id="phone" inputmode="numeric" maxlength="10" autocomplete="tel" placeholder="10-digit number" value="${esc(form.phone)}"><span class="err">Enter a valid 10-digit mobile number</span></div>
      <div class="field"><label>How do you want it?</label>
        <div class="radio">
          <label><input type="radio" name="mode" value="home" ${form.mode==='home'?'checked':''}><span>🚚 Home delivery<small>${DELIVERY.localName} ${DELIVERY.localDays.join('–')} days · all India ${DELIVERY.courierDays.join('–')} days</small></span></label>
          ${STORES.map(s=>`<label><input type="radio" name="mode" value="${s.k}" ${form.mode===s.k?'checked':''}><span>${s.icon} Pick up at ${s.short}<small>${pickupInfo(s.k, items).msg}</small></span></label>`).join('')}
        </div></div>
      <div class="field" id="fPin" ${form.mode==='home'?'':'hidden'}><label for="pin">Pincode</label><input id="pin" inputmode="numeric" maxlength="6" placeholder="6-digit pincode" value="${esc(form.pin)}"><span class="err" id="pinErr">Enter a valid 6-digit pincode</span><small id="pinMsg" style="font-size:12.5px;font-weight:600"></small></div>
      <div class="field" id="fAddr" ${form.mode==='home'?'':'hidden'}><label for="addr">Delivery address</label><textarea id="addr" rows="3" placeholder="House no, street, area, pincode">${esc(form.addr)}</textarea><span class="err">Please enter your address</span></div>
      <div class="field"><label for="note">Note (optional)</label><input id="note" placeholder="e.g. call before coming" value="${esc(form.note)}"></div>
      <button class="btn wa" type="submit"><svg width="20" height="20" viewBox="0 0 24 24" fill="#fff"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-3.9-4.7-4.1-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .5l-.3.5-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l2 1c.3.1.5.2.5.3.1.2.1.7-.1 1.2z"/></svg>Place order on WhatsApp</button>
      <p class="note">Your order opens in WhatsApp with all details filled in. The store confirms size &amp; availability — no online payment needed.</p>
      <p class="note">🔒 Your details are saved only on this device to fill the form next time. <button type="button" class="rm" id="forget">Forget my details</button></p>
    </form>
  </div>`;
  updateTotals();
}
function updateTotals(){
  if(!$('#checkout')) return;
  const t = Cart.totals(); let fee = 0;
  if(form.mode==='home'){
    const q = deliveryQuote(form.pin, t.sub);
    $('#shipLbl').textContent = q.ok ? q.label : 'Delivery';
    $('#shipVal').textContent = q.ok ? (q.fee ? inr(q.fee) : 'FREE') : '—';
    $('#pinMsg').textContent = q.ok ? `✓ Arrives ${q.eta}` : ''; $('#pinMsg').style.color = 'var(--green)';
    $('#etaNote').innerHTML = q.ok ? `🗓️ Expected delivery: <b>${q.eta}</b> · ${DELIVERY.payment}` : (q.local===undefined ? `🛵 Free ${DELIVERY.localName} delivery on orders above ${inr(DELIVERY.freeAbove)} · courier to all India ${inr(DELIVERY.courierFee)}` : '');
    if(q.ok) fee = q.fee;
    if(q.ok && q.local && fee && t.sub < DELIVERY.freeAbove) $('#etaNote').innerHTML += `<br>Add ${inr(DELIVERY.freeAbove - t.sub)} more for free delivery.`;
  } else {
    const s = STORES.find(x=>x.k===form.mode), pi = pickupInfo(form.mode, Cart.items());
    $('#shipLbl').textContent = 'Store pickup'; $('#shipVal').textContent = 'FREE';
    $('#etaNote').innerHTML = `🏬 ${s.name} · ${pi.ready===true?'ready today':pi.ready===false?'ready '+fmtDate(addDays(1)):"we'll confirm on WhatsApp when it's ready"} · pay at the store · ${statusBadge(s)}`;
  }
  $('#totalVal').textContent = inr(t.sub + fee);
  const left = DELIVERY.freeAbove - t.sub, pct = Math.min(100, Math.round(t.sub/DELIVERY.freeAbove*100));
  $('#fbFill').style.width = pct + '%';
  $('#freeBar').classList.toggle('done', left<=0);
  $('#fbText').innerHTML = left>0 ? `Add <b>${inr(left)}</b> more for <b>FREE delivery</b> in ${DELIVERY.localName} 🚚` : `🎉 You've unlocked <b>FREE delivery</b> in ${DELIVERY.localName}`;
  return fee;
}
function saveForm(){
  Object.assign(form, {name:$('#name').value.trim(), phone:$('#phone').value.trim(), mode:($('input[name=mode]:checked')||{}).value||'home', pin:$('#pin').value.trim(), addr:$('#addr').value.trim(), note:$('#note').value.trim()});
  store.set('tz_checkout', {name:form.name, phone:form.phone, addr:form.addr, note:form.note});
  Ship.set({mode:form.mode, pin:form.pin});
  updateTotals();
}

document.addEventListener('click', e=>{
  const q = e.target.closest('[data-q]'); if(q){ const i=Cart.items()[+q.dataset.q]; Cart.setQty(+q.dataset.q, i.qty + +q.dataset.d); if($('#checkout')) saveForm(); render(); return; }
  const r = e.target.closest('[data-rm]'); if(r){ if($('#checkout')) saveForm(); Cart.remove(+r.dataset.rm); render(); toast('Removed from cart'); return; }
  if(e.target.closest('#forget')){ try{ localStorage.removeItem('tz_checkout'); localStorage.removeItem('tz_ship'); }catch(_){} Object.assign(form,{name:'',phone:'',addr:'',note:'',pin:''}); render(); toast('Your saved details were removed'); return; }
  if(e.target.closest('#clear')){ if(confirmClear()) { Cart.clear(); render(); } }
});
function confirmClear(){ const b=$('#clear'); if(b.dataset.sure){ return true; } b.dataset.sure=1; b.textContent='Tap again to clear'; setTimeout(()=>{ if(b){ delete b.dataset.sure; b.textContent='Clear cart'; } },2500); return false; }

document.addEventListener('change', e=>{
  if(e.target.name==='mode'){ $('#fAddr').hidden = $('#fPin').hidden = e.target.value!=='home'; saveForm(); }
});
document.addEventListener('input', e=>{ if(e.target.id==='phone') e.target.value = e.target.value.replace(/\D/g,'').slice(0,10); if(e.target.id==='pin') e.target.value = e.target.value.replace(/\D/g,'').slice(0,6); if(e.target.closest('#checkout')) { e.target.closest('.field')?.classList.remove('bad'); saveForm(); } });

document.addEventListener('submit', e=>{
  if(e.target.id!=='checkout') return; e.preventDefault(); saveForm();
  let ok = true;
  const bad = (id, cond) => { $(id).classList.toggle('bad', cond); if(cond) ok=false; };
  bad('#fName', !form.name); bad('#fPhone', !/^[6-9]\d{9}$/.test(form.phone)); bad('#fPin', form.mode==='home' && !deliveryQuote(form.pin,0).ok); bad('#fAddr', form.mode==='home' && !form.addr);
  if(!ok){ toast('Please fill in the highlighted fields'); return; }
  const items = Cart.items(), t = Cart.totals(), fee = updateTotals();
  const q = deliveryQuote(form.pin, t.sub);
  const how = form.mode==='home' ? `🚚 ${q.label}\nAddress: ${form.addr}, ${form.pin}\nExpected: ${q.eta}` : `🏬 Pick up at ${STORES.find(s=>s.k===form.mode).name}`;
  const lines = items.map((i,n)=>{ const p=byId(i.id); return `${n+1}. ${p.name}\n   ${p.colors[i.ci].name} · Size ${i.size} · Qty ${i.qty} = ${inr(p.price*i.qty)}`; }).join('\n');
  const msg = `🛍️ *New order – ${SITE.name} website*\n\nName: ${form.name}\nMobile: ${form.phone}\n${how}${form.note?`\nNote: ${form.note}`:''}\n\n${lines}\n\nSubtotal: ${inr(t.sub)}${form.mode==='home'?`\nDelivery: ${fee?inr(fee):'FREE'}`:''}\n*Total: ${inr(t.sub+fee)}* (you save ${inr(t.save)})\nPayment: ${form.mode==='home'?DELIVERY.payment:'Pay at the store'}\n\nPlease confirm. Thank you!`;
  window.open(waLink(msg), '_blank', 'noopener');
  window.scrollTo({top:0,behavior:'smooth'});
  $('#content').innerHTML = `<div class="done"><div class="big">✅</div><h2>Almost done — send the message in WhatsApp</h2>
    <p style="color:var(--soft);max-width:460px">WhatsApp opened with your order. Press <b>send</b> and the store will confirm. Didn't open? <a style="text-decoration:underline" href="${waLink(msg)}" target="_blank" rel="noopener">Tap here</a>.</p>
    <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center"><button class="btn dark" id="sent">I've sent it — clear my cart</button><button class="btn line" id="back">Back to cart</button></div></div>`;
  $('#sent').onclick = ()=>{ Cart.clear(); $('#content').innerHTML = `<div class="done"><div class="big">🎉</div><h2>Thank you, ${esc(form.name.split(' ')[0])}!</h2><p style="color:var(--soft)">We'll confirm your order on WhatsApp shortly.</p><a class="btn dark" href="shop.html">Keep shopping</a></div>`; $('#sub').textContent=''; confetti(); };
  $('#back').onclick = render;
});
render();
