/* PassPredict · Dalia Alotibi */
const $=id=>document.getElementById(id);
/* Synthetic but realistic data: pass ~ sigmoid(true weights) + noise. Seeded for reproducibility. */
let seed=42;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647,gauss=()=>Math.sqrt(-2*Math.log(rnd()+1e-9))*Math.cos(2*Math.PI*rnd());
const RAW=[...Array(240)].map(()=>{const a=Math.min(100,Math.max(30,72+gauss()*15)),q=Math.min(100,Math.max(20,a*.45+30+gauss()*14)),l=Math.min(100,Math.max(0,a*.6+gauss()*20));
 const z=.09*(a-70)+.08*(q-62)+.025*(l-50)+gauss()*.9;return[a,q,l,z>0?1:0]});
const mu=[0,1,2].map(j=>RAW.reduce((s,r)=>s+r[j],0)/RAW.length),sd=[0,1,2].map(j=>Math.sqrt(RAW.reduce((s,r)=>s+(r[j]-mu[j])**2,0)/RAW.length));
const X=RAW.map(r=>[0,1,2].map(j=>(r[j]-mu[j])/sd[j])),Y=RAW.map(r=>r[3]);
let w=[0,0,0],b=0,ep=0,run=null,hist=[];const sig=z=>1/(1+Math.exp(-z));
function step(){const lr=+$("lr").value/10;let gw=[0,0,0],gb=0,L=0;
 X.forEach((x,i)=>{const p=sig(x[0]*w[0]+x[1]*w[1]+x[2]*w[2]+b),e=p-Y[i];gw=gw.map((g,j)=>g+e*x[j]);gb+=e;L+=-(Y[i]*Math.log(p+1e-9)+(1-Y[i])*Math.log(1-p+1e-9))});
 w=w.map((v,j)=>v-lr*gw[j]/X.length);b-=lr*gb/X.length;hist.push(L/X.length);ep++;}
function metrics(){const P=X.map(x=>sig(x[0]*w[0]+x[1]*w[1]+x[2]*w[2]+b));const acc=P.filter((p,i)=>(p>.5)===!!Y[i]).length/P.length;
 const pos=P.filter((_,i)=>Y[i]),neg=P.filter((_,i)=>!Y[i]);let c=0;pos.forEach(p=>neg.forEach(n=>c+=p>n?1:p===n?.5:0));
 $("acc").textContent=Math.round(acc*100)+"%";$("auc").textContent=(c/(pos.length*neg.length)).toFixed(2);$("n").textContent=X.length;}
function C(id){const c=$(id),d=devicePixelRatio||1,W=c.clientWidth,H=+c.getAttribute("height");c.width=W*d;c.height=H*d;c.style.height=H+"px";const g=c.getContext("2d");g.scale(d,d);g.font="11px 'IBM Plex Sans Arabic',sans-serif";return[g,W,H]}
function scatter(){const[g,W,H]=C("sc"),p=36,xs=v=>p+(v-30)/70*(W-p-10),ys=v=>H-p-(v-20)/80*(H-p-10);
 g.fillStyle="rgba(0,0,0,.18)";g.fillRect(0,0,W,H);
 /* probability background at mean LMS */
 const lz=(mu[2]-mu[2])/sd[2];for(let i=0;i<W-p-10;i+=6)for(let j=0;j<H-p-10;j+=6){const a=30+i/(W-p-10)*70,q=100-j/(H-p-10)*80;const pr=sig(w[0]*(a-mu[0])/sd[0]+w[1]*(q-mu[1])/sd[1]+w[2]*lz+b);
  g.fillStyle=`rgba(${pr>.5?"127,216,176":"255,138,138"},${Math.abs(pr-.5)*.28})`;g.fillRect(p+i,10+j,6,6)}
 g.strokeStyle="rgba(243,208,193,.15)";g.fillStyle="#c9b5d3";for(let v=40;v<=100;v+=20){g.beginPath();g.moveTo(xs(v),10);g.lineTo(xs(v),H-p);g.stroke();g.fillText(v,xs(v)-7,H-p+14)}
 for(let v=20;v<=100;v+=20){g.beginPath();g.moveTo(p,ys(v));g.lineTo(W-10,ys(v));g.stroke();g.fillText(v,6,ys(v)+4)}
 g.fillText(t("x")+" →",W-90,H-6);g.save();g.translate(12,60);g.rotate(-Math.PI/2);g.fillText(t("y")+" →",-40,0);g.restore();
 RAW.forEach(r=>{g.fillStyle=r[3]?"#7fd8b0":"#ff8a8a";g.globalAlpha=.8;g.beginPath();g.arc(xs(r[0]),ys(r[1]),3.2,0,7);g.fill()});g.globalAlpha=1;
 if(w[1]!==0){g.strokeStyle="#f3d0c1";g.lineWidth=2.5;g.beginPath();[30,100].forEach((a,k)=>{const za=w[0]*(a-mu[0])/sd[0]+w[2]*lz+b,qz=-za/w[1],q=qz*sd[1]+mu[1];k?g.lineTo(xs(a),ys(q)):g.moveTo(xs(a),ys(q))});g.save();g.rect(p,10,W-p-10,H-p-10);g.clip();g.stroke();g.restore();g.lineWidth=1}
 const v=[+$("s0").value,+$("s1").value];g.fillStyle="#ffd27f";g.font="20px sans-serif";g.fillText("★",xs(v[0])-7,ys(v[1])+7);}
function lossPlot(){const[g,W,H]=C("loss");g.fillStyle="#c9b5d3";g.fillText("log-loss",6,12);if(hist.length<2)return;const mx=Math.max(...hist),mn=Math.min(...hist);
 g.strokeStyle="#f3d0c1";g.lineWidth=2;g.beginPath();hist.forEach((L,i)=>{const x=10+i/(hist.length-1)*(W-20),y=H-10-(L-mn)/(mx-mn||1)*(H-28);i?g.lineTo(x,y):g.moveTo(x,y)});g.stroke();g.fillText(hist.at(-1).toFixed(3),W-46,14);}
function side(){const v=[0,1,2].map(i=>+$("s"+i).value);v.forEach((x,i)=>$("v"+i).textContent=x);const z=v.reduce((s,x,j)=>s+w[j]*(x-mu[j])/sd[j],b),p=sig(z);
 $("pp").textContent=ep?Math.round(p*100)+"%":"–";$("pp").style.color=p>.5?"var(--ok)":"var(--bad)";
 const m=Math.max(1,...w.map(Math.abs));$("wts").innerHTML=w.map((x,j)=>`<div class="w"><span>${t("f"+j)}</span><div class="b"><i style="${x>=0?"inset-inline-start:50%":"inset-inline-end:50%"};width:${Math.abs(x)/m*50}%;background:${x>=0?"var(--ok)":"var(--bad)"}"></i></div><b>${x.toFixed(2)}</b></div>`).join("");}
function draw(){$("ep").textContent=ep;$("lrv").textContent=(+$("lr").value/10).toFixed(1);scatter();lossPlot();side();if(ep)metrics()}
$("run").onclick=()=>{if(run){clearInterval(run);run=null;$("run").textContent=t("train")}else{run=setInterval(()=>{for(let k=0;k<3;k++)step();draw();if(ep>=600){clearInterval(run);run=null;$("run").textContent=t("train")}},30);$("run").textContent=t("pause")}};
$("rst").onclick=()=>{clearInterval(run);run=null;w=[0,0,0];b=0;ep=0;hist=[];$("run").textContent=t("train");["acc","auc","n"].forEach(i=>$(i).textContent="–");draw()};
["s0","s1","s2","lr"].forEach(i=>$(i).oninput=draw);addEventListener("resize",draw);
function onLang(){$("run").textContent=run?t("pause"):t("train");draw()}

applyLang();
