/* =========================================================
   TREND ZONE COLLECTION – store data
   Edit this file to change products, prices, colours & stores.
   Real photos: add  img:'assets/img/your-photo.jpg'  to any colour.
   ========================================================= */

const SITE = {
  name: 'Trend Zone Collection',
  short: 'TREND Z',
  whatsapp: '919368771152',          // WhatsApp number with country code
  phone: '+91 93687 71152',
  instagram: 'https://www.instagram.com/trendzonecollection2025/',
  demo: true                          // shows the "demo" strip at the top
};

const STORES = [
  { k:'kh', name:'Kharkhauda store', short:'Kharkhauda', sub:'खरखौदा, मेरठ · Main store',
    addr:'Kharkhauda, Meerut, Uttar Pradesh', hours:'Open daily · 10:00 AM – 9:00 PM',
    map:'https://www.google.com/maps/search/?api=1&query=Trend+Zone+Collection+Kharkhauda+Meerut', icon:'🏬' },
  { k:'sn', name:'Shastri Nagar store', short:'Shastri Nagar', sub:'L Block, Meerut · New branch',
    addr:'L Block, Shastri Nagar, Meerut, Uttar Pradesh', hours:'Open daily · 10:00 AM – 9:30 PM',
    map:'https://www.google.com/maps/search/?api=1&query=Trend+Zone+Collection+L+Block+Shastri+Nagar+Meerut', icon:'🛍️' }
];

const CATEGORIES = [
  { k:'men',     name:'Men',              blurb:'Sneakers, runners & casuals' },
  { k:'women',   name:'Women',            blurb:'Comfy walkers & platforms' },
  { k:'kids',    name:'Kids',             blurb:'Light, bright & school-ready' },
  { k:'sandals', name:'Sandals & Slides', blurb:'Flip-flops & sport sandals' }
];

const MEN = [6,7,8,9,10], WOMEN = [3,4,5,6,7], KIDS = ['10C','11C','12C','13C','1','2'];

const PRODUCTS = [
  { id:'black-runner', name:'Black Runner Sneakers', cat:'men', sub:'Running', type:'sneaker',
    price:1499, mrp:2499, tag:'Bestseller', rating:4.7, sizes:MEN,
    desc:'A cushioned everyday runner with a thick wave midsole — light enough for the gym, sharp enough for college.',
    details:['Lightweight knit-mesh upper that breathes','Thick cushioned midsole with wave design','Rubber outsole with grip pattern','Padded collar and tongue · regular fit','Ideal for running, gym, daily wear'],
    colors:[
      {name:'Black / White', o:{style:'line', body:'#151515', accent:'#f4f4f4', lace:'#f2f2f2', sole:'#fbfbfb', outsole:'#1d1d1d', mid:44, wave:true, tongue:'#222', collar:'#2c2c2c', eyelet:'#666'}},
      {name:'Triple Black',  o:{style:'line', body:'#1a1a1a', accent:'#3a3a3a', lace:'#2a2a2a', sole:'#232323', outsole:'#111', mid:44, wave:true, tongue:'#222', collar:'#2c2c2c', eyelet:'#555'}},
      {name:'White / Grey',  o:{style:'line', body:'#f7f7f7', accent:'#9aa0a6', lace:'#ffffff', sole:'#ffffff', outsole:'#c9ccd0', mid:44, wave:true, tongue:'#eeeeee', collar:'#d5d8dc', eyelet:'#aaa'}},
      {name:'Navy / Red',    o:{style:'line', body:'#1d2a4a', accent:'#e0262b', lace:'#ffffff', sole:'#fbfbfb', outsole:'#1d2a4a', mid:44, wave:true, tongue:'#243458', collar:'#e0262b', eyelet:'#888'}}
    ]},
  { id:'calcetto-cream-swirl', name:'Calcetto Cream Swirl Sneakers', cat:'men', sub:'Casual', type:'sneaker',
    price:1399, mrp:2199, tag:'New', rating:4.6, sizes:MEN,
    desc:'Clean cream sneakers with a soft swirl panel — an easy match for jeans, chinos and ethnic wear.',
    details:['Soft synthetic-leather upper','Cushioned insole for all-day wear','Low-profile sole with grip','Easy to wipe clean'],
    colors:[
      {name:'Cream / Sky Blue', o:{style:'swirl', body:'#efe4cf', accent:'#a9cbe6', lace:'#fbf6ec', sole:'#fbf8f2', outsole:'#d9cdb8', mid:24, toe:'#e8dcc4', collar:'#d8c8aa'}},
      {name:'White / Grey',     o:{style:'swirl', body:'#f8f8f8', accent:'#a3a8ae', lace:'#ffffff', sole:'#ffffff', outsole:'#d4d6d9', mid:24, toe:'#efefef', collar:'#d0d3d6'}}
    ]},
  { id:'calcetto-white-olive', name:'Calcetto White–Olive Sneakers', cat:'men', sub:'Casual', type:'sneaker',
    price:1299, mrp:1999, tag:'New', rating:4.5, sizes:MEN,
    desc:'Classic court-style sneakers with olive panels and a gum sole — the retro look everyone is wearing.',
    details:['Smooth upper with contrast panels','Gum rubber sole','Cushioned footbed','Regular fit'],
    colors:[
      {name:'White / Olive', o:{style:'panel', body:'#f7f5ef', accent:'#6b7550', lace:'#ffffff', sole:'#d2a46c', outsole:'#b8854b', mid:18, toe:'#efece3', collar:'#6b7550'}},
      {name:'White / Navy',  o:{style:'panel', body:'#f7f5ef', accent:'#25345a', lace:'#ffffff', sole:'#d2a46c', outsole:'#b8854b', mid:18, toe:'#efece3', collar:'#25345a'}},
      {name:'White / Tan',   o:{style:'panel', body:'#f7f5ef', accent:'#a8713f', lace:'#ffffff', sole:'#f2efe8', outsole:'#cfc8ba', mid:18, toe:'#efece3', collar:'#a8713f'}}
    ]},
  { id:'retro-low', name:'Retro Low Sneakers', cat:'men', sub:'Retro', type:'sneaker',
    price:1299, mrp:2199, tag:'Sale', rating:4.6, sizes:MEN,
    desc:'Slim, low-profile retro sneakers with a bold side band. Light, flexible and made to stand out.',
    details:['Slim low-profile shape','Flexible thin sole','Bold contrast side band','Soft lining'],
    colors:[
      {name:'Black / Red',    o:{style:'cross', body:'#1b1b1b', accent:'#d7262f', lace:'#1b1b1b', sole:'#1f1f1f', outsole:'#111', mid:14, toe:'#2a2a2a', collar:'#d7262f', eyelet:'#888'}},
      {name:'Black / Yellow', o:{style:'cross', body:'#1b1b1b', accent:'#f2c418', lace:'#1b1b1b', sole:'#1f1f1f', outsole:'#111', mid:14, toe:'#2a2a2a', collar:'#f2c418', eyelet:'#888'}},
      {name:'White / Red',    o:{style:'cross', body:'#f6f3ee', accent:'#d7262f', lace:'#d7262f', sole:'#f6f3ee', outsole:'#d7262f', mid:14, toe:'#ece7df', collar:'#d7262f'}}
    ]},
  { id:'white-platform', name:'White Platform Sneakers', cat:'women', sub:'Sneakers', type:'sneaker',
    price:1199, mrp:1999, tag:'Sale', rating:4.7, sizes:WOMEN,
    desc:'Chunky platform sneakers with a textured sole — extra height, extra comfort, everyday style.',
    details:['Raised platform sole','Soft padded collar','Breathable lining','Textured jute-look midsole'],
    colors:[
      {name:'White / Silver', o:{style:'side', body:'#fbfbfb', accent:'#b9bcc2', lace:'#ffffff', sole:'#c79a66', outsole:'#9c7448', mid:40, toe:'#f1f1f1', collar:'#c9ccd1'}},
      {name:'White / Blush',  o:{style:'side', body:'#fbfbfb', accent:'#f2b8c6', lace:'#ffffff', sole:'#c79a66', outsole:'#9c7448', mid:40, toe:'#f1f1f1', collar:'#f2b8c6'}},
      {name:'Beige',          o:{style:'side', body:'#efe3d0', accent:'#d6c2a3', lace:'#fbf6ec', sole:'#c79a66', outsole:'#9c7448', mid:40, toe:'#e7dac5', collar:'#d6c2a3'}}
    ]},
  { id:'pastel-walker', name:'Pastel Comfort Walkers', cat:'women', sub:'Walking', type:'sneaker',
    price:1099, mrp:1799, tag:'New', rating:4.5, sizes:WOMEN,
    desc:'Feather-light walking shoes in soft pastels with a cushioned sole for long days on your feet.',
    details:['Ultra-light mesh upper','Soft cushioned sole','Slip-resistant outsole','Easy lace-up fit'],
    colors:[
      {name:'Lavender', o:{style:'line', body:'#cfc8f2', accent:'#ffffff', lace:'#ffffff', sole:'#ffffff', outsole:'#b7aee6', mid:30, wave:true, collar:'#b7aee6'}},
      {name:'Blush',    o:{style:'line', body:'#f7c6d6', accent:'#ffffff', lace:'#ffffff', sole:'#ffffff', outsole:'#ec9fb8', mid:30, wave:true, collar:'#ec9fb8'}},
      {name:'Mint',     o:{style:'line', body:'#bfe8d9', accent:'#ffffff', lace:'#ffffff', sole:'#ffffff', outsole:'#8fd3bb', mid:30, wave:true, collar:'#8fd3bb'}}
    ]},
  { id:'kids-zoom', name:'Kids Zoom Sneakers', cat:'kids', sub:'Sneakers', type:'sneaker',
    price:699, mrp:1199, tag:'Bestseller', rating:4.8, sizes:KIDS,
    desc:'Bright, bouncy sneakers for little runners — light on the feet and easy to wear.',
    details:['Lightweight and flexible','Soft cushioned sole','Easy on/off','Non-marking outsole'],
    colors:[
      {name:'Blue / Yellow', o:{style:'line', body:'#3aa0ff', accent:'#ffd23f', lace:'#ffffff', sole:'#ffffff', outsole:'#1f7ad6', mid:30, collar:'#ffd23f'}},
      {name:'Pink / Mint',   o:{style:'line', body:'#ff7eb6', accent:'#7ef0d0', lace:'#ffffff', sole:'#ffffff', outsole:'#e85d9c', mid:30, collar:'#7ef0d0'}}
    ]},
  { id:'kids-school', name:'Kids School Shoes', cat:'kids', sub:'School', type:'sneaker',
    price:549, mrp:899, tag:'Sale', rating:4.6, sizes:KIDS,
    desc:'Tough, easy-clean school shoes that last the whole term.',
    details:['Durable upper, wipe-clean','Strong stitched sole','Comfort insole','Easy fastening'],
    colors:[
      {name:'Black', o:{style:'panel', body:'#1d1d1d', accent:'#2c2c2c', lace:'#3a3a3a', sole:'#1a1a1a', outsole:'#0e0e0e', mid:18, collar:'#333'}},
      {name:'White', o:{style:'panel', body:'#fafafa', accent:'#e9e9e9', lace:'#ffffff', sole:'#ffffff', outsole:'#d8d8d8', mid:18, collar:'#ddd'}}
    ]},
  { id:'comfort-flipflop', name:'Comfort Flip-Flops', cat:'sandals', sub:'Flip-flops', type:'flipflop',
    price:449, mrp:799, tag:'Bestseller', rating:4.6, sizes:MEN,
    desc:'Soft cushioned flip-flops with a padded strap — made for all-day comfort at home and outside.',
    details:['Soft cushioned footbed','Padded strap','Water-friendly','Anti-slip sole'],
    colors:[
      {name:'Beige', type:'flipflop', o:{strap:'#b8925e', badge:'#8a6a3e', bed:'#c9a674', sole:'#efe6d2'}},
      {name:'Black', type:'flipflop', o:{strap:'#1f1f1f', badge:'#555', bed:'#2a2a2a', sole:'#3a3a3a'}},
      {name:'Brown', type:'flipflop', o:{strap:'#6b4428', badge:'#3e2716', bed:'#7d5434', sole:'#d8c6ad'}}
    ]},
  { id:'sport-sandals', name:'Sport Sandals', cat:'sandals', sub:'Sandals', type:'sandal',
    price:599, mrp:999, tag:'', rating:4.5, sizes:MEN,
    desc:'Grippy sport sandals with adjustable straps — ready for travel, monsoon and everyday wear.',
    details:['Adjustable hook-and-loop straps','Thick grippy sole','Quick-dry straps','Cushioned footbed'],
    colors:[
      {name:'Black', o:{strap:'#1e1e1e', accent:'#3a3a3a', bed:'#2b2b2b', sole:'#151515'}},
      {name:'Olive', o:{strap:'#4b5a35', accent:'#2f3a20', bed:'#3a4529', sole:'#1f2416'}},
      {name:'Navy',  o:{strap:'#22305a', accent:'#151f3d', bed:'#1d294b', sole:'#111830'}}
    ]}
];

/* Highlights shown on each product page, by type */
const HIGHLIGHTS = {
  sneaker:[['☁️','Cushioned comfort','Soft midsole absorbs every step.'],['🌬️','Breathable','Keeps feet cool through Meerut summers.'],['🪶','Lightweight','Easy on your feet all day.'],['🧲','Strong grip','Rubber outsole for road, gym & tiles.']],
  flipflop:[['☁️','Soft footbed','Cushioned for all-day comfort.'],['💧','Water-friendly','Rain? Bath? No problem.'],['🪶','Featherlight','You will forget you are wearing them.'],['🧲','Anti-slip','Grip on wet floors.']],
  sandal:[['🔧','Adjustable fit','Hook-and-loop straps.'],['💧','Monsoon ready','Quick-dry straps.'],['🥾','Thick sole','Comfort on rough roads.'],['🧲','Grip','Deep-lug outsole.']]
};

/* Demo stock: a stable pseudo-random number per product/colour/size/store.
   Replace with real stock later (e.g. a STOCK table). */
function stockOf(pid, ci, size, store){
  let h = 7; const s = pid + '|' + ci + '|' + size + '|' + store;
  for (const c of s) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  const v = h % 7; return v < 2 ? 0 : v - 1;          // 0–5 pairs
}

/* Sample reviews for the demo – replace with real customer reviews */
const SAMPLE_REVIEWS = [
  {r:5, t:'Very comfortable', b:'Feels light and soft. Good for long hours.', store:'kh'},
  {r:5, t:'Looks premium', b:'Looks great with jeans. Fit is true to size.', store:'sn'},
  {r:4, t:'Good value', b:'Nice quality for the price. Would like more colours.', store:'kh'}
];
