/* about.html */
renderChrome('about');
$('#aTitle').textContent = ABOUT.title;
$('#aLead').textContent = ABOUT.story[0];
$('#aShoe').innerHTML = shoe(byId('black-runner'), 3);
$('#aMiles').innerHTML = ABOUT.milestones.map(([b,s])=>`<div><b>${esc(b)}</b><span>${esc(s)}</span></div>`).join('');
$('#aStory').innerHTML = ABOUT.story.map(t=>`<p>${esc(t)}</p>`).join('');
$('#aTl').innerHTML = ABOUT.timeline.map(([b,t])=>`<li><b>${esc(b)}</b><p>${esc(t)}</p></li>`).join('');
$('#aValues').innerHTML = ABOUT.values.map(([i,b,t])=>`<div class="value"><div class="n">${i}</div><b>${esc(b)}</b><span>${esc(t)}</span></div>`).join('');
$('#aTeam').innerHTML = ABOUT.team.map(m=>{ const s = STORES.find(x=>x.k===m.store);
  return `<div class="member"><div class="mPhoto"><img src="${m.photo}" alt="${esc(m.name)}" data-fallback><span>${s?s.icon:'👟'}</span></div>
  <div><b>${esc(m.name)}</b><small>${esc(m.role)}</small><p>${esc(m.text)}</p>${s?statusBadge(s):''}</div></div>`; }).join('');
$('#aStores').innerHTML = STORES.map(s=>`<div class="storeCard">
  <span class="eyebrow">${s.k==='sn'?'New · 2nd branch':'Main store'}</span><h3>${s.name.replace(' store','')}</h3>${statusBadge(s)}
  <ul><li>📍 ${s.addr}</li><li>🕙 ${s.hours}</li><li>📞 ${SITE.phone}</li></ul>
  <div class="acts"><a class="btn dark sm" href="shop.html?store=${s.k}">Shop this store</a><a class="btn line sm" href="${s.map}" target="_blank" rel="noopener">Directions</a><a class="btn line sm" href="tel:${SITE.phone.replace(/\s/g,'')}">Call</a></div></div>`).join('');
$('#aIg').href = SITE.instagram;
