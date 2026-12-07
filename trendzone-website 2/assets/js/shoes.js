/* Studio-style product renders (original, logo-free illustrations) */
let __uid = 0;
function sneakerSVG(o){
  const id = 's' + (++__uid);
  const m = o.mid || 28;               // midsole height
  const base = 198;                     // ground line
  const st = base - m;                  // top of midsole
  const toeTop = st + m*0.35;
  const upper = `M42,${st+8} C34,150 38,108 52,94 C72,99 104,112 136,103 L160,72 C168,64 184,64 191,73 C218,108 282,127 332,139 C362,146 380,160 376,${toeTop} L372,${st+8} Z`;
  const accent = {
    line: `<path d="M60,${st-6} C120,${st-50} 200,${st-40} 300,${st-4}" stroke="${o.accent}" stroke-width="7" fill="none" stroke-linecap="round"/>
           <path d="M84,${st-4} C140,${st-34} 210,${st-26} 280,${st}" stroke="${o.accent}" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/>`,
    swirl: `<g fill="none" stroke="${o.accent}" stroke-width="6" opacity=".95"><ellipse cx="190" cy="${st-30}" rx="58" ry="30"/><ellipse cx="190" cy="${st-30}" rx="36" ry="17"/><ellipse cx="190" cy="${st-30}" rx="15" ry="7" fill="${o.accent}"/></g>`,
    panel: `<path d="M40,${st+8} C36,150 40,108 52,94 C70,99 96,108 118,106 C118,130 130,${st-20} 160,${st+8} Z" fill="${o.accent}"/>
            <path d="M210,${st+8} C228,${st-40} 262,${st-42} 300,${st-26} C292,${st-10} 286,${st} 290,${st+8} Z" fill="${o.accent}"/>`,
    cross: `<path d="M88,${st+2} C120,${st-30} 160,${st-58} 214,${st-70}" stroke="${o.accent}" stroke-width="16" fill="none" stroke-linecap="round"/>
            <path d="M40,${st+8} C36,150 38,112 50,96 L64,98 C60,130 60,${st-10} 66,${st+8} Z" fill="${o.accent}"/>`,
    side: `<path d="M110,${st+6} C130,${st-60} 220,${st-70} 270,${st+6} Z" fill="${o.accent}" opacity=".9"/><path d="M128,${st+4} C146,${st-44} 210,${st-52} 252,${st+4}" stroke="#fff" stroke-width="2.5" stroke-dasharray="5 5" fill="none" opacity=".7"/>`
  }[o.style] || '';
  const laces = [0,1,2,3,4].map(i=>{const x=166+i*12, y=80+i*9; return `<line x1="${x-7}" y1="${y+7}" x2="${x+9}" y2="${y-5}" stroke="${o.lace}" stroke-width="4" stroke-linecap="round"/><circle cx="${x-8}" cy="${y+8}" r="2.4" fill="${o.eyelet||'#9a9a9a'}"/>`}).join('');
  return `<svg viewBox="0 0 420 250" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="${id}c"><path d="${upper}"/></clipPath>
    <linearGradient id="${id}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".28"/><stop offset=".55" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".22"/></linearGradient>
    <linearGradient id="${id}m" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset="1" stop-color="#000" stop-opacity=".12"/></linearGradient>
    <filter id="${id}b" x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation="7"/></filter>
  </defs>
  <ellipse cx="208" cy="${base+14}" rx="178" ry="10" fill="#000" opacity=".28" filter="url(#${id}b)"/>
  <path d="${upper}" fill="${o.body}"/>
  <g clip-path="url(#${id}c)">
    ${accent}
    <path d="M300,136 C344,144 380,160 376,${toeTop} L300,${toeTop} Z" fill="${o.toe||o.body}" opacity="${o.toe?1:0}"/>
    <path d="M150,70 C160,58 186,58 194,72 L176,100 Z" fill="${o.tongue||o.body}"/>
    <rect x="0" y="0" width="420" height="250" fill="url(#${id}g)"/>
    <path d="M52,94 C72,99 104,112 136,103" stroke="${o.collar||'#00000033'}" stroke-width="7" fill="none"/>
  </g>
  ${laces}
  <path d="M34,${st} C130,${st+3} 260,${st+2} 362,${st-m*0.15} C380,${st-m*0.1} 388,${base-6} 374,${base} L46,${base} C30,${base} 26,${st+8} 34,${st} Z" fill="${o.sole}"/>
  <path d="M34,${st} C130,${st+3} 260,${st+2} 362,${st-m*0.15} C380,${st-m*0.1} 388,${base-6} 374,${base} L46,${base} C30,${base} 26,${st+8} 34,${st} Z" fill="url(#${id}m)"/>
  ${o.wave?`<path d="M50,${st+m*0.55} C100,${st+m*0.3} 150,${st+m*0.8} 200,${st+m*0.5} S300,${st+m*0.3} 360,${st+m*0.45}" stroke="#0000001a" stroke-width="3" fill="none"/>`:''}
  <rect x="40" y="${base-4}" width="336" height="11" rx="5.5" fill="${o.outsole||'#2a2a2a'}"/>
</svg>`;
}

function flipflopSVG(o){
  const id='f'+(++__uid);
  return `<svg viewBox="0 0 420 250" xmlns="http://www.w3.org/2000/svg">
  <defs><filter id="${id}b" x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation="7"/></filter>
  <linearGradient id="${id}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset="1" stop-color="#000" stop-opacity=".18"/></linearGradient></defs>
  <ellipse cx="210" cy="212" rx="180" ry="9" fill="#000" opacity=".25" filter="url(#${id}b)"/>
  <path d="M118,168 C140,96 226,78 300,166" stroke="${o.strap}" stroke-width="30" fill="none" stroke-linecap="round"/>
  <path d="M118,168 C140,96 226,78 300,166" stroke="url(#${id}g)" stroke-width="30" fill="none" stroke-linecap="round"/>
  <path d="M128,150 C150,104 222,92 288,150" stroke="#ffffff66" stroke-width="2" stroke-dasharray="4 5" fill="none"/>
  <circle cx="206" cy="110" r="11" fill="${o.badge}" stroke="#fff" stroke-width="2.5"/>
  <path d="M36,170 C36,160 56,156 100,160 L350,164 C384,166 390,178 384,186 L48,186 C38,186 34,180 36,170 Z" fill="${o.bed}"/>
  <path d="M34,184 L386,184 C388,198 380,206 366,206 L52,206 C38,206 32,198 34,184 Z" fill="${o.sole}"/>
  <path d="M34,184 L386,184 C388,198 380,206 366,206 L52,206 C38,206 32,198 34,184 Z" fill="url(#${id}g)"/>
  <path d="M60,196 L360,196" stroke="#00000014" stroke-width="3"/>
</svg>`;
}

function sandalSVG(o){
  const id='d'+(++__uid);
  return `<svg viewBox="0 0 420 250" xmlns="http://www.w3.org/2000/svg">
  <defs><filter id="${id}b" x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation="7"/></filter>
  <linearGradient id="${id}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".25"/><stop offset="1" stop-color="#000" stop-opacity=".25"/></linearGradient></defs>
  <ellipse cx="210" cy="214" rx="180" ry="9" fill="#000" opacity=".28" filter="url(#${id}b)"/>
  <path d="M56,168 C52,120 70,96 92,92 L104,166" stroke="${o.strap}" stroke-width="20" fill="none" stroke-linejoin="round"/>
  <path d="M108,166 C120,100 200,82 214,164" stroke="${o.strap}" stroke-width="26" fill="none"/>
  <path d="M236,166 C250,112 318,108 340,168" stroke="${o.strap}" stroke-width="26" fill="none"/>
  <g stroke="url(#${id}g)" fill="none"><path d="M108,166 C120,100 200,82 214,164" stroke-width="26"/><path d="M236,166 C250,112 318,108 340,168" stroke-width="26"/></g>
  <rect x="146" y="100" width="34" height="18" rx="5" fill="${o.accent}" transform="rotate(-12 163 109)"/>
  <rect x="270" y="120" width="30" height="16" rx="5" fill="${o.accent}" transform="rotate(8 285 128)"/>
  <path d="M132,128 C150,108 186,102 200,120" stroke="#ffffff55" stroke-width="2" stroke-dasharray="4 4" fill="none"/>
  <path d="M34,168 C34,160 50,158 90,160 L352,164 C384,166 392,176 388,184 L46,184 C36,184 32,178 34,168 Z" fill="${o.bed}"/>
  <path d="M32,182 L390,182 C392,198 384,208 368,208 L50,208 C36,208 30,198 32,182 Z" fill="${o.sole}"/>
  <g stroke="#ffffff22" stroke-width="3">${[0,1,2,3,4,5,6,7,8,9,10].map(i=>`<line x1="${60+i*30}" y1="200" x2="${70+i*30}" y2="208"/>`).join('')}</g>
</svg>`;
}


/* draw any product colour: type = sneaker | flipflop | sandal.
   If a colour has an "img" path (real photo), that photo is used instead. */
function drawShoe(type, o){
  if(o && o.img) return `<img src="${o.img}" alt="" loading="lazy" style="width:100%;height:100%;object-fit:contain">`;
  if(type==='flipflop') return flipflopSVG(o);
  if(type==='sandal') return sandalSVG(o);
  return sneakerSVG(o);
}
