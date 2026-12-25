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

/* tire o elefante do centro: ele avança sozinho, cada toque empurra de volta */
const arena=$("#arena"),bicho=$("#bicho"),nome=$("#nome"),placar=$("#placar"),pedir=$("#pedir");
let luta="muay thai",pos=0,vis=0,modo="parado",t0=0,ult=0,tempo=0,ultimo=0;
const seg=()=>tempo.toFixed(1).replace(".",",")+" segundos";
function pedido(){pedir.textContent="Quero treinar "+luta;pedir.href=link(`Olá! Vi o site da Center Fight e quero treinar ${luta}.`+(modo=="ganhou"?calmo?" Já tirei o elefante do centro.":` Já tirei o elefante do centro em ${seg()}.`:""))}
function escreve(){nome.textContent=luta=="personal fight"?"Personal":luta[0].toUpperCase()+luta.slice(1);nome.removeAttribute("transform");const w=nome.getBBox().width,k=Math.min(1,505/w);nome.setAttribute("transform",`scale(${k.toFixed(3)} ${Math.max(k,.78).toFixed(3)})`)}
function poe(){const W=arena.clientWidth,b=bicho.clientWidth;bicho.style.transform=`translateX(${vis<0?vis*(W+b)/2*1.08:vis*(W+b)/2*1.08}px)`}
function volta(){modo="parado";pos=0;arena.classList.remove("ganhou","jogando");$("#dica").textContent="Toque para empurrar";anda()}
function fim(m){modo=m;ultimo=performance.now();arena.classList.remove("jogando");
 if(m=="ganhou"){pos=-1;arena.classList.add("ganhou");placar.textContent=calmo?"Você tirou o elefante do centro.":`Você tirou o elefante do centro em ${seg()}.`}else{pos=1;placar.textContent="Ele passou por você. Tente de novo, sem parar de empurrar."}
 $("#dica").textContent="Tentar de novo";pedido()}
let rodando=0;
function anda(){if(!rodando){rodando=1;ult=performance.now();requestAnimationFrame(passo)}}
function passo(t){const dt=Math.min(.05,(t-ult)/1000);ult=t;
 if(modo=="jogando"&&!calmo){tempo+=dt;pos+=dt*(tempo<7?.2:.11);if(pos>=1)fim("perdeu")} // depois de 7 s ele cansa
 vis+=(pos-vis)*(calmo?1:1-Math.exp(-dt*16));if(Math.abs(pos-vis)<.0005)vis=pos;poe();
 if(modo=="jogando"&&!calmo||vis!=pos)requestAnimationFrame(passo);else rodando=0}
arena.addEventListener("click",()=>{
 if(modo=="ganhou"||modo=="perdeu"){if(performance.now()-ultimo>700){volta();placar.textContent="Ele voltou para o centro.";pedido()}return}
 if(modo=="parado"){modo="jogando";tempo=0;arena.classList.add("jogando");placar.textContent="Empurre!"}
 pos-=.085;bicho.classList.remove("toma");void bicho.getBoundingClientRect();bicho.classList.add("toma");
 if(navigator.vibrate)try{navigator.vibrate(12)}catch{}
 if(pos<=-1)fim("ganhou");anda()});
$$(".lutas button").forEach(b=>b.onclick=()=>{$$(".lutas button").forEach(x=>x.setAttribute("aria-pressed",x==b));luta=b.dataset.l;escreve();pedido()});
escreve();pedido();document.fonts&&document.fonts.load("italic 800 150px OSI").then(escreve);addEventListener("resize",poe);
