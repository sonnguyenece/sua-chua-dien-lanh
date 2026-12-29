{
const $=i=>document.getElementById(i),esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const ls={g(k,d){try{return JSON.parse(localStorage.getItem('dl-'+k))??d}catch{return d}},s(k,v){try{localStorage.setItem('dl-'+k,JSON.stringify(v))}catch{}}};
const nf=(x,d=1)=>x.toLocaleString('vi-VN',{maximumFractionDigits:d,minimumFractionDigits:0}).replace('-','−');
const num=i=>{const v=$(i).value.trim().replace(',','.').replace('−','-');return v===''||isNaN(v)?null:+v};
const plain=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d');
const NM={f:'Tủ lạnh',a:'Điều hòa',g:'Máy giặt',n:'Bình nóng lạnh'};let dev=ls.g('dev','f');

/* ---------- lưu trữ: tất cả nằm trong máy này ---------- */
let items=ls.g('items',{});
const say=()=>{const t=ls.g('bk',0);$('sy').textContent='Dữ liệu nằm trong máy này, không gửi đi đâu. '+(t?'Sao lưu gần nhất: '+new Date(t).toLocaleString('vi-VN',{dateStyle:'short',timeStyle:'short'})+'.':'Chưa sao lưu lần nào.')};
function save(){try{localStorage.setItem('dl-items',JSON.stringify(items));return true}catch{toast('Không lưu được: bộ nhớ trình duyệt đầy hoặc bị chặn');return false}}
function put(id,v){if(v)items[id]={...v,u:Date.now()};else delete items[id];save()}
// ảnh lưu trong IndexedDB
const idb=new Promise((ok,no)=>{const q=indexedDB.open('dien-lanh',1);q.onupgradeneeded=()=>q.result.createObjectStore('anh');q.onsuccess=()=>ok(q.result);q.onerror=()=>no(q.error)});idb.catch(()=>{});
const tx=(m,f)=>idb.then(d=>new Promise((ok,no)=>{const t=d.transaction('anh',m),q=f(t.objectStore('anh'));t.oncomplete=()=>ok(q.result);t.onerror=t.onabort=()=>no(t.error)}));
// iOS cũ hay lỗi khi lưu Blob vào IndexedDB, nên lưu dạng ArrayBuffer
const store={put:async(id,b)=>{const a=await b.arrayBuffer();await tx('readwrite',s=>s.put(a,id))},get:id=>tx('readonly',s=>s.get(id)),del:id=>tx('readwrite',s=>s.delete(id))};
const urls={};
async function imgURL(id){if(!urls[id]){const a=await store.get(id);if(!a)return'';urls[id]=URL.createObjectURL(new Blob([a],{type:'image/jpeg'}))}return urls[id]}
const fill=box=>box.querySelectorAll('img[data-id]').forEach(async m=>{const u=await imgURL(m.dataset.id).catch(()=>'');if(u)m.src=u;else m.alt='Ảnh không còn trên máy này'});

/* ---------- điều hướng ---------- */
const V=['chu-trinh','chan-doan','bai-hoc','do-tra','nhat-ky'];
function route(){let h=location.hash.slice(1);if(!V.includes(h))h=V[0];V.forEach(v=>$('v-'+v).hidden=v!==h);if(h===V[0]&&cc)view();
  document.querySelectorAll('nav a').forEach(a=>a.hash==='#'+h?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'))}
addEventListener('hashchange',()=>{route();scrollTo(0,0)});
$('dev').onclick=e=>{const d=e.target.closest('button')?.dataset.d;if(!d||d===dev)return;dev=d;ls.s('dev',d);cur=0;game=null;wiz=null;ls.s('wiz',null);vw=0;cc=null;br='';all()};
const press=(box,k,v)=>box.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset[k]===String(v)));

/* ---------- áp suất bão hòa ---------- */
const P=(g,t)=>{const a=PT[g],x=Math.max(0,Math.min(21.999,(t+40)/5)),i=Math.floor(x);return a[i]+(a[i+1]-a[i])*(x-i)};
const TS=(g,p)=>{const a=PT[g];if(p<a[0]||p>a[22])return null;let i=0;while(i<21&&a[i+1]<p)i++;return -40+5*(i+(p-a[i])/(a[i+1]-a[i]))};
const both=p=>nf(p,2)+' bar ('+nf(p*14.504,0)+' psi)';

/* ---------- chu trình ---------- */
let cur=0,game=null,part='';
function cycle(){if(!FAULTS[dev])return;
  const F=FAULTS[dev],x=F[cur],o=F[0],g=dev==='f'?'R600a':'R32',hide=game&&game.pick==null;
  $('cap').style.display=$('dry').style.display=dev==='f'?'':'none';$('eev').style.display=dev==='a'?'':'none';$('sf').style.display=dev==='f'?'':'none';$('sa').style.display=dev==='a'?'':'none';$('ext').textContent=dev==='f'?'Ống cáp':'Tiết lưu';
  $('fr').style.strokeDasharray=x.fr+' 200';$('fr').style.display=dev==='f'||x.te<=0?'':'none';
  $('f1').style.animationPlayState=x.e?'':'paused';$('f2').style.animationPlayState=x.c?'':'paused';
  $('ft').textContent=hide?'Đây là lỗi gì?':x.t;$('fn').textContent=hide?'Đọc năm số đo và nhìn sơ đồ, rồi chọn một lỗi ở hàng nút phía trên. Vạch màu đồng là mức bình thường.':x.n;
  const lo=dev==='f'?-1.05:-1,M=[['Áp hút',P(g,x.te),P(g,o.te),lo,dev==='f'?1.2:16,both],['Áp đẩy',P(g,x.tc),P(g,o.tc),0,dev==='f'?8:44,both],['Độ quá nhiệt',x.sh,o.sh,0,36,v=>nf(v,0)+' °C'],['Nhiệt độ đầu đẩy',x.td,o.td,20,120,v=>nf(v,0)+' °C'],['Dòng điện',x.i,o.i,0,150,v=>nf(v,0)+' % mức thường']];
  $('ms').innerHTML=M.map(([n,v,b,a,z,f])=>{const p=q=>Math.max(2,Math.min(100,(q-a)/(z-a)*100)),dv=(v-b)/(z-a),c=dv>.03?'hi':dv<-.03?'lo':'';return`<div class="m ${c}"><span>${n}${c?c==='hi'?', cao':', thấp':''}</span><b>${f(v)}</b><div class="tr"><i style="width:${p(v)}%"></i><u style="left:calc(${p(b)}% - 1px)"></u></div></div>`}).join('');
  $('cap0').textContent=`Số minh họa cho ${dev==='f'?'tủ lạnh gas R600a':'điều hòa treo tường gas R32'} ở tải ổn định, trời khoảng ${dev==='f'?28:33} °C. Máy thật sẽ lệch theo model và thời tiết.`;
  $('fh').textContent=game?(hide?'Chọn lỗi':game.pick===cur?'Đúng rồi':'Chưa đúng, bạn chọn: '+F[game.pick].t):'Gây lỗi và xem số đo đổi thế nào';
  $('fl').innerHTML=F.map((f,i)=>game&&!i?'':`<button data-i="${i}" aria-pressed="${game?!hide&&i===cur:i===cur}">${i?f.t:'Bình thường'}</button>`).join('');
  $('play').textContent=game?(hide?'Thoát luyện tập':'Ca tiếp theo'):'Luyện đoán lỗi từ số đo';score()}
function score(){const s=items.game;$('sc').textContent=s?.n?`Đã đúng ${s.ok}/${s.n} lượt`:''}
function next(){let n;do n=1+Math.floor(Math.random()*(FAULTS[dev].length-1));while(n===cur);cur=n;game={pick:null};cycle();$('fl').scrollLeft=0;scrollTo(0,0)}
$('play').onclick=()=>{if(game&&game.pick==null){game=null;cur=0;cycle()}else next()};
$('fl').onclick=e=>{const b=e.target.closest('button');if(!b)return;const i=+b.dataset.i;
  if(game&&game.pick==null){game.pick=i;const s=items.game||{ok:0,n:0};put('game',{ok:s.ok+(i===cur),n:s.n+1})}else{game=null;cur=i}cycle()};
function showPart(p){if(!FAULTS[dev])return;part=p;document.querySelectorAll('#dia g[role=button]').forEach(g=>g.classList.toggle('on',g.dataset.p===p));const x=p==='ex'?EXP[dev]:PARTS[p];$('part').innerHTML=x?`<h3>${x[0]}</h3><p>${x[1]}</p>`:'<p>Bấm vào từng bộ phận trên sơ đồ để xem nhiệm vụ và cách kiểm tra.</p>'}
document.querySelectorAll('#dia g[role=button]').forEach(g=>{g.onclick=()=>showPart(g.dataset.p);g.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();showPart(g.dataset.p)}}});

/* ---------- mạch điện ---------- */
let vw=0,cc=null;
const press2=(id,a,on)=>$(id).innerHTML=a.map((t,i)=>`<button data-i="${i}" aria-pressed="${i===on}">${t}</button>`).join('');
function view(){const gas=!!FAULTS[dev],C=CK[dev],t=[...(gas?['Chu trình gas']:[]),...C.map(x=>x.t)];press2('vt',t,vw);
  const k=vw-(gas?1:0);$('cy').hidden=k>=0;$('ck').hidden=k<0;if(k<0)return;
  if(!cc||cc.k!==k)cc={k,s:C[k].ch?1:0,f:-1,n:[0,1],g:false};circ()}
$('vt').onclick=e=>{const b=e.target.closest('button');if(b){vw=+b.dataset.i;view()}};
const load=e=>e.y!=='k'&&e.y!=='f';
function volt(C,r,p){const bad=cc.f<0?null:C.flt[cc.f][0],sh=x=>x!==bad&&(load(C.e[x])||C.e[x].y==='f'||C.st[cc.s].c.includes(x)),o=r.map((x,i)=>sh(x)?-1:i).filter(i=>i>=0),ld=r.findIndex(x=>load(C.e[x]));
  if(!o.length)return p<=ld?220:0;return p<=o[0]?220:p>o[o.length-1]?0:null}
function sym(e,x,y,on){const c=on?'var(--cu)':'var(--bg)',s='stroke="var(--ink)" stroke-width="2"';
  if(e.y==='k')return`<path d="M${x-12} ${y}L${x+11} ${e.on?y-1:y-15}" stroke="var(--ink)" stroke-width="3" stroke-linecap="round"/><circle cx="${x-12}" cy="${y}" r="3.5" fill="var(--ink)"/><circle cx="${x+12}" cy="${y}" r="3.5" fill="var(--ink)"/>`;
  if(e.y==='f')return`<rect x="${x-14}" y="${y-7}" width="28" height="14" rx="7" fill="var(--bg)" ${s}/><path d="M${x-14} ${y}h28" ${s}/>`;
  if(e.y==='H')return`<rect x="${x-16}" y="${y-10}" width="32" height="20" rx="3" fill="${c}" ${s}/><path d="M${x-11} ${y}l4-5l5 10l5-10l5 10l3-5" fill="none" ${s}/>`;
  if(e.y==='L')return`<circle cx="${x}" cy="${y}" r="14" fill="${on?'#ffd75e':'var(--bg)'}" ${s}/><path d="M${x-9} ${y-9}l18 18m0-18l-18 18" ${s}/>`;
  if(e.y==='V')return`<rect x="${x-15}" y="${y-12}" width="30" height="24" rx="3" fill="${c}" ${s}/><path d="M${x-15} ${y+12}L${x+15} ${y-12}" ${s}/>`;
  return`<circle cx="${x}" cy="${y}" r="15" fill="${c}" ${s}/><text x="${x}" y="${y+5}" text-anchor="middle">M</text>`}
function circ(){const C=CK[dev][cc.k],pr=cc.g&&cc.pick==null;press2('c-st',C.ch?['Chờ','Đang chạy']:C.st.map(s=>s.t),cc.s);
  $('c-pl').hidden=!!C.ch;cscore();
  if(C.ch){const F=cc.f<0?null:C.fl[cc.f];$('cd').innerHTML=C.ch.map((c,i)=>{const x=F&&i in F[1];return`<div class="ch${x?' x':''}"><span>${c[0]}</span><b>${x?F[1][i]:c[2+cc.s]}</b><span class="sm mut">${c[1]}</span></div>`}).join('');
    $('cm').innerHTML=`<h2>${F?F[0]:'Đo lần lượt từ trên xuống'}</h2><p>${F?F[2]:'Dừng ở điểm đầu tiên sai. Lỗi nằm giữa điểm đúng cuối cùng và điểm sai đầu tiên.'}</p><div class="safe"><b>Khi đo nóng:</b> một tay, que bọc cách điện, đồng hồ CAT III. Mass của DC bus không phải đất, không kẹp dây tiếp địa vào.</div><p class="sm mut">Số tham khảo cho mạch 220 V phổ biến. Từng model có thể khác.</p>`;
    $('c-fh').textContent='Thử hỏng một chỗ';press2('c-fl',['Không hỏng',...C.fl.map(f=>f[0])],cc.f+1);return}
  const W=Math.max(320,$('cd').clientWidth||340),G=88,H=C.r.length*G+26,xs=k=>{const w=(W-44)/k;return i=>22+w*(i+.5)};
  let b=`<path d="M14 26V${H-12}M${W-14} 26V${H-12}" stroke="var(--ink)" stroke-width="4"/><text x="14" y="18" text-anchor="middle">L</text><text x="${W-14}" y="18" text-anchor="middle">N</text>`;
  C.r.forEach((r,ri)=>{const y=52+ri*G,X=xs(r.length),edge=i=>i<=0?14:i>=r.length?W-14:(X(i-1)+X(i))/2,run=volt(C,r,0)===220&&r.every((x,i)=>volt(C,r,i)!==null&&volt(C,r,i+1)!==null)&&volt(C,r,r.length)===0&&r.every(x=>(C.e[x].y!=='k'||C.st[cc.s].c.includes(x))&&!(cc.f>=0&&C.flt[cc.f][0]===x));
    for(let p=0;p<=r.length;p++){const v=pr?-1:volt(C,r,p),c=v===220?'var(--hot)':v===0?'var(--cold)':'var(--mut)';b+=`<path d="M${p?X(p-1)+14:14} ${y}H${p<r.length?X(p)-14:W-14}" stroke="${c}" stroke-width="3.5" ${v===null?'stroke-dasharray="4 5"':''}/>`}
    r.forEach((x,i)=>{const e=C.e[x],bad=!pr&&cc.f>=0&&C.flt[cc.f][0]===x,on=C.st[cc.s].c.includes(x)&&!(bad);b+=`<g class="el" role="button" tabindex="0" data-e="${x}" aria-label="${e.n.join(' ')}"><rect x="${X(i)-24}" y="${y-22}" width="48" height="62" rx="8" fill="transparent"/>${sym({...e,on},X(i),y,run&&!pr)}${bad?`<path d="M${X(i)-13} ${y-13}l26 26m0-26l-26 26" stroke="var(--hot)" stroke-width="4"/>`:''}${e.n.map((t,k)=>`<text x="${X(i)}" y="${y+28+k*14}" text-anchor="middle">${t}</text>`).join('')}</g>`});
    for(let p=1;p<=r.length;p++){const s=cc.n[0]===ri&&cc.n[1]===p,ex=p===r.length?W-26:edge(p);b+=`<g class="n" role="button" tabindex="0" data-n="${ri}-${p}" aria-label="Điểm đo sau ${C.e[r[p-1]].n.join(' ')}"><circle cx="${ex}" cy="${y}" r="19" fill="transparent"/><circle cx="${ex}" cy="${y}" r="${s?9:6}" fill="${s?'var(--cu)':'var(--bg)'}" stroke="var(--ink)" stroke-width="2"/></g>`}});
  $('cd').innerHTML=`<svg id="cs" viewBox="0 0 ${W} ${H}" aria-label="Sơ đồ mạch, bấm vào chấm tròn để đo">${b}</svg><p class="sm mut">${C.note}</p>`;
  const[ri,p]=cc.n,r=C.r[ri],v=volt(C,r,p),E=C.e[r[p-1]],nm=E.n.join(' ').replace('- ',''),after=r.findIndex(x=>load(C.e[x]))<p;
  $('cm').innerHTML=`<div class="mm"><output>${v===null?'--- V':v+' V AC'}</output><p>Que đen ở N, que đỏ ở điểm sau <b>${nm}</b>.</p></div><p>${v===220&&after?'<b>Có điện dù đã qua tải.</b> Phía N đang hở, tải không chạy nhưng chạm vào vẫn bị giật.':v===220?'Điện đã tới điểm này, mọi thứ phía trước đang thông.':v===0&&after?'Đầu này nối về N nên 0 V là đúng khi mạch bình thường.':v===0?'Mất điện: có chỗ hở ở phía trước điểm này.':'Điểm này hở cả hai phía, số đo trôi, không dùng để kết luận.'}</p>${cc.el&&!pr?`<p><b>${C.e[cc.el].n.join(' ').replace('- ','')}.</b> ${C.e[cc.el].d}</p>`:''}<p class="sm mut">Bấm chấm tròn để dời que đỏ. Bấm vào linh kiện để ${pr?'chọn nó là món hỏng':'xem cách kiểm tra'}.</p>`;
  $('c-fh').textContent=cc.g?(pr?'Đo rồi bấm vào linh kiện bạn cho là hỏng':cc.pick===C.flt[cc.f][0]?'Đúng rồi':'Chưa đúng, chỗ hỏng được gạch chéo đỏ'):'Thử hỏng một chỗ';
  $('c-fl').hidden=!!cc.g;press2('c-fl',['Không hỏng',...C.flt.map(f=>C.e[f[0]].n.join(' ').replace('- ',''))],cc.f+1);$('c-pl').textContent=cc.g?(pr?'Thoát luyện tập':'Ca tiếp theo'):'Luyện tìm chỗ hỏng'}
function cscore(){const s=items.game2;$('c-sc').textContent=s?.n&&!$('c-pl').hidden?`Đã đúng ${s.ok}/${s.n} lượt`:''}
$('c-st').onclick=e=>{const b=e.target.closest('button');if(b){cc.s=+b.dataset.i;circ()}};
$('c-fl').onclick=e=>{const b=e.target.closest('button');if(!b)return;cc.f=+b.dataset.i-1;const C=CK[dev][cc.k];if(C.flt&&cc.f>=0){cc.s=C.flt[cc.f][1];const x=C.flt[cc.f][0];cc.el=x;const ri=C.r.findIndex(r=>r.includes(x));cc.n=[ri,C.r[ri].indexOf(x)+1]}circ()};
$('c-pl').onclick=()=>{const C=CK[dev][cc.k];if(cc.g&&cc.pick==null){cc.g=false;cc.f=-1;return circ()}let n;do n=Math.floor(Math.random()*C.flt.length);while(n===cc.f);cc={k:cc.k,s:C.flt[n][1],f:n,n:[0,1],g:true,pick:null};circ()};
const hit=e=>{const C=CK[dev][cc.k],n=e.target.closest('.n'),l=e.target.closest('.el');if(!n&&!l)return;
  if(n)cc.n=n.dataset.n.split('-').map(Number);else if(cc.g&&cc.pick==null){cc.pick=cc.el=l.dataset.e;const s=items.game2||{ok:0,n:0};put('game2',{ok:s.ok+(cc.pick===C.flt[cc.f][0]),n:s.n+1})}else cc.el=l.dataset.e;circ()};
$('cd').onclick=hit;$('cd').onkeydown=e=>{if((e.key==='Enter'||e.key===' ')&&e.target.closest('.n,.el')){e.preventDefault();hit(e)}};
let rw=0;addEventListener('resize',()=>{if(innerWidth!==rw){rw=innerWidth;if(cc&&!$('ck').hidden)circ()}});

/* ---------- chẩn đoán ---------- */
let wiz=ls.g('wiz',null);if(wiz&&(!DX[wiz.k]||DX[wiz.k].d!==dev))wiz=null;
function wizard(){ls.s('wiz',wiz);
  if(!wiz){$('wz').innerHTML='<div class="li">'+Object.entries(DX).filter(([,v])=>v.d===dev).map(([k,v])=>`<button data-k="${k}"><span>${v.t}</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button>`).join('')+'</div>';return}
  const T=DX[wiz.k];let n='s';const tr=wiz.a.map(i=>{const q=T.n[n],a=q.a[i];n=a[1];return[q.q,a[0]]}),x=T.n[n];
  $('wz').innerHTML=`<h3 style="margin-top:20px">${T.t}</h3>`+(tr.length?'<div class="path">'+tr.map(t=>`<div>${t[0]} <b>${t[1]}</b></div>`).join('')+'</div>':'')+
   (x.q?`<div class="q"><h3>${x.q}</h3><p>${x.h}</p><div class="row">${x.a.map((a,i)=>`<button data-a="${i}">${a[0]}</button>`).join('')}</div></div>`
   :`<div class="q"><span class="tag l${x.l}">${L[x.l]}</span><h2 style="margin-top:10px">${x.r}</h2><ul>${x.f.map(f=>`<li>${f}</li>`).join('')}</ul><div class="row"><button class="p" data-s="1">Ghi vào nhật ký</button></div></div>`)+
   `<div class="row" style="margin-top:14px"><button data-b="1">Quay lại</button><button data-r="1">Triệu chứng khác</button></div>`;
  wizard.end={T,tr,x}}
$('wz').onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if(d.k)wiz={k:d.k,a:[]};else if(d.a)wiz.a.push(+d.a);else if(d.b){if(wiz.a.length)wiz.a.pop();else wiz=null}else if(d.r)wiz=null;
  else if(d.s){const{T,tr,x}=wizard.end;edit=null;anh=[];gone=[];photos();$('n-loai').value=dev;$('n-ht').value=T.t;$('n-do').value=tr.map(t=>t[0]+' '+t[1]).join('\n');$('n-xl').value=x.r+'. '+x.f.join(' ');draft();formUI();location.hash='nhat-ky';return}
  wizard()};

/* ---------- bài học ---------- */
const mine=()=>LS.map(([t,a])=>[t,a.filter(l=>l.d==='x'||l.d===dev||l.d==='b'&&!!FAULTS[dev])]).filter(x=>x[1].length);
const st=id=>items['bai-'+id]||{};
function lessons(){$('le').innerHTML=mine().map(([t,a])=>`<div class="st"><h3>${t}</h3>${a.map(l=>`<details id="${l.id}"><summary>${l.t}<span data-m="${l.id}"></span></summary><div class="ls">${FG[l.id]||''}${l.b}<div class="pr"><b>Thực hành.</b> ${l.p}<div style="margin-top:10px"><button data-h="${l.id}"></button></div></div><b>${l.q[0]}</b><div class="op" data-q="${l.id}">${l.q[1].map((o,i)=>`<button data-o="${i}">${o}</button>`).join('')}</div><p data-e="${l.id}" aria-live="polite"></p></div></details>`).join('')}</div>`).join('');progress()}
function progress(){const a=mine().flatMap(x=>x[1]);let n=0;
  a.forEach(l=>{const s=st(l.id),y=s.tl===l.q[2]&&s.th;n+=!!y;const m=document.querySelector(`[data-m="${l.id}"]`);if(!m)return;
    m.textContent=y?'Xong':s.tl===l.q[2]?'Còn thực hành':s.th?'Còn câu hỏi':'';m.className=y?'y':'';
    const h=document.querySelector(`[data-h="${l.id}"]`);h.textContent=s.th?'Đã thực hành':'Đánh dấu đã thực hành';h.setAttribute('aria-pressed',!!s.th);
    document.querySelectorAll(`[data-q="${l.id}"] button`).forEach((b,i)=>b.className=s.tl===i?(i===l.q[2]?'g':'b'):'');
    document.querySelector(`[data-e="${l.id}"]`).textContent=s.tl==null?'':s.tl===l.q[2]?'Đúng. '+l.q[3]:'Chưa đúng, thử chọn lại.'});
  $('pg').textContent=`${NM[dev]}: xong ${n}/${a.length} bài. Một bài tính là xong khi đã thực hành và trả lời đúng.`;$('pb').style.width=n/a.length*100+'%'}
$('le').onclick=e=>{const b=e.target.closest('button');if(!b)return;const id=b.dataset.h||b.parentNode.dataset.q;if(!id)return;const s={...st(id)};
  if(b.dataset.h)s.th=!s.th;else s.tl=+b.dataset.o;put('bai-'+id,s);progress()};

/* ---------- ôn tập ---------- */
let rv=null;const DAY=864e5,GAP=[0,1,3,7,16,35];
const bank=()=>{const L=mine().flatMap(x=>x[1]),s=new Set(L.map(l=>l.id));return[...L.map(l=>({id:'on-'+l.id,q:l.q,l:l.t})),...QX.map((x,i)=>({id:'on-x'+i,q:x.slice(1),l:L.find(l=>l.id===x[0])?.t,k:x[0]})).filter(x=>s.has(x.k))]};
const mix=a=>a.map(x=>[Math.random(),x]).sort((x,y)=>x[0]-y[0]).map(x=>x[1]);
function review(){const B=bank(),now=Date.now(),wr=B.filter(b=>items[b.id]?.b===0),due=B.filter(b=>items[b.id]&&items[b.id].b>0&&items[b.id].t<=now),nw=B.filter(b=>!items[b.id]);
  if(!rv){const n=wr.length+due.length;$('ot').innerHTML=`<h3>Ôn tập</h3><p>${n?`${n} câu cần ôn lại${wr.length?`, trong đó ${wr.length} câu từng sai`:''}.`:nw.length?`Còn ${nw.length} câu mới chưa làm.`:'Hôm nay không còn câu nào đến hạn.'} Câu sai sẽ quay lại sớm, câu đúng giãn dần 1, 3, 7, 16, 35 ngày.</p><div class="row"><button class="p" data-go="1">${n||nw.length?'Bắt đầu 10 câu':'Ôn thêm 10 câu'}</button></div>`;
    review.pool=[...wr,...due,...mix(nw),...mix(B.filter(b=>items[b.id]?.b>0&&items[b.id].t>now))].slice(0,10);return}
  if(rv.i>=rv.a.length){$('ot').innerHTML=`<h3>Xong lượt ôn: đúng ${rv.ok}/${rv.a.length}</h3><p>${rv.ok===rv.a.length?'Không có câu nào sai.':'Các câu sai sẽ hiện lại ở lượt sau.'}</p><button class="p" data-end="1">Đóng</button>`;return}
  const c=rv.a[rv.i],[q,o,g,why]=c.q;rv.o??=mix(o.map((_,i)=>i));
  $('ot').innerHTML=`<p class="sm mut">Câu ${rv.i+1}/${rv.a.length}, bài “${c.l}”</p><h3>${q}</h3><div class="op">${rv.o.map(i=>`<button data-r="${i}" class="${rv.p==null?'':i===g?'g':i===rv.p?'b':''}">${o[i]}</button>`).join('')}</div><p aria-live="polite">${rv.p==null?'':(rv.p===g?'Đúng. ':'Chưa đúng. ')+why}</p><div class="row">${rv.p==null?'':'<button class="p" data-nx="1">Câu tiếp</button>'}<button data-end="1">Dừng</button></div>`}
$('ot').onclick=e=>{const d=e.target.closest('button')?.dataset;if(!d)return;
  if(d.go)rv={a:review.pool,i:0,ok:0,p:null};else if(d.end)rv=null;else if(d.nx){rv.i++;rv.p=null;rv.o=null}
  else if(d.r&&rv.p==null){rv.p=+d.r;const c=rv.a[rv.i],y=rv.p===c.q[2],b=y?Math.min(5,(items[c.id]?.b||0)+1):0;rv.ok+=y;put(c.id,{b,t:Date.now()+GAP[b]*DAY-36e5})}
  review()};

/* ---------- máy tính số đo ---------- */
const out=(id,h)=>$(id).innerHTML=h;
function calc(){
  {const a=num('t-r12'),b=num('t-r23'),c=num('t-r13');
   if([a,b,c].some(v=>v==null||v<=0))out('o-csr','Nhập đủ ba số. Cặp nào hở mạch thì cuộn dây đứt, hoặc thermic đang ngắt vì nóng.');
   else{const mx=Math.max(a,b,c),mn=Math.min(a,b,c),sm=a+b+c;
    if((mx-mn)/mx<.06)out('o-csr','<b>Ba cặp bằng nhau</b><br>Đây là máy nén inverter ba pha, cuộn dây cân. Không có chân C, S, R.');
    else if(Math.abs(mx-(sm-mx))/mx>.12)out('o-csr','<b>Không khớp quy luật</b><br>Cặp lớn nhất phải gần bằng tổng hai cặp kia. Đo lại, trừ điện trở que. Vẫn sai thì nghi chập vòng dây.');
    else{const C=mx===a?3:mx===b?1:2,o=[1,2,3].filter(i=>i!==C),R=(i,j)=>({12:a,23:b,13:c})[Math.min(i,j)+''+Math.max(i,j)],S=R(C,o[0])>R(C,o[1])?o[0]:o[1],r=o.find(i=>i!==S);
     out('o-csr',`<b>C là chân ${C}, S là chân ${S}, R là chân ${r}</b><br>Đối chiếu sơ đồ trên nắp hộp điện, rồi đo cách điện từng chân ra vỏ.`)}}}
  {const n=num('t-cn'),m=num('t-cm');if(!(n>0)||m==null||m<0)out('o-cap','Nhập trị số ghi trên tụ và trị số đo được.');else{const d=(m-n)/n*100;out('o-cap',`<b>Lệch ${d>0?'+':''}${nf(d)} %: ${d<-10||d>10?'thay tụ':Math.abs(d)>5?'sắp phải thay':'còn tốt'}</b><br>Tụ thường cho phép ±5%, xem sai số in trên vỏ. Tụ phồng hoặc rỉ dầu thì thay dù số đo đẹp.`)}}
  {const g=$('t-gas').value,k=$('t-un').value==='psi'?14.504:1,p=num('t-p'),t=num('t-tp');if(p==null)out('o-pt','Nhập áp suất để đổi ra nhiệt độ sôi.');else{const s=TS(g,p/k);
    if(s==null)out('o-pt','Ngoài khoảng −40 đến 70 °C của '+g+'. Kiểm tra đơn vị và loại gas.');
    else{let h=`<b>${g} sôi ở ${nf(s)} °C</b>`;if(t!=null){const d=t-s;h+=`<br>Quá nhiệt ${nf(d)} °C: `+(d<-1?'số đo không hợp lý, kiểm tra cảm biến và đồng hồ.':d<2?'quá thấp, nghi thiếu gió, thừa gas hoặc van mở lớn.':d<=12?'trong khoảng thường gặp.':'cao, nghi thiếu gas hoặc tắc tiết lưu.')}out('o-pt',h)}}}
  {const t=num('t-ta');if(t==null||t<-40||t>70)out('o-st','Nhập nhiệt độ quanh máy, từ −40 đến 70 °C.');else out('o-st',['R32','R410A','R22','R134a','R600a'].map(g=>`${g}: <strong>${both(P(g,t))}</strong>`).join('<br>'))}
  {const r=+$('t-nr').value,t=num('t-nt'),m=num('t-nm');if(t==null||t<=-60||t>150)out('o-ntc','Nhập nhiệt độ thật của cảm biến. Nước đá đang tan là 0 °C.');else{const e=r*Math.exp(3950*(1/(t+273.15)-1/298.15));let h=`<b>Phải đo được khoảng ${nf(e,e<10?2:1)} kΩ</b>`;if(m!=null){const d=(m-e)/e*100;h+=`<br>Lệch ${nf(d,0)} %: `+(Math.abs(d)<=10?'cảm biến tốt.':Math.abs(d)<=20?'chưa chắc, tra bảng của hãng.':'nghi hỏng hoặc chọn sai trị số 25 °C.')}out('o-ntc',h)}}
  {const w=num('t-hw'),m=num('t-hm');if(!(w>0))out('o-ht','Nhập công suất thanh nhiệt.');else{const e=48400/w;let h=`<b>Phải đo được khoảng ${nf(e,0)} Ω</b>`;if(m!=null){const d=(m-e)/e*100;h+=Math.abs(d)<=12?'<br>Thanh nhiệt tốt.':`<br>Lệch ${nf(d,0)} %, kiểm tra lại công suất ghi hoặc thay.`}out('o-ht',h)}}
  {const l=num('t-wl'),w=num('t-ww'),a=num('t-w1'),b=num('t-w2');if(!(l>0&&w>0)||a==null||b==null||b<=a)out('o-wt','Nhập đủ bốn số, nhiệt độ đến phải cao hơn nhiệt độ đầu.');else out('o-wt',`<b>Khoảng ${nf(4186*l*(b-a)/w/60,0)} phút</b><br>Dòng điện ${nf(w/220)} A, chọn dây và aptomat theo số này.`)}
  {const a=num('t-gi'),b=num('t-go');if(a==null||b==null)out('o-dt','Nhập nhiệt độ gió vào và gió ra.');else{const d=a-b;out('o-dt',`<b>Chênh ${nf(d)} °C</b><br>`+(d<8?'Thấp. Kiểm tra độ sạch, quạt, rồi mới tới gas.':d<=13?'Bình thường.':'Cao. Thường là gió yếu do lưới lọc hoặc lồng sóc bẩn.'))}}}
let br='';
function errs(){if(!ERR[dev].length){$('eb').innerHTML='';$('en').textContent='';$('el').innerHTML='<p>Bình nóng lạnh thông thường không có mã lỗi. Dùng tab Chẩn đoán. Bình có màn hình thì tra sách đúng model.</p>';return}
  $('eb').innerHTML=['',...ERR[dev].map(b=>b[0])].map(b=>`<button data-b="${b}" aria-pressed="${b===br}">${b||'Tất cả'}</button>`).join('');const q=plain($('t-es').value.trim());let c=0;
  const h=ERR[dev].filter(b=>!br||b[0]===br).map(([b,how,a,src])=>{const r=a.filter(([k,v])=>!q||plain(k+' '+v+' '+b).includes(q));c+=r.length;return r.length?`<div class="tl"><h3>${b}</h3><p class="sm mut">${how} ${src==='h'?'Nguồn: tài liệu hãng.':'Nguồn: bảng tổng hợp, cần đối chiếu.'}</p>${r.map(([k,v])=>`<div class="er"><b>${k}</b><span>${v}</span></div>`).join('')}</div>`:''}).join('');
  $('el').innerHTML=h||'<p>Không có mã này. Thử tìm theo tên bộ phận, hoặc đổi Tủ lạnh / Điều hòa ở đầu trang.</p>';
  $('en').textContent=`${c} mã ${NM[dev].toLowerCase()}. Mã khác nhau theo model, đối chiếu sách máy trước khi mua linh kiện.`}
$('eb').onclick=e=>{const b=e.target.closest('button');if(b){br=b.dataset.b;errs()}};
function tab(t){press($('tb'),'t',t);$('t-do').hidden=t!=='do';$('t-ma').hidden=t!=='ma';ls.s('tab',t)}
$('tb').onclick=e=>{if(e.target.dataset.t)tab(e.target.dataset.t)};

/* ---------- nhật ký ---------- */
const NF=['ten','loai','ht','do','xl','kq'];let edit=ls.g('edit',null),last=null,tt;
const keepIds=[...document.querySelectorAll('main input:not([type=file]),main select,main textarea')].map(e=>e.id);
const assets={upload:async b=>{const id='anh-'+Date.now().toString(36)+Math.random().toString(36).slice(2,8);await store.put(id,b);return{id}},delete:id=>{if(urls[id]){URL.revokeObjectURL(urls[id]);delete urls[id]}return store.del(id)}};let anh=ls.g('anh',[]),gone=[];
const okId=i=>/^[\w-]{8,64}$/.test(i),pic=(i,t)=>`<button type="button" data-v="${i}" aria-label="Phóng to ảnh ${t}"><img data-id="${i}" alt="Ảnh ${t}"></button>`;
function photos(){ls.s('anh',anh);$('fp').innerHTML=anh.filter(okId).map((i,k)=>`<div>${pic(i,k+1)}<button type="button" data-x="${i}">Bỏ</button></div>`).join('');fill($('fp'))}
const wipe=a=>a.forEach(i=>assets?.delete(i).catch(()=>{}));
const shrink=f=>new Promise((ok,no)=>{const u=URL.createObjectURL(f),m=new Image;m.onload=()=>{const s=Math.min(1,1600/Math.max(m.width,m.height)),c=document.createElement('canvas');c.width=Math.round(m.width*s);c.height=Math.round(m.height*s);c.getContext('2d').drawImage(m,0,0,c.width,c.height);URL.revokeObjectURL(u);c.toBlob(b=>b?ok(b):no(Error()),'image/jpeg',.82)};m.onerror=()=>{URL.revokeObjectURL(u);no(Error())};m.src=u});
let upN=0;
$('n-anh').onchange=async e=>{const fs=[...e.target.files];e.target.value='';let bad=0;upN++;for(let i=0;i<fs.length;i++){$('fs').textContent=`Đang tải ảnh ${i+1}/${fs.length}…`;try{const r=await assets.upload(await shrink(fs[i]));anh.push(r.id);photos()}catch(x){bad++;if(x?.name==='QuotaExceededError'){bad+=fs.length-1-i;$('fs').textContent='Hết chỗ lưu ảnh.';break}}}upN--;$('fs').textContent=bad?`${bad} ảnh không tải được, thử lại hoặc chọn ảnh khác.`:''};
$('fp').onclick=e=>{const x=e.target.dataset.x;if(x){anh=anh.filter(i=>i!==x);gone.push(x);photos()}};
const big=e=>{const b=e.target.closest('[data-v]');if(b){imgURL(b.dataset.v).then(u=>{if(u){$('li').src=u;$('lb').showModal()}}).catch(()=>{})}};$('nf').addEventListener('click',big);$('nl').addEventListener('click',big);
$('lc').onclick=()=>$('lb').close();$('lb').onclick=e=>{if(e.target===$('lb'))$('lb').close()};
idb.then(()=>$('fx').hidden=false,()=>{});
function draft(){ls.s('draft',Object.fromEntries(keepIds.map(i=>[i,$(i).value])));ls.s('edit',edit)}
function formUI(){$('nh').textContent=edit?'Sửa ca đã ghi':'Ghi ca mới';$('nc').hidden=!edit}
function clear(){NF.forEach(k=>{$('n-'+k).value=k==='loai'?dev:k==='kq'?'Đã xong':''});anh=[];gone=[];photos();edit=null;draft();formUI()}
function toast(t,f){clearTimeout(tt);const o=$('to');o.textContent=t;if(f){const b=document.createElement('button');b.textContent='Hoàn tác';b.style.borderColor='currentColor';b.onclick=()=>{f();o.hidden=true};o.append(b)}o.hidden=false;tt=setTimeout(()=>o.hidden=true,7000)}
let logs=()=>{const q=plain($('n-tim').value.trim()),a=Object.entries(items).filter(([k])=>k.startsWith('ca-')).sort((x,y)=>(y[1].luc||0)-(x[1].luc||0)),r=a.filter(([,v])=>!q||plain(NF.map(k=>v[k]).join(' ')).includes(q));
  $('nl').innerHTML=r.map(([k,v])=>`<div class="tl"><h3>${esc(v.ten)}</h3><p class="sm mut">${NM[v.loai]||''}, ${new Date(+v.luc||0).toLocaleDateString('vi-VN')}, ${esc(v.kq)}</p>${[['ht','Hiện tượng'],['do','Số đo'],['xl','Xử lý']].map(([f,n])=>v[f]?`<p style="white-space:pre-wrap;overflow-wrap:anywhere"><b>${n}:</b> ${esc(v[f])}</p>`:'').join('')}${(v.anh||[]).some(okId)?`<div class="ph">${v.anh.filter(okId).map((i,n)=>pic(i,n+1)).join('')}</div>`:''}<div class="row"><button data-e="${esc(k)}">Sửa</button><button data-x="${esc(k)}">Xóa</button></div></div>`).join('')||`<p class="mut" style="padding-top:16px">${a.length?'Không có ca nào khớp.':'Chưa có ca nào. Ghi ca đầu tiên, hoặc chạy xong một lượt chẩn đoán rồi bấm “Ghi vào nhật ký”.'}</p>`};
{const old=logs;logs=()=>{old();fill($('nl'))}}
$('nl').onclick=e=>{const d=e.target.dataset;if(d.e){edit=d.e;NF.forEach(k=>$('n-'+k).value=items[edit][k]||'');anh=[...(items[edit].anh||[])];gone=[];photos();draft();formUI();$('nf').scrollIntoView();$('n-ten').focus()}
  else if(d.x){const k=d.x,v=items[k];put(k,null);if(edit===k)clear();logs();const dl=setTimeout(()=>wipe(v.anh||[]),7500);toast('Đã xóa '+v.ten,()=>{clearTimeout(dl);put(k,v);logs()})}};
$('nf').onsubmit=e=>{e.preventDefault();const o=Object.fromEntries(NF.map(k=>[k,$('n-'+k).value.trim()]));if(!o.ten)return;if(upN){toast('Chờ ảnh tải xong rồi lưu');return}if(anh.length)o.anh=[...anh];wipe(gone);const k=edit||'ca-'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);o.luc=items[k]?.luc||Date.now();put(k,o);clear();logs();toast('Đã lưu ca '+o.ten)};
$('nc').onclick=()=>{const old=items[edit]?.anh||[];wipe([...anh,...gone].filter(i=>!old.includes(i)));clear()};

/* ---------- sao lưu ---------- */
const b64=a=>{const u=new Uint8Array(a);let s='';for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode(...u.subarray(i,i+32768));return btoa(s)};
let pack=null;
const down=f=>{const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=f.name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000)};
const done=()=>{ls.s('bk',Date.now());say();$('b-a').hidden=true;pack=null};
$('b-out').onclick=async()=>{$('b-out').disabled=true;try{const anhs={};for(const v of Object.values(items))for(const i of v.anh||[])if(okId(i)&&!anhs[i]){const a=await store.get(i);if(a)anhs[i]=b64(a)}
  const d=new Date(),p=n=>String(n).padStart(2,'0');pack=new File([JSON.stringify({app:'dien-lanh',v:1,items,anh:anhs})],`nhat-ky-dien-lanh-${d.getFullYear()}${p(d.getMonth()+1)}${p(d.getDate())}.json`,{type:'application/json'});
  // iOS cần một lần chạm mới để mở bảng chia sẻ sau khi đã gom ảnh
  $('b-a').innerHTML=`<b>Đã gom xong ${Object.keys(items).filter(k=>k.startsWith('ca-')).length} ca, ${Object.keys(anhs).length} ảnh (${nf(pack.size/1048576)} MB).</b><p>Trên iPhone chọn “Save to Files” hoặc gửi qua Zalo cho chính mình.</p><button class="p" id="b-go">Lưu hoặc gửi tệp</button>`;$('b-a').hidden=false}
  catch{toast('Chưa gom được dữ liệu, thử lại')}$('b-out').disabled=false};
$('b-a').onclick=async e=>{if(e.target.id!=='b-go'||!pack)return;if(navigator.canShare?.({files:[pack]})&&/iP(hone|ad|od)|Android/.test(navigator.userAgent)){try{await navigator.share({files:[pack]});done()}catch(x){if(x.name!=='AbortError'){down(pack);done()}}}else{down(pack);done()}};
$('b-in').onclick=()=>$('b-f').click();
$('b-f').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;
  try{const o=JSON.parse(await f.text());if(o?.app!=='dien-lanh'||typeof o.items!=='object')throw 0;let n=0;
    for(const[i,s]of Object.entries(o.anh||{}))if(okId(i)&&typeof s==='string'){const b=Uint8Array.from(atob(s),c=>c.charCodeAt(0));if(b[0]===255&&b[1]===216)await store.put(i,new Blob([b]))}
    for(const[k,v]of Object.entries(o.items))if(/^(ca|bai|on)-[\w-]+$|^game2?$/.test(k)&&v&&typeof v==='object'&&!Array.isArray(v)&&(!items[k]||(v.u||0)>(items[k].u||0))){if(v.anh&&!Array.isArray(v.anh))delete v.anh;items[k]=v;n++}
    if(save()){progress();logs();score();cscore();rv=null;review();toast(n?`Đã khôi phục ${n} mục`:'Máy này đã có đủ dữ liệu trong tệp')}}
  catch{toast('Tệp này không phải bản sao lưu của app')}};

/* ---------- khởi động ---------- */
function all(){press($('dev'),'d',dev);document.querySelectorAll('[data-m]').forEach(x=>{if(x.classList.contains('tl'))x.hidden=!x.dataset.m.includes(dev)});rv=null;cycle();showPart(part);view();wizard();lessons();review();errs();calc();photos();if(!edit&&!$('n-ten').value)$('n-loai').value=dev}
const dr=ls.g('draft',{});keepIds.forEach(i=>{if(dr[i])$(i).value=dr[i]});
$('t-gas').value||($('t-gas').value='R32');
document.querySelector('main').addEventListener('input',e=>{if(!e.target.id)return;draft();if(e.target.id==='n-tim')logs();else if(e.target.id==='t-es')errs();else if(e.target.id.startsWith('t-'))calc()});
if(edit&&!items[edit])edit=null;
all();formUI();logs();tab(ls.g('tab','do'));route();view();say();
navigator.storage?.persist?.().catch(()=>{});
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
}
