(function(){
  const D=window.NORM_DATA,$=s=>document.querySelector(s);
  const items=D.products.filter(p=>p.visible!==false);
  const by=Object.fromEntries(items.map(p=>[p.id,p]));
  const imgs=p=>Array.from({length:p.n},(_,i)=>`assets/p/${p.id}_${i+1}.jpg`);
  const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
  ['#shopTop','#shopHow'].forEach(s=>$(s).href=D.shopUrl);

  /* 首頁輪播 */
  const sl=$('#slides'),slides=[...sl.children],hd=$('#hdots');
  hd.innerHTML=slides.map((_,i)=>`<button role="tab" aria-label="第 ${i+1} 張"${i?'':' class="on"'}></button>`).join('');
  const dots=[...hd.children];let cur=0,timer;
  const go=i=>sl.scrollTo({left:i*sl.clientWidth,behavior:reduce?'auto':'smooth'});
  dots.forEach((d,i)=>d.addEventListener('click',()=>{go(i);restart()}));
  sl.addEventListener('scroll',()=>{cur=Math.round(sl.scrollLeft/sl.clientWidth);dots.forEach((d,j)=>d.classList.toggle('on',j===cur))},{passive:true});
  function restart(){clearInterval(timer);if(reduce)return;timer=setInterval(()=>go((cur+1)%slides.length),6500)}
  ['pointerdown','touchstart','focusin','wheel'].forEach(e=>sl.addEventListener(e,()=>clearInterval(timer),{passive:true}));
  sl.addEventListener('pointerleave',restart);restart();

  const hp=$('#hprev'),hn=$('#hnext');
  hp.addEventListener('click',()=>{go((cur-1+slides.length)%slides.length);restart()});
  hn.addEventListener('click',()=>{go((cur+1)%slides.length);restart()});

  /* 商品架 */
  const track=$('#track'),rail=$('#rail'),pop=$('#pop'),popx=$('#popx');
  const touch=matchMedia('(hover:none)').matches;
  const hanger='<svg class="hg" viewBox="0 0 120 64" aria-hidden="true"><path d="M60 26V17a7 7 0 1 1 7 7" fill="none" stroke="#101010" stroke-width="2.4" stroke-linecap="round"/><path d="M60 26 10 52h100Z" fill="none" stroke="#101010" stroke-width="2.4" stroke-linejoin="round"/><rect x="44" y="48" width="9" height="14" rx="2" fill="#101010"/><rect x="67" y="48" width="9" height="14" rx="2" fill="#101010"/></svg>';
  track.innerHTML=items.map(p=>`
    <a class="hang" data-id="${p.id}" href="${p.shopee}" target="_blank" rel="noopener" aria-label="${p.brand} ${p.name}">
      ${hanger}
      <img class="case" src="assets/cut/${p.id}.webp" alt="" loading="lazy" draggable="false">
      <b>${p.brand}</b>
    </a>`).join('');

  let hideT,showT,curHang=null;
  function hidePop(){clearTimeout(showT);pop.hidden=true;popx.hidden=true;if(curHang)curHang.classList.remove('on');curHang=null}
  function showPop(el){
    const p=by[el.dataset.id];clearTimeout(hideT);
    if(curHang&&curHang!==el)curHang.classList.remove('on');
    curHang=el;el.classList.add('on');
    pop.href=p.shopee;
    pop.innerHTML=`<span class="pb">${p.brand}</span><strong>${p.name}</strong>
      <span class="pl"><i>適用</i>${p.options}</span><span class="pl"><i>特色</i>${p.points.join('、')}</span>
      <span class="pgo">到蝦皮看詳情</span>`;
    pop.hidden=false;
    if(touch){pop.classList.add('sheet');popx.hidden=false;popx.style.bottom=(12+pop.offsetHeight-16)+'px';return}
    pop.classList.remove('sheet');
    const r=el.getBoundingClientRect(),w=pop.offsetWidth,h=pop.offsetHeight;
    let left=Math.min(Math.max(12,r.left+r.width/2-w/2),innerWidth-w-12);
    let top=r.bottom+4;if(top+h>innerHeight-8)top=Math.max(8,r.top-h-6);
    pop.style.left=left+'px';pop.style.top=top+'px';
  }
  const later=()=>{hideT=setTimeout(hidePop,180)};
  if(!touch){
    track.addEventListener('pointerover',e=>{const el=e.target.closest('.hang');if(!el||drag.moved)return;clearTimeout(hideT);clearTimeout(showT);showT=setTimeout(()=>showPop(el),120)});
    track.addEventListener('pointerout',e=>{if(e.target.closest('.hang'))later()});
    pop.addEventListener('pointerenter',()=>clearTimeout(hideT));pop.addEventListener('pointerleave',later);
  }else{
    track.addEventListener('click',e=>{const el=e.target.closest('.hang');if(!el)return;e.preventDefault();showPop(el)});
    popx.addEventListener('click',hidePop);
    document.addEventListener('pointerdown',e=>{if(!pop.hidden&&!e.target.closest('#pop,#popx,.hang'))hidePop()});
  }
  addEventListener('scroll',()=>{if(!touch)hidePop()},{passive:true});
  rail.addEventListener('scroll',()=>{if(!touch)hidePop()},{passive:true});

  /* 滑鼠拖動 */
  const drag={on:false,x:0,l:0,moved:false};
  rail.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')return;drag.on=true;drag.moved=false;drag.x=e.clientX;drag.l=rail.scrollLeft;rail.classList.add('grab')});
  addEventListener('pointermove',e=>{if(!drag.on)return;const dx=e.clientX-drag.x;if(Math.abs(dx)>5){drag.moved=true;hidePop()}if(drag.moved)rail.scrollLeft=drag.l-dx});
  addEventListener('pointerup',()=>{if(!drag.on)return;drag.on=false;rail.classList.remove('grab');setTimeout(()=>drag.moved=false,0)});
  track.addEventListener('click',e=>{if(drag.moved)e.preventDefault()},true);
  const step=d=>rail.scrollBy({left:d*rail.clientWidth*.7,behavior:reduce?'auto':'smooth'});
  $('#rprev').addEventListener('click',()=>step(-1));$('#rnext').addEventListener('click',()=>step(1));

  /* 首頁按鈕：捲到商品架並標出那一款 */
  document.querySelectorAll('[data-go]').forEach(a=>a.addEventListener('click',e=>{
    e.preventDefault();$('#shelf').scrollIntoView({behavior:reduce?'auto':'smooth'});
    const el=track.querySelector(`[data-id="${a.dataset.go}"]`);if(!el)return;
    setTimeout(()=>{rail.scrollTo({left:el.offsetLeft-(rail.clientWidth-el.offsetWidth)/2,behavior:reduce?'auto':'smooth'});
      if(touch)setTimeout(()=>showPop(el),500);else{el.classList.add('on');setTimeout(()=>el.classList.remove('on'),2400)}},reduce?0:400);
  }));
})();
