/* wishlist.html */
renderChrome('');
function render(){
  const l = Wish.list();
  $('#sub').textContent = l.length ? `${l.length} saved item${l.length>1?'s':''} · saved on this device` : '';
  $('#share').hidden = !l.length;
  $('#grid').innerHTML = l.length ? l.map(id=>productCard(byId(id))).join('')
    : `<div class="empty"><div class="big">♡</div><h3 style="color:var(--ink);margin:8px 0">Nothing saved yet</h3><p>Tap the heart on any product to save it here.</p><a class="btn dark" style="margin-top:16px" href="shop.html">Browse shoes</a></div>`;
}
document.addEventListener('click', e=>{ if(e.target.closest('[data-wish]')) setTimeout(render); });
$('#share').onclick = ()=>{
  const base = location.href.replace(/wishlist\.html.*$/,'');
  const msg = 'Hi Trend Zone! I like these:\n\n' + Wish.list().map(id=>{ const p=byId(id); return `• ${p.name} – ${inr(p.price)}\n  ${base}${productUrl(p)}`; }).join('\n') + '\n\nAre they available?';
  window.open(waLink(msg),'_blank','noopener');
};
render();
