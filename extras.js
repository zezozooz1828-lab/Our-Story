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
