const $=q=>document.querySelector(q),$$=q=>[...document.querySelectorAll(q)];$("#city2").innerHTML=city(true);
const en=$$(".en"),ra=$$(".rail a:not(.edition)"),ink=$(".rail .edition"),q=$("#q"),r=$("#r"),all=r.textContent,plain=s=>s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f\u2060]/g,"").replace(/[’']/g,"");
// which word is on screen
function now(){let k=en.findIndex(e=>!e.hidden);en.forEach((e,i)=>{if(!e.hidden&&e.getBoundingClientRect().top<innerHeight*.45)k=i});if($("#ereader").offsetHeight&&$("#ereader").getBoundingClientRect().top<innerHeight*.45)k=en.length;[...ra,ink].forEach((a,i)=>{a.classList.toggle("on",i==k);i==k?a.setAttribute("aria-current","true"):a.removeAttribute("aria-current")})}
addEventListener("scroll",now,{passive:true});addEventListener("resize",now);
// look something up
const S=en.map(e=>({e,h:plain(e.querySelector(".hw h2").textContent+" "+e.querySelector(".py").textContent),l:[...e.querySelectorAll("li")].map((li,i)=>(li.style.counterSet="s "+(i+1),{li,t:plain(li.textContent+" "+li.dataset.k)}))}));
// Latin words match from their beginning, other scripts anywhere
const hit=(t,x)=>/^[a-z0-9]/.test(x)?(" "+t.replace(/[^a-z0-9.]+/g," ")).includes(" "+x):t.includes(x);
function look(){const w=plain(q.value).split(/\s+/).filter(Boolean);let n=0,m=0;document.body.classList.toggle("look",!!w.length);S.forEach((s,i)=>{const head=w.length&&w.every(x=>s.h.split(/[\s,;]+/).includes(x));let c=0;s.l.forEach(o=>{const ok=!w.length||head||w.every(x=>hit(o.t,x));o.li.hidden=!ok;c+=ok});s.e.hidden=!c;ra[i].classList.toggle("off",!c);n+=c;m+=c>0});ink.classList.toggle("off",!!w.length);$("#none").hidden=n>0;r.textContent=w.length?(n?`${n} meaning${n>1?"s":""} in ${m} word${m>1?"s":""}`:"nothing yet"):all;now()}
q.oninput=look;$("#f").onsubmit=e=>{e.preventDefault();q.blur()};$$(".rail a,a[href='#ereader']").forEach(a=>a.addEventListener("click",()=>{if(q.value){q.value="";look()}setTimeout(now,60)}));
// try a theme
$$(".sw button").forEach(b=>b.onclick=()=>{const[p,t,s,k]=b.dataset.t.split(","),y=$("#try").style;[["p",p],["t",t],["s",s],["k",k]].forEach(([n,v])=>y.setProperty("--"+n,"#"+v));$("#tn").textContent=b.getAttribute("aria-label");$$(".sw button").forEach(x=>x.setAttribute("aria-pressed",x==b))});
// the e-reader comparison
$$(".tabs button").forEach((b,i)=>b.onclick=()=>{$$(".tabs button").forEach(x=>x.setAttribute("aria-selected",x==b));$$(".pair2").forEach((p,k)=>p.hidden=k!=i)});
now();
