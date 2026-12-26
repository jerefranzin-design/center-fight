// WhatsApp da academia (só números, com 55). Vazio: os botões levam ao Instagram.
const ZAP="5511939387495",INSTA="https://www.instagram.com/centerfightt/";
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],calmo=matchMedia("(prefers-reduced-motion:reduce)").matches;
const link=m=>ZAP?`https://wa.me/${ZAP}?text=${encodeURIComponent(m)}`:INSTA;
$$(".zap").forEach(a=>{a.href=link("Olá! Vi o site da Center Fight e quero treinar.");a.target="_blank";a.rel="noopener"});

/* horário de funcionamento, no relógio de Bragança Paulista */
const H={1:[390,1320],2:[480,1320],3:[390,1320],4:[480,1320],5:[480,1320],6:[480,780]},D=["Domingo","Segunda","Terça","Quarta","Quinta","Sexta","Sábado"];
const hm=m=>(m/60|0)+"h"+(m%60||"");
function agora(){const t=new URLSearchParams(location.search).get("t");if(t){const d=new Date(t+":00Z");return[d.getUTCDay(),d.getUTCHours()*60+d.getUTCMinutes()]}
 const p=Object.fromEntries(new Intl.DateTimeFormat("en-US",{timeZone:"America/Sao_Paulo",weekday:"short",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).formatToParts(new Date()).map(x=>[x.type,x.value]));return[["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].indexOf(p.weekday),+p.hour*60+ +p.minute]}
function horario(){const[d,m]=agora(),h=H[d],ab=h&&m>=h[0]&&m<h[1];let s;
 if(ab)s="Fecha hoje às "+hm(h[1]);else if(h&&m<h[0])s="Abre hoje às "+hm(h[0]);else{let n=(d+1)%7;while(!H[n])n=(n+1)%7;s=`Abre ${n==(d+1)%7?"amanhã":n==6?"no sábado":"na "+D[n].toLowerCase()} às ${hm(H[n][0])}`}
 $("#agora").textContent=ab?"Aberta agora":"Fechada agora";$("#agora2").textContent=s;
 const a=360,z=1320,pc=x=>(x-a)/(z-a)*100;
 $("#semana").innerHTML=[1,2,3,4,5,6,0].map((n,i)=>{const h=H[n];return`<div class="dia${n==d?" hoje":""}" style="--i:${i}"><span>${n==d?"Hoje":D[n]}</span><div class="tri">${h?`<i style="left:${pc(h[0])}%;width:${pc(h[1])-pc(h[0])}%">${n==d&&ab?`<u style="left:clamp(17px,${(m-h[0])/(h[1]-h[0])*100}%,calc(100% - 17px))"></u>`:""}</i>`:""}</div><span>${h?hm(h[0])+" às "+hm(h[1]):"Não abre"}</span></div>`}).join("")}
horario();setInterval(horario,60000);

/* entradas, uma vez só */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("v");io.unobserve(e.target)}}),{threshold:.15});
$$(".sobe,.ft,.semana").forEach(e=>io.observe(e));
/* o que tem: os itens entram uma vez */
;(()=>{const s=document.querySelector(".oq"),g=s&&s.querySelector(".oq__g");if(!g||!("IntersectionObserver" in window))return;s.classList.add("esp");const o=new IntersectionObserver(([e])=>{if(e.isIntersecting){o.disconnect();s.classList.remove("esp")}},{threshold:.12});o.observe(g)})();
/* barra do topo: logo pequena depois da logo grande e menu de tela cheia no celular */
;(()=>{const b=document.querySelector(".bx"),h=b.querySelector(".bx__h"),m=document.getElementById("bx-menu"),t=document.querySelector(".topo"),a=v=>{m.hidden=!v;h.setAttribute("aria-expanded",v);h.setAttribute("aria-label",v?"Fechar menu":"Abrir menu");document.body.style.overflow=v?"hidden":"";r()},r=()=>b.classList.toggle("on",!m.hidden||scrollY>t.offsetHeight*.6);h.addEventListener("click",()=>a(m.hidden));m.querySelectorAll("a").forEach(x=>x.addEventListener("click",()=>a(false)));addEventListener("keydown",e=>{if(e.key=="Escape"&&!m.hidden){a(false);h.focus()}});matchMedia("(min-width:901px)").addEventListener("change",e=>{if(e.matches&&!m.hidden)a(false)});addEventListener("scroll",r,{passive:true});r()})();
