const won=n=>n.toLocaleString('ko-KR')+'원';
const shade=(h,a)=>{const n=parseInt(h.slice(1),16);let r=n>>16,g=n>>8&255,b=n&255;const f=c=>Math.round(a<0?c*(1+a):c+(255-c)*a);return'#'+[f(r),f(g),f(b)].map(v=>v.toString(16).padStart(2,'0')).join('')};
const draw={
 tote:c=>`<ellipse cx="100" cy="186" rx="72" ry="7" fill="#000" opacity=".18"/><path d="M68 70 Q68 22 100 22 Q132 22 132 70" fill="none" stroke="${shade(c,-.35)}" stroke-width="9"/><path d="M42 70 H158 L170 180 H30 Z" fill="${c}"/><path d="M128 70 H158 L170 180 H136 Z" fill="${shade(c,-.18)}"/><path d="M42 70 H158 L160 84 H40 Z" fill="${shade(c,.18)}"/><path d="M46 92 H154" stroke="${shade(c,.45)}" stroke-width="2.5" stroke-dasharray="6 5"/><rect x="88" y="104" width="24" height="16" rx="3" fill="${shade(c,-.3)}"/>`,
 cross:c=>`<ellipse cx="100" cy="186" rx="60" ry="6" fill="#000" opacity=".18"/><path d="M48 112 Q40 20 100 14 Q160 20 152 112" fill="none" stroke="${shade(c,-.35)}" stroke-width="6"/><rect x="44" y="96" width="112" height="84" rx="20" fill="${c}"/><path d="M120 96 H136 Q156 96 156 116 V160 Q156 180 136 180 H120Z" fill="${shade(c,-.18)}"/><path d="M44 116 Q44 96 64 96 H136 Q156 96 156 116 V138 Q100 150 44 138Z" fill="${shade(c,.15)}"/><path d="M52 132 Q100 142 148 132" fill="none" stroke="${shade(c,.45)}" stroke-width="2" stroke-dasharray="5 4"/><rect x="92" y="134" width="16" height="18" rx="3" fill="#e9c46a"/>`,
 back:c=>`<ellipse cx="100" cy="188" rx="58" ry="6" fill="#000" opacity=".18"/><path d="M84 40 Q100 18 116 40" fill="none" stroke="${shade(c,-.35)}" stroke-width="7"/><rect x="50" y="38" width="100" height="146" rx="32" fill="${c}"/><path d="M118 38 Q150 38 150 70 V152 Q150 184 118 184Z" fill="${shade(c,-.18)}"/><path d="M50 72 Q50 38 84 38 H116 Q150 38 150 72 V84 Q100 98 50 84Z" fill="${shade(c,.16)}"/><rect x="66" y="116" width="68" height="50" rx="12" fill="${shade(c,-.1)}"/><path d="M72 128 H128" stroke="${shade(c,.45)}" stroke-width="2" stroke-dasharray="5 4"/><rect x="94" y="80" width="12" height="22" rx="3" fill="#e9c46a"/>`,
 clutch:c=>`<ellipse cx="100" cy="166" rx="78" ry="6" fill="#000" opacity=".18"/><rect x="24" y="76" width="152" height="86" rx="10" fill="${c}"/><path d="M146 76 H166 Q176 76 176 86 V152 Q176 162 166 162 H146Z" fill="${shade(c,-.18)}"/><path d="M24 84 Q24 76 34 76 H166 Q176 76 176 84 L100 130Z" fill="${shade(c,.15)}"/><path d="M34 84 L100 122 L166 84" fill="none" stroke="${shade(c,.45)}" stroke-width="2" stroke-dasharray="5 4"/><circle cx="100" cy="124" r="6" fill="#e9c46a"/>`
};
const svg=(t,c)=>`<svg viewBox="0 0 200 200" aria-hidden="true">${draw[t](c)}</svg>`;
const types={tote:'토트백',cross:'크로스백',back:'백팩',clutch:'클러치'};
const P=[
 {id:1,name:'데일리 토트',t:'tote',price:189000,L:18,mat:'베지터블 가죽',c:['#c0793a','#3b2a20','#7d8b4a']},
 {id:2,name:'마켓 캔버스 토트',t:'tote',price:69000,L:22,mat:'24수 캔버스 · 가죽 손잡이',c:['#d9c7a5','#2340d8','#ff5a36']},
 {id:3,name:'미니 크로스',t:'cross',price:129000,L:2.5,mat:'베지터블 가죽',c:['#c0793a','#8c2f39','#2f2f33']},
 {id:4,name:'새들 크로스',t:'cross',price:159000,L:5,mat:'베지터블 가죽 · 황동 버클',c:['#9c5a24','#3b2a20','#d9c7a5']},
 {id:5,name:'커뮤터 백팩',t:'back',price:239000,L:20,mat:'왁스 캔버스 · 가죽 덮개',c:['#4a5a3a','#2340d8','#2f2f33']},
 {id:6,name:'롤탑 백팩',t:'back',price:219000,L:24,mat:'방수 캔버스',c:['#2f2f33','#c0793a','#8c2f39']},
 {id:7,name:'엔벨로프 클러치',t:'clutch',price:99000,L:1.5,mat:'베지터블 가죽',c:['#8c2f39','#c0793a','#2f2f33']},
 {id:8,name:'파우치 클러치',t:'clutch',price:59000,L:2,mat:'캔버스 · 가죽 탭',c:['#ff5a36','#d9c7a5','#2340d8']}
];
const fitsFor=L=>L>=20?['15인치 노트북','A4 파일과 도시락','500ml 텀블러 두 개']:L>=10?['13인치 노트북','A4 파일','장우산']:L>=4?['장지갑','태블릿 미니','보조배터리']:L>=2?['휴대폰과 카드지갑','이어폰 케이스','립밤']:['휴대폰','카드지갑','열쇠'];
const pick={};P.forEach(p=>pick[p.id]=0);
let filter='all',cart=[];
try{cart=JSON.parse(localStorage.getItem('dandan-cart')||'[]')}catch(e){}

const scene=document.getElementById('scene');
const drawScene=()=>{const W=scene.clientWidth,H=scene.clientHeight;if(!W)return;
 const n=W<520?3:4,shelfY=H-26,size=Math.min(H-40,(W-40)/n*1.05),gap=(W-n*size)/(n+1);
 const list=[['tote','#c0793a',189000],['cross','#8c2f39',129000],['back','#4a5a3a',239000],['clutch','#ff5a36',59000]].slice(0,n);
 let s=`<rect x="0" y="${shelfY}" width="${W}" height="26" fill="#6b3d1c"/><rect x="0" y="${shelfY}" width="${W}" height="5" fill="#b9773f"/>`;
 list.forEach(([t,c,pr],i)=>{const x=gap+i*(size+gap),y=shelfY-size;
  s+=`<svg x="${x}" y="${y+4}" width="${size}" height="${size}" viewBox="0 0 200 200">${draw[t](c)}</svg>`;
  if(i%2===0){const tx=x+size*.78,ty=y+size*.35;s+=`<g class="tag" style="transform-origin:${tx}px ${ty}px"><line x1="${tx}" y1="${ty}" x2="${tx}" y2="${ty+20}" stroke="#fff" stroke-width="1.5"/><rect x="${tx-34}" y="${ty+20}" width="68" height="28" rx="5" fill="#fff"/><text x="${tx}" y="${ty+39}" text-anchor="middle" font-size="13" font-weight="700" fill="#17181c">${(pr/10000).toFixed(1).replace('.0','')}만원</text></g>`}
 });
 scene.innerHTML=s};
const roScene=new ResizeObserver(drawScene);roScene.observe(scene);

const fl=document.getElementById('filters');
fl.innerHTML=[['all','전체'],...Object.entries(types)].map(([k,v])=>`<button data-f="${k}" aria-pressed="${k===filter}">${v}</button>`).join('');
fl.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;filter=b.dataset.f;fl.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));renderGrid()});

const grid=document.getElementById('grid');
const renderGrid=()=>{grid.innerHTML=P.filter(p=>filter==='all'||p.t===filter).map(p=>`<article class="card">
 <div class="pic" id="pic${p.id}">${svg(p.t,p.c[pick[p.id]])}</div>
 <h3>${p.name}</h3><div class="meta">${types[p.t]} · ${p.mat} · ${p.L}L</div>
 <div class="row"><span class="price">${won(p.price)}</span><div class="sw" role="group" aria-label="색상">${p.c.map((c,i)=>`<button style="background:${c}" data-p="${p.id}" data-i="${i}" aria-pressed="${i===pick[p.id]}" aria-label="색상 ${i+1}"></button>`).join('')}</div></div>
 <button class="add" data-add="${p.id}">장바구니 담기</button></article>`).join('')};
grid.addEventListener('click',e=>{const s=e.target.closest('[data-p]'),a=e.target.closest('[data-add]');
 if(s){const p=P.find(x=>x.id==s.dataset.p);pick[p.id]=+s.dataset.i;document.getElementById('pic'+p.id).innerHTML=svg(p.t,p.c[pick[p.id]]);s.parentNode.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b===s))}
 if(a){const p=P.find(x=>x.id==a.dataset.add);cart.push({id:p.id,c:pick[p.id]});a.textContent='담았어요 ✓';setTimeout(()=>a.textContent='장바구니 담기',1200);renderCart()}});

const bars=document.getElementById('bars'),fits=document.getElementById('fits');
const max=Math.max(...P.map(p=>p.L));
const sorted=[...P].sort((a,b)=>b.L-a.L);
const showFits=id=>{const p=P.find(x=>x.id==id);bars.querySelectorAll('.bar').forEach(b=>b.classList.toggle('on',b.dataset.id==id));fits.innerHTML=`<li><b>${p.name} (${p.L}L)</b></li>`+fitsFor(p.L).map(f=>`<li>${f}</li>`).join('')};
bars.innerHTML=sorted.map(p=>`<div class="bar" data-id="${p.id}" role="button" tabindex="0"><span>${p.name}</span><i style="width:${p.L/max*100}%"></i><em>${p.L}L</em></div>`).join('');
bars.addEventListener('click',e=>{const b=e.target.closest('.bar');if(b)showFits(b.dataset.id)});
bars.addEventListener('keydown',e=>{const b=e.target.closest('.bar');if(b&&(e.key==='Enter'||e.key===' ')){e.preventDefault();showFits(b.dataset.id)}});
showFits(5);

const drawer=document.getElementById('drawer'),items=document.getElementById('items');
const renderCart=()=>{try{localStorage.setItem('dandan-cart',JSON.stringify(cart))}catch(e){}
 document.getElementById('cnt').textContent=cart.length;
 const total=cart.reduce((s,x)=>s+P.find(p=>p.id===x.id).price,0);
 items.innerHTML=cart.length?cart.map((x,i)=>{const p=P.find(q=>q.id===x.id);return`<li><span style="display:flex;align-items:center;gap:10px"><span style="width:14px;height:14px;border-radius:50%;background:${p.c[x.c]};flex:none"></span>${p.name}</span><span style="display:flex;align-items:center;gap:8px"><b style="white-space:nowrap">${won(p.price)}</b><button data-rm="${i}" aria-label="빼기">✕</button></span></li>`}).join(''):'<li style="color:var(--soft)">아직 담은 가방이 없어요.</li>';
 document.getElementById('sum').textContent=won(total);
 document.getElementById('ship').textContent=total===0?'':total>=50000?'무료 배송 대상입니다.':`${won(50000-total)} 더 담으면 무료 배송`;
 document.getElementById('cmsg').textContent=''};
items.addEventListener('click',e=>{const b=e.target.closest('[data-rm]');if(b){cart.splice(+b.dataset.rm,1);renderCart()}});
document.getElementById('cartOpen').addEventListener('click',()=>drawer.classList.add('open'));
document.getElementById('cartClose').addEventListener('click',()=>drawer.classList.remove('open'));
document.addEventListener('keydown',e=>{if(e.key==='Escape')drawer.classList.remove('open')});
document.getElementById('checkout').addEventListener('click',()=>{document.getElementById('cmsg').textContent=cart.length?'예시 페이지라 실제 결제는 연결되어 있지 않습니다.':'먼저 가방을 담아 주세요.'});

document.getElementById('join').addEventListener('submit',e=>{e.preventDefault();const v=document.getElementById('email').value.trim(),m=document.getElementById('msg');
 m.textContent=/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)?'확인됐어요. 예시 페이지라 실제로 등록되지는 않습니다.':'이메일 주소를 다시 확인해 주세요.'});

renderGrid();renderCart();
