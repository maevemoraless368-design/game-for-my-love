/* ====== UBAH DI SINI ====== */
const CFG={
  nama:"Cassian",
  musik:"love.mp3",            // taruh file lagu di folder yang sama
  surat:[
    "Well, looks like my little game has come to an end, thank you for playing with me, baby.",
    "I hope you had fun and enjoyed every little part of it. I know it was just a simple game, but I put some thought and effort into making it, so having you take the time to play it means a lot to me.",
    "I hope it brought a little smile to your face, because making something special for you is always worth the effort. Thank you for being such a lovely part of this little creation."
  ],
   foto:"foto.jpeg",              // foto di akhir, taruh di folder yang sama
   caption:"free kiss",
  penutup:"Until my next surprise, my love. ♡"
};
/* ========================== */
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const rnd=(a,b)=>a+Math.random()*(b-a);
let cur=0,tick=null,timer=null;
function show(n){cur=n;$$('.scr').forEach((e,i)=>e.classList.toggle('on',i===n));
  document.body.classList.toggle('blue',n>=1&&n<=4);clearInterval(timer);tick=null;
  [null,g1,g2,g3,g4,g5][n]&&[null,g1,g2,g3,g4,g5][n]();}
(function raf(t){tick&&tick(t);requestAnimationFrame(raf)})();
$('#hi').textContent='Hi, '+CFG.nama+'!';

/* musik */
const au=$('#au'),mus=$('#mus');au.src=CFG.musik;
mus.onclick=()=>{au.paused?au.play():au.pause()};
au.onplay=()=>mus.textContent='🎵';au.onpause=()=>mus.textContent='🔇';
$('#go').onclick=()=>{au.play().catch(()=>{});mus.style.display='block';show(1)};

/* GAME 1: tembak hati */
function g1(){
  const st=$('#st1'),T=14;let n=0,hs=[],shots=[];st.innerHTML='';
  const W=()=>st.clientWidth,H=()=>st.clientHeight;
  $('#p1').textContent='🏹 Hati yang kena: 0 / '+T;
  for(let i=0;i<T;i++){const e=document.createElement('span');e.className='hrt';e.textContent=['💙','🤍','🩵','🤍'][i%4];st.appendChild(e);
    hs.push({e,x:rnd(20,W()-50),y:rnd(110,H()*.6),vx:rnd(-1.1,1.1)||.6,vy:rnd(-.9,.9)||.5,on:1})}
  st.onpointerdown=ev=>{const r=st.getBoundingClientRect(),e=document.createElement('span');e.className='shot';e.textContent='🏹';st.appendChild(e);
    const x1=ev.clientX-r.left,y1=ev.clientY-r.top,x0=W()/2,y0=H()-30;
    shots.push({e,x0,y0,x1,y1,t:0,a:Math.atan2(x1-x0,-(y1-y0))})};
  tick=()=>{
    hs.forEach(h=>{if(!h.on)return;h.x+=h.vx;h.y+=h.vy;
      if(h.x<0||h.x>W()-36)h.vx*=-1;if(h.y<90||h.y>H()-80)h.vy*=-1;
      h.e.style.transform=`translate(${h.x}px,${h.y}px)`});
    shots=shots.filter(s=>{s.t+=.06;const k=Math.min(s.t,1);
      const x=s.x0+(s.x1-s.x0)*k,y=s.y0+(s.y1-s.y0)*k;s.e.style.transform=`translate(${x}px,${y}px) rotate(${s.a-Math.PI/4}rad)`;
      if(k<1)return true;
      hs.forEach(h=>{if(h.on&&Math.hypot(h.x+17-s.x1,h.y+17-s.y1)<38){h.on=0;h.e.classList.add('pop');n++;
        $('#p1').textContent='🏹 Hati yang kena: '+n+' / '+T;
        if(n===T){tick=null;setTimeout(()=>show(2),900)}}});
      s.e.remove();return false});
  };
}

/* GAME 2: kartu buah */
function g2(){
  const g=$('#grid2'),F=['🍌','🍉','🍍','🍓','🥝','🍒','🍇','🍎'];
  let deck=[...F,...F].sort(()=>Math.random()-.5),op=[],ok=0,tm=60,lock=false;g.innerHTML='';
  const upd=()=>$('#p2').textContent='⏳ Waktu: '+tm+'s  |  🍓 Cocok: '+ok+' / 8';upd();
  deck.forEach(f=>{const c=document.createElement('div');c.className='card';c.dataset.f=f;
    c.innerHTML='<span class="b">♥</span><span class="f">'+f+'</span>';
    c.onclick=()=>{if(lock||c.classList.contains('open')||c.classList.contains('done'))return;
      c.classList.add('open');op.push(c);
      if(op.length===2){lock=true;const[a,b]=op;
        setTimeout(()=>{if(a.dataset.f===b.dataset.f){a.className=b.className='card done';ok++;upd();
            if(ok===8){clearInterval(timer);setTimeout(()=>show(3),700)}}
          else{a.classList.remove('open');b.classList.remove('open')}
          op=[];lock=false},600)}};
    g.appendChild(c)});
  timer=setInterval(()=>{tm--;upd();if(tm<=0){clearInterval(timer);lose(g2)}},1000);
}

/* POPUP NEXT GAME */
function nextGame(n){
  $('#nxt').classList.add('on');
  $('#nextbtn').onclick=()=>{$('#nxt').classList.remove('on');show(n)};
}

/* POPUP KALAH */
function lose(retry,msg){
  $('#lose p').innerHTML=msg||"Time's up darling.<br>Don't worry, you still have my heart 💙";
  $('#lose').classList.add('on');
  $('#retry').onclick=()=>{$('#lose').classList.remove('on');retry()};
}

/* GAME 3: tangkap hati (3 nyawa, berlian bikin nyawa berkurang) */
function g3(){
  const st=$('#st3'),b=$('#bask'),T=15;let n=0,hs=[],last=0,lives=3,bx=st.clientWidth/2;
  st.querySelectorAll('.hrt').forEach(e=>e.remove());
  let L=$('#lives');if(!L){L=document.createElement('div');L.id='lives';$('#s3').appendChild(L)}
  const draw=()=>{L.textContent='💙'.repeat(lives)+'🖤'.repeat(3-lives)};draw();
  $('#p3').textContent='🧺 Tangkapan: 0 / '+T;b.style.left=bx+'px';
  const mv=ev=>{bx=Math.max(30,Math.min(st.clientWidth-30,ev.clientX));b.style.left=bx+'px'};
  st.onpointerdown=st.onpointermove=mv;
  tick=t=>{
    if(t-last>650){last=t;const em=['💙','🩵','💎'][Math.random()*3|0],e=document.createElement('span');e.className='hrt';e.textContent=em;st.appendChild(e);
      hs.push({e,x:rnd(20,st.clientWidth-40),y:-40,v:rnd(2,3.6),d:em==='💎'})}
    const by=st.clientHeight-60;
    hs=hs.filter(h=>{h.y+=h.v;h.e.style.transform=`translate(${h.x}px,${h.y}px)`;
      if(h.y>by&&h.y<by+40&&Math.abs(h.x+17-bx)<46){h.e.remove();
        if(h.d){lives--;draw();L.classList.remove('hit');void L.offsetWidth;L.classList.add('hit');
          if(lives<=0){tick=null;setTimeout(()=>lose(g3,"Oops, too many diamonds, darling.<br>Don't worry, you still have my heart 💙"),300)}
          return false}
        n++;$('#p3').textContent='🧺 Tangkapan: '+n+' / '+T;
        if(n===T){tick=null;setTimeout(()=>nextGame(4),800)}return false}
      if(h.y>st.clientHeight){h.e.remove();return false}return true});
  };
}

/* GAME 4: cari kata */
const WORDS=['HANDSOME','LOVE','FOREVER','HAPPINESS','MINE','CUTE','EVERYTHING'];
function g4(){
  $('#q').innerHTML='“I just want you to know that because you are the most <b data-w="HANDSOME">HANDSOME</b> person I ever met, I want to give all my <b data-w="LOVE">LOVE</b> to you. I really hope this lasts <b data-w="FOREVER">FOREVER</b>, because you bring so much <b data-w="HAPPINESS">HAPPINESS</b> into my life. I\'m so glad you are <b data-w="MINE">MINE</b>, you <b data-w="CUTE">CUTE</b> little human. Truly, you mean <b data-w="EVERYTHING">EVERYTHING</b> to me.”<small>(Drag/usap huruf di bawah untuk mencari kata di atas!)</small>';
  const N=10,G=Array.from({length:N},()=>Array(N).fill(''));
  const put=(w,r,c,dr,dc)=>[...w].forEach((ch,i)=>G[r+dr*i][c+dc*i]=ch);
  put('FOREVER',0,1,0,1);put('EVERYTHING',0,0,1,1);put('HAPPINESS',0,9,1,0);put('MINE',6,8,1,0);put('CUTE',6,0,1,0);put('LOVE',9,2,0,1);put('HANDSOME',0,9,1,-1);
  let s=7;const R=()=>(s=s*16807%2147483647)/2147483647,A='ABDFGHJKMNPQRSTUWXYZ';
  const ws=$('#ws');ws.innerHTML='';const cells=[];
  for(let r=0;r<N;r++)for(let c=0;c<N;c++){const i=document.createElement('i');i.textContent=G[r][c]||A[R()*A.length|0];i.dataset.r=r;i.dataset.c=c;ws.appendChild(i);cells.push(i)}
  let st=null,path=[],found=new Set();
  const at=ev=>{const e=document.elementFromPoint(ev.clientX,ev.clientY);return e&&e.parentNode===ws?e:null};
  const line=(a,b)=>{const dr=+b.dataset.r-+a.dataset.r,dc=+b.dataset.c-+a.dataset.c,n=Math.max(Math.abs(dr),Math.abs(dc));
    if(dr&&dc&&Math.abs(dr)!==Math.abs(dc))return null;if(!n)return[a];
    return Array.from({length:n+1},(_,k)=>cells[(+a.dataset.r+Math.sign(dr)*k)*N+(+a.dataset.c+Math.sign(dc)*k)])};
  const clr=()=>cells.forEach(c=>c.classList.remove('sel'));
  ws.onpointerdown=ev=>{const e=at(ev);if(!e)return;st=e;path=[e];clr();e.classList.add('sel');ws.setPointerCapture(ev.pointerId)};
  ws.onpointermove=ev=>{if(!st)return;const e=at(ev);if(!e)return;const p=line(st,e);if(p){path=p;clr();p.forEach(c=>c.classList.add('sel'))}};
  ws.onpointerup=()=>{if(!st)return;const t=path.map(c=>c.textContent).join(''),w=WORDS.find(x=>x===t||x===[...t].reverse().join(''));
    clr();if(w&&!found.has(w)){found.add(w);path.forEach(c=>c.classList.add('fd'));
      $$('#q b[data-w="'+w+'"]').forEach(b=>b.classList.add('ok'));
      if(found.size===WORDS.length)setTimeout(()=>show(5),900)}
    st=null;path=[]};
}

/* SURAT */
function g5(){
  $('#let').innerHTML='<h2>Dear '+CFG.nama+',</h2>'+CFG.surat.map(p=>'<p>'+p+'</p>').join('')+'<p><em>'+CFG.penutup+'</em></p>'
    +'<figure class="polaroid"><img src="'+CFG.foto+'" alt="" onerror="this.parentNode.style.display=\'none\'"><figcaption>'+CFG.caption+'</figcaption></figure>'
    +'<div style="text-align:center"><button class="btn" id="re">↻ Play Again</button></div>';
  $('#re').onclick=()=>show(0);
}