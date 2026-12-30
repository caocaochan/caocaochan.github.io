const $=q=>document.querySelector(q),$$=q=>[...document.querySelectorAll(q)],calm=matchMedia("(prefers-reduced-motion:reduce)").matches,cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
$("#city").innerHTML=city(false);$("#city2").innerHTML=city(true);
const G=$$("#city .g").map(e=>({e,o:+e.dataset.o,on:e.getAttribute("fill"),off:e.dataset.off,s:1}));
// sky, stars, moon
const hex=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16)),mix=(a,b,t)=>"rgb("+a.map((v,i)=>Math.round(v+(b[i]-v)*t))+")";
let K=[],V=0;const kept=$("#kept"),L=[["夜","yè, night",()=>innerHeight*.75],["里","lǐ, in",()=>innerHeight*1.15]],M={书:"shū, book",灯:"dēng, lamp",读:"dú, to read",你:"nǐ, you",里:"lǐ, in",下:"xià, under",在:"zài, at"};
$$("[data-learn]").forEach(s=>[...s.dataset.learn].forEach((c,i)=>L.push([c,M[c],()=>s.offsetTop-innerHeight*(i?.12:.45)])));
[..."夜里你在灯下读书"].forEach(c=>{const l=document.createElement("li");l.dataset.c=c;l.lang="zh";l.ariaHidden="true";kept.append(l)});
function stars(){const c=$("#stars"),d=Math.min(2,devicePixelRatio);c.width=innerWidth*d;c.height=innerHeight*d;const x=c.getContext("2d");let s=9;const r=()=>(s=s*16807%2147483647)/2147483647;for(let i=0;i<innerWidth*innerHeight/5200;i++){x.globalAlpha=.2+r()*.7;x.fillStyle="#fff";const z=(.4+r()*r()*1.5)*d;x.beginPath();x.arc(r()*c.width,r()*r()*c.height,z,0,7);x.fill()}}
function layout(){V=innerHeight;K=[];$$("[data-sky]").forEach(e=>{const[a,b]=e.dataset.sky.split(",").map(hex),y=e.offsetTop,h=e.offsetHeight;if(e.id=="scene"){K.push([0,a,b],[V*.25,a,b],[V*1.05,hex("#0b0e2c"),hex("#3a2f62")])}else if(e.className=="gap"){K.push([y+h*.35-V*.5,a,b])}else{K.push([y-V*.15,a,b],[Math.max(y-V*.15,y+h-V*.95),a,b])}});stars();tick()}
function tick(){const y=scrollY;let i=0;while(i<K.length-2&&y>K[i+1][0])i++;const p=K[i],q=K[i+1],t=cl((y-p[0])/Math.max(1,q[0]-p[0])),st=$("#sky").style;st.setProperty("--a",mix(p[1],q[1],t));st.setProperty("--b",mix(p[2],q[2],t));
const gap=$(".gap").offsetTop-V*.5;$("#stars").style.opacity=cl((y-V*.3)/(V*.8))*cl((gap-y)/(V*.7));document.body.classList.toggle("morning",y>gap+V*.12);
const mo=$("#moon").style,fin=$(".last").offsetTop,one=cl((y-V*.5)/(V*.5))*cl((V*2.1-y)/(V*.5)),two=cl((y-fin+V*.5)/(V*.4))*cl((gap-y)/(V*.5)),nar=innerWidth<861;mo.opacity=Math.max(one,two);mo.transform=two>one?`translate(${innerWidth*.8}px,${V*.13}px)`:`translate(${innerWidth*(nar?.74:.44)}px,${V*((nar?.13:.12)+.3*(1-cl((y-V*.5)/(V*.8))))}px)`;
const e=y/V;$("#o1").style.opacity=1-cl((e-.2)/.3);$("#o1").style.visibility=e>.5?"hidden":"visible";$("#o2").style.opacity=cl((e-.62)/.3);$("#o2").style.visibility=e>.62?"visible":"hidden";
G.forEach(g=>{const on=g.o>cl((e-.08)/.85);if(on!=g.s){g.s=on;g.e.setAttribute("fill",on?g.on:g.off)}});
L.forEach(([c,m,f])=>{const l=kept.querySelector(`[data-c="${c}"]`),has=y>f();if(l.classList.contains("has")!=has){l.classList.toggle("has",has);$$(`[data-add="${c}"]`).forEach(e=>e.classList.toggle("in",has));l.textContent=has?c:"";l.title=has?m:"";l.ariaHidden=has?null:"true"}})}
addEventListener("scroll",()=>requestAnimationFrame(tick),{passive:true});addEventListener("resize",layout);
// keep word tooltips on the screen
["pointerover","focusin"].forEach(n=>addEventListener(n,e=>{const w=e.target.closest?.(".w");if(!w)return;const r=w.getBoundingClientRect(),h=parseFloat(getComputedStyle(w,"::after").width)/2+(getComputedStyle(w,"::after").boxSizing=="border-box"?0:11),c=r.left+r.width/2,m=document.documentElement.clientWidth-8;w.style.setProperty("--dx",(c-h<8?8-c+h:c+h>m?m-c-h:0)+"px")}));
// shelf: books and numbers from the test library
const B=[["小猫的雨天",99.2,"31 min","Easy","#3f7f88",7],["The Lantern Keeper",93.7,"1 h 5 min","Challenging","#a8702a",9],["夜半萤火",90.2,"1 h 28 min","Challenging","#4a46a8",11],["山中信使",89.4,"1 h 44 min","Hard","#b85f35",12],["雨巷茶馆",86.8,"1 h 38 min","Hard","#3f7a56",12],["月夜の図書館",83.4,"1 h 10 min","Hard","#31407f",10],["달빛 서점",76.1,"47 min","Very hard","#74559f",8],["长安灯市",57.5,"2 h 34 min","Very hard","#a33d33",16]],H=[78,92,86,97,82,90,76,100];
B.forEach((b,i)=>{const e=document.createElement("button");e.className="sp";e.style.cssText=`--k:${b[1]}%;--c:${b[4]};--t:${b[5]};--h:${H[i]}%`;e.setAttribute("aria-label",`${b[0]}, ${b[1]}% known`);e.innerHTML=`<span>${b[0]}</span>`;const f=()=>{$$(".sp").forEach(s=>s.setAttribute("aria-pressed",s==e));$("#about").innerHTML=`<b>${b[0]}</b><i>${b[1]}% known</i><span>${b[3]}</span><span>${b[2]} at your speed</span>`};e.onmouseenter=e.onfocus=e.onclick=f;$("#shelf").append(e);if(i==2)f()});
// lamp
const P=[["渡口","dùkǒu","ferry landing"],["的","de","’s"],["船","chuán","boat"],["早就","zǎojiù","long ago"],["不","bù","not"],["开","kāi","run"],["了","le","any more"],["，"],["木板","mùbǎn","planks"],["上","shàng","on"],["长满","zhǎngmǎn","overgrown"],["了","le","now"],["青苔","qīngtái","moss"],["。"],["只有","zhǐyǒu","only"],["一只","yì zhī","one"],["猫","māo","cat"],["还","hái","still"],["守","shǒu","keeps watch"],["在","zài","at"],["那里","nàlǐ","there"],["，"],["好像","hǎoxiàng","as if"],["在","zài","is"],["等","děng","waiting for"],["什么人","shénme rén","someone"],["。"]];
P.forEach(w=>{const s=document.createElement("span");s.innerHTML=`<small>${w[1]||"&nbsp;"}</small>${w[0]}<small lang="en">${w[2]||"&nbsp;"}</small>`;if(w[1]||!$("#page").lastChild){const d=document.createElement("i");d.append(s);$("#page").append(d)}else $("#page").lastChild.append(s)});
// Under a mouse or finger the light is exactly there; left alone, it wanders over the page.
const pg=$$("#page span"),st=$("#lamp"),gl=$("#glow"),lit=pg.map(()=>-1);let hand=0,since=0,mouse=false,px=0,py=0,gx=0,gy=0,was=0,at0=[],box=null;
function words(){const r=st.getBoundingClientRect(),b=$("#page").getBoundingClientRect();box={x:b.left-r.left,y:b.top-r.top,w:b.width,h:b.height};at0=pg.map(s=>{const q=s.getBoundingClientRect();return[q.left+q.width/2-r.left,q.top+q.height/2-r.top]})}
new ResizeObserver(words).observe(st);new ResizeObserver(words).observe($("#page"));document.fonts.ready.then(words);
["pointerdown","pointermove"].forEach(n=>st.addEventListener(n,e=>{const t=performance.now();if(!hand||(!mouse&&t-hand>5000)){since=t;words()}hand=t;mouse=e.pointerType=="mouse";px=e.clientX;py=e.clientY}));st.addEventListener("pointerleave",()=>{if(mouse)hand=0});
function lamp(t){const r=st.getBoundingClientRect();if(box&&r.bottom>0&&r.top<innerHeight){const held=hand&&(mouse||t-hand<5000),dt=Math.min(100,t-was);let tx,ty,k;
if(held){tx=px-r.left;ty=py-r.top;k=t-since>120?1:1-Math.exp(-dt/25)}else{const u=calm?1.2:t/2600;tx=box.x+box.w*(.5+.38*Math.sin(u));ty=box.y+box.h*(.5+.3*Math.sin(u*.63));k=1-Math.exp(-dt/110)}
gx+=(tx-gx)*k;gy+=(ty-gy)*k;gl.style.transform=`translate(${gx}px,${gy}px)`;const R=Math.max(150,Math.min(330,innerWidth*.2));
at0.forEach(([x,y],i)=>{const n=Math.round(cl(1.45-Math.hypot(x-gx,(y-gy)*1.25)/R*1.2)*50)/50;if(n!=lit[i]){lit[i]=n;pg[i].style.setProperty("--n",n)}})}was=t;requestAnimationFrame(lamp)}requestAnimationFrame(lamp);
// read aloud
const S=["只有","一只","猫","还","守在","那里，","好像","在等","什么人。"];S.forEach(w=>{const s=document.createElement("span");s.textContent=w;$("#line").append(s)});
// each word lights up when the recording reaches it (seconds into read-to-me.mp3)
const at=[.08,.5,.84,1.04,1.2,1.6,2.57,2.96,3.26],end=3.86,voice=$("#voice"),label=$("#play span");let run=0,reading=false;
function rest(){run++;reading=false;label.textContent="Read it to me"}
$("#play").onclick=()=>{const a=$$("#line span");if(reading){rest();voice.pause();a.forEach(s=>s.className="");return}
const me=++run,t0=performance.now();let silent=false;reading=true;label.textContent="Stop";voice.currentTime=0;voice.play().catch(()=>{silent=true});
(function go(){if(me!=run)return;const t=silent?(performance.now()-t0)/1000:voice.currentTime;a.forEach((s,i)=>{const c=t>=(at[i+1]??end)?"done":t>=at[i]?"on":"";if(s.className!=c)s.className=c});
if(t>=end)rest();else setTimeout(go,30)})()};
// your turn
$("#chk").onclick=()=>{$("#ans").innerHTML="<p>“It’s night, and you’re reading under the lamp.”</p><p style='color:#d3e2ee;font-size:.78em'>You knew every word, so it was easy. That’s all 夜⁠读 does: it keeps finding you the next page like this one.</p>"};
layout();document.fonts.ready.then(layout);addEventListener("load",layout);
