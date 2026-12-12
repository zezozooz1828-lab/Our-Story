Object.assign(DEF,{
  eventName:'عيد حبنا', eventDate:'2027-01-01',
  wheel:'عزومة على حسابي\nخروجة\nأيس كريم\nمكالمة طويلة\nوردة\nطلب مفتوح',
  scratch:'إنتي أجمل هدية في حياتي ❤️',
  jar:'وحشتيني\nضحكتك بتصلح يومي\nأنا فخور بيكي\nإنتي أماني',
  map:'كافيه | أول خروجة لينا\nالكورنيش | أطول كلام بينا',
  coupons:'حضن\nفطار سوا\nمصالحة فورية\nيوم على مزاجك'
});
window.extras = D => {
  const ls = s => String(s).split('\n').filter(x=>x.trim());
  const rnd = a => a[Math.random()*a.length|0];
  document.head.insertAdjacentHTML('beforeend',`<style>
  .wheel{width:240px;height:240px;border-radius:50%;margin:8px auto 16px;border:6px solid var(--gold);background:repeating-conic-gradient(var(--rose) 0 30deg,var(--wine) 0 60deg)}
  .scr{position:relative;width:300px;max-width:100%;height:180px;margin:auto;display:grid;place-items:center;background:#fff;padding:12px;white-space:pre-line}
  .scr canvas{position:absolute;inset:0;width:100%;height:100%;touch-action:none}
  </style>`);
  const left = Math.ceil((new Date(D.eventDate+'T00:00') - Date.now())/864e5);
  const sec = (t,h) => `<section class="sec"><h2>${t}</h2>${h}</section>`;
  $('#main').lastElementChild.insertAdjacentHTML('beforebegin',
    (left>=0 ? sec(esc(D.eventName), `<h1>${left}</h1><p>يوم فاضلين</p>`) : '') +
    sec('عجلة الحظ','<p>▼</p><div class="wheel"></div><button id="spin">لفي العجلة</button>') +
    sec('امسحي وشوفي',`<div class="scr">${esc(D.scratch)}<canvas width="300" height="180" id="cv"></canvas></div>`) +
    sec('برطمان الرسايل','<button id="jar" style="font-size:70px">🫙</button>') +
    sec('أماكننا', ls(D.map).map(l=>{const [p,m='']=l.split('|'); return `<p>📍 <a target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(p.trim())}">${esc(p)}</a><br>${esc(m)}</p>`}).join('')) +
    sec('مقياس الحب','<h1 id="meter">0%</h1><button id="pump">دوسي كتير ❤️</button>') +
    sec('كوبونات حب', `<div class="stack">${ls(D.coupons).map(c=>`<button class="cp">🎟️ ${esc(c)}</button>`).join('')}</div>`) +
    sec('سؤال مهم','<h3>بتحبيني؟</h3><button id="yes">آه طبعاً</button> <button id="no" style="position:relative">لأ</button>'));
  let turn = 0;
  $('#spin').onclick = e => {
    const b = e.target, prize = rnd(ls(D.wheel)); b.disabled = true;
    turn += 1440 + Math.random()*360;
    gsap.to('.wheel',{rotate:turn,duration:3.5,ease:'power3.out',onComplete:()=>{ b.disabled=false; boom(); show(`<h3>كسبتي 🎁</h3>${esc(prize)}`); }});
  };
  const cv = $('#cv'), c = cv.getContext('2d');
  c.fillStyle = D.gold; c.fillRect(0,0,300,180);
  c.fillStyle = '#fff'; c.font = '22px Tajawal'; c.textAlign = 'center'; c.fillText('امسحي هنا ✨',150,95);
  c.globalCompositeOperation = 'destination-out';
  const rub = e => { const r = cv.getBoundingClientRect(); c.beginPath(); c.arc((e.clientX-r.left)*300/r.width,(e.clientY-r.top)*180/r.height,22,0,7); c.fill(); };
  cv.onpointerdown = rub; cv.onpointermove = e => { if(e.buttons) rub(e); };
  $('#jar').onclick = () => show(`<h3>💌</h3>${esc(rnd(ls(D.jar)))}`);
  let love = 0;
  $('#pump').onclick = () => { love += 50; $('#meter').textContent = love+'%'; if(love%500===0) boom(); };
  document.querySelectorAll('.cp').forEach(b=>b.onclick = () => show(`<h3>${esc(b.textContent)}</h3>صوري الشاشة وابعتيهالي، وأنا هنفذ`));
  const run = e => { e.preventDefault(); gsap.to('#no',{x:(Math.random()-.5)*220,y:(Math.random()-.5)*120,duration:.2}); };
  $('#no').onpointerdown = run; $('#no').onpointerenter = run; $('#no').onclick = run;
  $('#yes').onclick = () => { boom({particleCount:200}); show('<h3>وأنا بموت فيكي ❤️</h3>'); };
};

Object.assign(DEF,{
  capsuleDate:'2027-02-14', capsuleText:'لو بتقري دي يبقى جه اليوم. بحبك أكتر من أي وقت.',
  gamePrize:'كسبتي خروجة على ذوقك', voice:'',
  moods:'😊 | فرحتك فرحتي\n😔 | تعالي احكيلي، أنا سامعك\n😡 | حقك عليا يا قمر\n😴 | نامي وأنا في أحلامك'
});
document.addEventListener('DOMContentLoaded', () => {
  if(typeof field !== 'function') return;
  Object.assign(L,{capsuleDate:'تاريخ فتح الكبسولة',capsuleText:'رسالة الكبسولة',gamePrize:'جايزة لعبة القلوب',voice:'رسالتك الصوتية',moods:'المزاج (كل سطر: وش | رسالة)'});
  const base = field;
  field = (k,v,p) => {
    if(k==='voice') return `<label>${L.voice}${v?' ✅ مرفوعة':''}<input type="file" data-p="voice" accept="audio/*"></label>`;
    if(k==='moods'||k==='capsuleText') return `<label>${L[k]}<textarea rows="4" data-p="${p}">${esc(v)}</textarea></label>`;
    if(k==='capsuleDate') return `<label>${L[k]}<input type="date" data-p="${p}" value="${esc(v)}"></label>`;
    return base(k,v,p);
  };
});
const before = window.extras;
window.extras = D => {
  before(D);
  const sec = (t,h) => `<section class="sec"><h2>${t}</h2>${h}</section>`;
  const moods = D.moods.split('\n').filter(x=>x.includes('|')).map(x=>x.split('|'));
  const open = Date.now() >= new Date(D.capsuleDate+'T00:00');
  $('#main').lastElementChild.insertAdjacentHTML('beforebegin',
    sec('كبسولة الزمن', open ? '<button id="cap">افتحي الكبسولة 🎁</button>' : `<p>🔒 هتتفتح يوم ${esc(D.capsuleDate)}</p>`) +
    sec('صيدي القلوب','<p id="hs">٢٠ قلب في ٣٠ ثانية</p><div style="position:relative;height:260px;border:2px dashed var(--gold);overflow:hidden"><button id="hb">ابدئي ❤️</button></div>') +
    sec('لعبة الذاكرة','<div class="cards" id="mem"></div>') +
    sec('مزاجك إيه النهارده؟', moods.map((m,i)=>`<button class="md" data-m="${i}" style="font-size:28px">${esc(m[0])}</button> `).join('')) +
    sec('اطفي الشمع', '<div>'+'<button class="cd" style="font-size:30px">🕯️</button> '.repeat(3)+'</div><h1>🎂</h1>') +
    (D.voice ? sec('رسالة بصوتي','<audio id="vc" controls style="width:100%"></audio>') : ''));
  if(open) $('#cap').onclick = () => show(esc(D.capsuleText));
  document.querySelectorAll('.md').forEach(b=>b.onclick = () => show(esc(moods[b.dataset.m][1])));
  document.querySelectorAll('.cd').forEach(b=>b.onclick = () => {
    b.textContent = '💨'; b.disabled = true;
    if(!document.querySelector('.cd:not(:disabled)')){ boom(); show('<h3>اتمني أمنية ✨</h3>'); }
  });
  let n = 0, timer;
  const hb = $('#hb');
  const move = () => { hb.style.position='absolute'; hb.style.left=Math.random()*75+'%'; hb.style.top=Math.random()*75+'%'; };
  hb.onclick = () => {
    if(!timer){ n=0; hb.textContent='❤️'; timer=setTimeout(()=>{ timer=0; hb.textContent='تاني ❤️'; },30000); }
    else n++;
    $('#hs').textContent = n+' / 20'; move();
    if(n===20){ clearTimeout(timer); timer=0; hb.textContent='تاني ❤️'; boom(); show(esc(D.gamePrize)); }
  };
  if(D.voice) sb.storage.from(B).createSignedUrl(D.voice,43200).then(({data})=>{ if(data){ $('#vc').src=data.signedUrl; $('#vc').onplay=()=>audio.pause(); } });
  (async () => {
    const paths = [...new Set([...D.memories.map(m=>m.img), ...D.album.map(a=>a.file)])].filter(p=>p && !isVid(p)).slice(0,6);
    const {data} = paths.length ? await sb.storage.from(B).createSignedUrls(paths,43200) : {data:[]};
    const faces = (data||[]).map(x=>`<img src="${x.signedUrl}" alt="" style="width:100%;height:100%;object-fit:cover">`);
    for(const e of ['🌹','💍','🧸','🍫','🌙','🎈']) if(faces.length<6) faces.push(e);
    const deck = [...faces.keys(), ...faces.keys()].sort(()=>Math.random()-.5);
    $('#mem').innerHTML = deck.map(k=>`<button class="card mc" data-k="${k}">❔</button>`).join('');
    let first, busy, found = 0;
    document.querySelectorAll('.mc').forEach(b=>b.onclick = () => {
      if(busy || b===first || b.dataset.done) return;
      b.innerHTML = faces[b.dataset.k];
      if(!first){ first = b; return; }
      const a = first; first = null;
      if(a.dataset.k===b.dataset.k){ a.dataset.done = b.dataset.done = 1; if(++found===6){ boom(); show('<h3>شاطرة يا قلبي 🏆</h3>'); } }
      else { busy = true; setTimeout(()=>{ a.textContent = b.textContent = '❔'; busy = false; },800); }
    });
  })();
};

const MORE = {
  daily:['رسالة كل يوم (كل سطر رسالة)','صباح الخير يا أحلى حاجة\nإنتي على بالي\nفخور بيكي\nبحبك النهارده أكتر'],
  dplaces:['أماكن تذكرة الميعاد','كافيه\nالبحر\nسينما'],
  foods:['أكل تذكرة الميعاد','بيتزا\nكشري\nمشويات'],
  whoqs:['أسئلة أنا ولا إنتي','مين بينام الأول؟\nمين بيغير أكتر؟\nمين بيصالح الأول؟'],
  truth:['أسئلة الصراحة','إيه أول حاجة شدتك فيا؟\nإمتى حسيتي إنك بتحبيني؟'],
  dare:['تحديات الجرأة','ابعتيلي صورة بتضحكي فيها\nقوليلي بحبك بصوتك'],
  choices:['لو خيروكي (اختيار | اختيار)','سفر | سهرة في البيت\nورد | شوكولاتة'],
  songs:['أغانينا (الأغنية | الحكاية)','اسم الأغنية | أول مرة سمعناها سوا'],
  list:['حاجات بتعمليها وبموت فيها','ضحكتك وإنتي مكسوفة\nلما تسأليني أكلت؟']
};
for(const k in MORE) DEF[k] = MORE[k][1];
Object.assign(DEF,{imgOld:'', imgNew:'', off:[]});
const SECS = ['بقالنا مع بعض','حكايتنا','ألبومنا','١٠٠ سبب بحبك','افتحي لما…','فاكرة؟','أحلامنا الجاية','آخر جواب','العد التنازلي','عجلة الحظ','امسحي وشوفي','برطمان الرسايل','أماكننا','مقياس الحب','كوبونات حب','سؤال مهم','كبسولة الزمن','صيدي القلوب','لعبة الذاكرة','مزاجك إيه النهارده؟','اطفي الشمع','رسالة بصوتي','اكتبيلي','شجرة حبنا','سما ذكرياتنا','تذكرة ميعاد','أنا ولا إنتي؟','صراحة ولا جرأة','لو خيروكي','شهادة','جواز سفر حبنا','أغانينا','زمان ودلوقتي','لغز صورتنا','رسالة النهارده','بموت فيها'];
document.addEventListener('DOMContentLoaded', () => {
  if(typeof field !== 'function') return;
  const base = field;
  field = (k,v,p) => {
    if(MORE[k]) return `<label>${MORE[k][0]}<textarea rows="3" data-p="${k}">${esc(v)}</textarea></label>`;
    if(k==='imgOld'||k==='imgNew') return `<label>${k==='imgOld'?'صورة زمان':'صورة دلوقتي'}${v?' ✅':''}<input type="file" data-p="${k}" accept="image/*"></label>`;
    if(k==='off') return `<h3>الأقسام اللي ظاهرة (شيل العلامة عشان تخفي)</h3>${SECS.map(s=>`<label style="display:block;text-align:right"><input type="checkbox" style="width:auto" data-p="_x" data-s="${s}" ${v.includes(s)?'':'checked'}> ${s}</label>`).join('')}`;
    return base(k,v,p);
  };
  document.addEventListener('change', e => {
    const s = e.target.dataset.s; if(!s) return;
    D.off = D.off.filter(x=>x!==s); if(!e.target.checked) D.off.push(s);
    delete D._x;
  });
});
const prev2 = window.extras;
window.extras = D => {
  prev2(D);
  const sec = (t,h) => `<section class="sec"><h2>${t}</h2>${h}</section>`;
  const ls = s => s.split('\n').filter(x=>x.trim());
  const rnd = a => a[Math.random()*a.length|0] || '';
  const btn = (id,t) => `<button id="${id}">${t}</button> `;
  const wa = t => window.open('https://wa.me/?text='+encodeURIComponent(t),'_blank');
  const days = Math.max(0,(Date.now()-new Date(D.date+'T00:00'))/864e5|0);
  const sel = (id,a) => `<select id="${id}" style="font:inherit;padding:8px;margin:4px">${ls(a).map(x=>`<option>${esc(x)}</option>`).join('')}</select>`;
  $('#main').lastElementChild.insertAdjacentHTML('beforebegin',
    sec('رسالة النهارده',`<p>${esc(ls(D.daily)[days % (ls(D.daily).length||1)]||'')}</p>`) +
    sec('اكتبيلي','<textarea id="rep" rows="3"></textarea>'+btn('send','ابعتي على واتساب')) +
    sec('شجرة حبنا',`<div style="font-size:120px">🌳</div><p>${'🌸'.repeat(Math.min(days,365))}</p>`) +
    sec('سما ذكرياتنا',`<div style="background:#14102b;border-radius:14px;padding:16px">${D.memories.map((m,i)=>`<button class="star" data-i="${i}" style="background:none;border:0;font-size:30px;margin:${8+i*7%20}px">⭐</button>`).join('')}</div>`) +
    sec('تذكرة ميعاد',sel('pl',D.dplaces)+sel('fd',D.foods)+'<br>'+btn('tk','ابعتي التذكرة 🎟️')) +
    sec('أنا ولا إنتي؟','<h3 id="wq"></h3>'+btn('w1','أنا')+btn('w2','إنت')) +
    sec('صراحة ولا جرأة',btn('tr','صراحة')+btn('dr','جرأة')) +
    sec('لو خيروكي',btn('c1','')+btn('c2','')) +
    sec('شهادة',`<div style="border:8px double var(--gold);background:#fff;padding:20px"><h2>أحلى حبيبة</h2><h1>${esc(D.her)}</h1><p>ممنوحة من ${esc(D.me)} 🏅</p></div>`) +
    sec('جواز سفر حبنا',D.memories.map(m=>`<span style="display:inline-block;border:3px dashed var(--wine);border-radius:50%;padding:18px;margin:6px;transform:rotate(-8deg)">${esc(m.place)}<br>${esc(m.date)}</span>`).join('')) +
    sec('أغانينا',ls(D.songs).map(l=>{const [n,s='']=l.split('|'); return `<p>🎵 <a target="_blank" rel="noopener" href="https://www.youtube.com/results?search_query=${encodeURIComponent(n)}">${esc(n)}</a><br>${esc(s)}</p>`}).join('')) +
    (D.imgOld&&D.imgNew ? sec('زمان ودلوقتي','<div style="position:relative"><img id="io" alt="زمان" style="width:100%;display:block"><img id="in" alt="دلوقتي" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;clip-path:inset(0 0 0 50%)"></div><input type="range" id="rg" dir="ltr">') : '') +
    sec('لغز صورتنا','<p>دوسي على حتتين عشان يبدلوا</p><div id="pz" dir="ltr" style="display:grid;grid-template-columns:repeat(3,1fr);gap:2px"></div>') +
    sec('بموت فيها',ls(D.list).map(x=>`<p>💗 ${esc(x)}</p>`).join('')));
  $('#send').onclick = () => wa($('#rep').value);
  $('#tk').onclick = () => wa(`تذكرة ميعاد 🎟️\nالمكان: ${$('#pl').value}\nالأكل: ${$('#fd').value}`);
  document.querySelectorAll('.star').forEach(b=>b.onclick = () => { const m=D.memories[b.dataset.i]; show(`<h3>${esc(m.place)}</h3>${esc(m.text)}`); });
  const qs = ls(D.whoqs); let q = 0, mine = 0;
  const ask = () => $('#wq').textContent = qs[q] || '';
  ask();
  const ans = me => { mine += me; if(++q>=qs.length){ show(`<h3>النتيجة</h3>إنتي: ${mine}، أنا: ${qs.length-mine}`); q=mine=0; } ask(); };
  $('#w1').onclick = () => ans(1); $('#w2').onclick = () => ans(0);
  $('#tr').onclick = () => show(esc(rnd(ls(D.truth))));
  $('#dr').onclick = () => show(esc(rnd(ls(D.dare))));
  const ch = ls(D.choices); let c = 0;
  const two = () => { const [a='',b=''] = (ch[c%ch.length]||'').split('|'); $('#c1').textContent=a; $('#c2').textContent=b; };
  two(); $('#c1').onclick = $('#c2').onclick = () => { boom({particleCount:20}); c++; two(); };
  const url = async p => p ? (await sb.storage.from(B).createSignedUrl(p,43200)).data?.signedUrl : '';
  if(D.imgOld&&D.imgNew){
    url(D.imgOld).then(u=>$('#io').src=u); url(D.imgNew).then(u=>$('#in').src=u);
    $('#rg').oninput = e => $('#in').style.clipPath = `inset(0 0 0 ${e.target.value}%)`;
  }
  url(D.cover || D.memories.find(m=>m.img&&!isVid(m.img))?.img).then(u=>{
    const pz = $('#pz');
    if(!u){ pz.closest('.sec').hidden = true; return; }
    const order = [...Array(9).keys()].sort(()=>Math.random()-.5); let a = null;
    const paint = () => { pz.innerHTML = order.map((n,i)=>`<button data-i="${i}" style="aspect-ratio:1;padding:0;border-width:${a===i?4:0}px;background:url('${u}') ${n%3*50}% ${(n/3|0)*50}%/300% 300%"></button>`).join(''); };
    paint();
    pz.onclick = e => {
      const i = e.target.dataset.i; if(i===undefined) return;
      if(a===null) a = +i;
      else { [order[a],order[i]] = [order[i],order[a]]; a = null; if(order.every((n,j)=>n===j)){ boom(); show('<h3>ركبتيها يا شطورة 🧩</h3>'); } }
      paint();
    };
  });
  document.querySelectorAll('#main .sec').forEach(s => {
    let t = s.querySelector('h2')?.textContent;
    if(t===D.eventName) t = 'العد التنازلي';
    if(D.off.includes(t)) s.hidden = true;
  });
};
