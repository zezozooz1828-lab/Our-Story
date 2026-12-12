const P = new URLSearchParams(location.search).has('preview');
const ADMIN = location.pathname.includes('admin');
const sb = supabase.createClient(CFG.url, CFG.key, {auth:{persistSession: P || ADMIN}});
const B = 'memories';
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const DEF = {
  me:'[اسمك]', her:'[اسمها]', date:'2024-01-01', rose:'#e8b4bc', wine:'#6b1e3a', cream:'#fbf4ea', gold:'#b8934a',
  song:'', cover:'', welcome:'أهلاً يا أحلى حاجة حصلتلي',
  memories:[{img:'',date:'أول يوم',place:'المكان',text:'أول مرة اتكلمنا'},{img:'',date:'بعدها',place:'المكان',text:'أول خروجة لينا'}],
  album:[],
  reasons:Array.from({length:100},(_,i)=>['ضحكتك','قلبك الطيب','صوتك','حنيتك','عيونك','جنانك','صبرك عليا','دلعك','ذكاءك','إنك إنتي'][i%10]).join('\n'),
  letters:[{title:'لما تكوني زعلانة',text:'حقك عليا. أنا جنبك.'},{title:'لما وحشتك',text:'وإنتي وحشتيني أكتر.'},{title:'لما مش عارفة تنامي',text:'غمضي عينك وافتكري أحلى يوم لينا.'}],
  quiz:[{q:'أول مكان خرجنا فيه؟',options:'كافيه | سينما | البحر',answer:'1',gift:'ليكي عندي عزومة'}],
  dreams:'✓ نحب بعض\nنسافر سوا\nنشوف البحر وقت الغروب\nنعمل بيتنا',
  final:'حبيبتي،\nاكتب هنا جوابك الطويل من لوحة التحكم.'
};
async function load(){
  const {data,error} = await sb.from('site').select('data').eq('id',1).maybeSingle();
  if(error) throw error;
  return {...DEF, ...(data?.data||{})};
}
async function sign(D){
  const paths = [D.song, D.cover, ...D.memories.map(m=>m.img), ...D.album.map(a=>a.file)].filter(Boolean);
  if(!paths.length) return {};
  const {data} = await sb.storage.from(B).createSignedUrls(paths, 43200);
  return Object.fromEntries((data||[]).map(x=>[x.path,x.signedUrl]));
}
const isVid = p => /\.(mp4|mov|webm|m4v)$/i.test(p);
function theme(D){ for(const k of ['rose','wine','cream','gold']) document.documentElement.style.setProperty('--'+k, D[k]); }
