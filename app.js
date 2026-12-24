{
const $=i=>document.getElementById(i),all=(q,e=document)=>[...e.querySelectorAll(q)],still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const nap=ms=>new Promise(r=>setTimeout(r,still?Math.min(ms,60):ms)),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),lim=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),ease=u=>u*u*(3-2*u);
/* a title written as two sentences goes on two lines */
const two=t=>esc(t).replace(/\. (?=I )/,'. <br>');
const CS=window.CASES||[];
/* a promise about unfinished work always carries its status */
const wip=c=>c.status==='Live'?'':` <span class="wip">${esc(c.status)}</span>`;
const poly=(f,a,b,n)=>{let d='';for(let k=0;k<=n;k++){const x=a+(b-a)*k/n;d+=(k?'L':'M')+x.toFixed(1)+' '+f(x).toFixed(1)}return d};

/* ---------- first screen: the line leaves the headline and splits into areas of work ---------- */
const hh=$('hh'),fan=$('fan'),ST=['Problem','Build','Roll out'],NA=CS.length,MID=(NA-1)/2;let F={},px=-999,bend=0,want=0,pk=[],next=0;
fan.innerHTML='<g fill="none" stroke="#17181a" stroke-width="1.5">'+'<path/>'.repeat(NA+1)+'</g>'+ST.map(s=>`<circle class="nd" r="6" fill="#efefed" stroke="#17181a" stroke-width="1.5"/><text class="stn" text-anchor="middle">${s}</text>`).join('')+CS.map(c=>`<text class="end" dominant-baseline="central">${esc(c.area)}</text>`).join('')+'<g class="dt" fill="#2447c6">'+'<circle/>'.repeat(36)+'</g>';
const lines=all('path',fan),nds=all('.nd',fan),lbs=all('.stn',fan),ends=all('.end',fan),dots=all('.dt circle',fan);
const Y=(i,x)=>{const d=x-px;return F.y+(i<0?0:(i-MID)*F.sp*ease(lim((x-F.o)/F.len)))+bend*Math.exp(-d*d/14000)};
const drawFan=()=>{lines.forEach((p,k)=>p.setAttribute('d',k?poly(x=>Y(k-1,x),F.o,F.e,30):poly(x=>Y(-1,x),F.x,F.o,20)));nds.forEach((n,i)=>{const x=F.x+(F.o-F.x)*F.st[i],y=Y(-1,x);n.setAttribute('cx',x);n.setAttribute('cy',y);lbs[i].setAttribute('x',x);lbs[i].setAttribute('y',y+(F.alt&&i===1?-16:28))});ends.forEach((t,i)=>{t.setAttribute('x',F.e+12);t.setAttribute('y',Y(i,F.e))})};
const sizeFan=()=>{const r=hh.getBoundingClientRect(),W=document.documentElement.clientWidth,l=$('l2').getBoundingClientRect(),l3=$('l2').nextElementSibling.getBoundingClientRect(),nar=W<=1000,g=nar?r.left:Math.max(28,W*.045),lw=Math.max(...ends.map(t=>t.getComputedTextLength()))+12;fan.setAttribute('width',r.width);fan.setAttribute('height',r.height);
F=nar?{x:-r.left,o:W*(W<=760?.33:.46)-r.left,y:r.height-66,sp:22,st:W<=760?[.26,.58,.88]:[.2,.55,.88],alt:W<=760}:{x:l.right-r.left+l.height*.16,o:Math.max(l3.right,l.right+230)-r.left+l.height*.02,y:l.top-r.top+l.height*.56,sp:Math.min(l.height*.33,(r.height-(l.top-r.top+l.height*.56))/2.7),st:[.1,.48,.86]};F.e=W-g-lw-r.left;F.len=(F.e-F.o)*.92;
/* keep the top strand below the first line of the headline */
if(!nar){const l1=hh.querySelector('h1 span').getBoundingClientRect(),u=ease(lim((l1.right-r.left+10-F.o)/F.len));if(u>.02)F.sp=Math.max(22,Math.min(F.sp,(l.height*.71-14)/(MID*u)))}drawFan();
if(still)dots.forEach((d,i)=>{d.style.display=i<NA?'':'none';d.setAttribute('r',4.5);d.setAttribute('cx',F.e);d.setAttribute('cy',Y(i%NA,F.e))})};
const send=()=>pk.push({x:F.x,i:-1,p:0});hh.onclick=send;
hh.onpointermove=e=>{const r=hh.getBoundingClientRect();px=e.clientX-r.left;const y=e.clientY-r.top-F.y;want=Math.abs(y)<130?lim(y*.4,-26,26):0};hh.onpointerleave=()=>want=0;
const hit=i=>{const t=ends[i];t.classList.add('hit');clearTimeout(t.t);t.t=setTimeout(()=>t.classList.remove('hit'),700)};
const flow=(dt,t)=>{bend+=(want-bend)*(1-Math.exp(-dt*7));if(t>next){send();next=t+2600}
const add=[],v=Math.max(110,(F.e-F.x)*.32);pk=pk.filter(p=>{if(p.p>0){p.p-=dt;return true}const o=p.x;p.x+=dt*v;if(p.i<0){if(F.st.some(s=>{const x=F.x+(F.o-F.x)*s;return o<x&&p.x>=x}))p.p=.25;if(p.x>=F.o){for(let i=0;i<NA;i++)add.push({x:F.o,i,p:.02+Math.abs(i-MID)*.06});return false}}if(p.x>=F.e){hit(p.i);return false}return true});pk=pk.concat(add).slice(-36);drawFan();
dots.forEach((d,k)=>{const p=pk[k];d.style.display=p?'':'none';if(p){d.setAttribute('cx',p.x.toFixed(1));d.setAttribute('cy',Y(p.i,p.x).toFixed(1));d.setAttribute('r',p.i<0?(p.p>0?8:6):4.5)}})};

/* ---------- header line ---------- */
const nav=all('.nav nav a'),head=document.querySelector('.nav');let nx=0;
const headGoal=()=>{const live=nav.filter(a=>a.offsetParent),max=document.documentElement.scrollHeight-innerHeight,pts=[[0,all('.me')[0].getBoundingClientRect().left]];let on=-1;
live.forEach((a,i)=>{const r=a.getBoundingClientRect(),s=document.querySelector(a.hash).getBoundingClientRect().top+scrollY-innerHeight*.35;pts.push([i===live.length-1?Math.min(s,max-1):s,r.left+r.width/2])});
let k=0;while(k<pts.length-1&&scrollY>=pts[k+1][0])k++;live.forEach((a,i)=>a.classList.toggle('on',i===k-1));if(k===pts.length-1)return pts[k][1];return pts[k][1]+(pts[k+1][1]-pts[k][1])*lim((scrollY-pts[k][0])/(pts[k+1][0]-pts[k][0]))};
const drawHead=()=>{$('tu').style.transform=`translateX(${nx}px)`;$('ti').style.transform=`scaleX(${nx/document.documentElement.clientWidth})`};
const shade=()=>{const over=e=>{const r=e.getBoundingClientRect();return r.top<=66&&r.bottom>66};document.body.classList.toggle('dk',over($('work'))||over($('contact')))};

/* ---------- six projects on one line ---------- */
const scene=$('work'),pin=$('pin'),card=$('card');let S={},cur=0,act=-2;
const first=['Before','<p>Someone does this by hand, every week.</p>','Where each project starts'];
card.innerHTML=[first,...CS.map(c=>c.card)].map(x=>`<div class="ly"><span>${x[0]}</span><div class="mid2">${x[1]}</div><span>${x[2]}</span></div>`).join('');const ly=[...card.children];
$('gates').innerHTML=CS.map(c=>`<div class="gt"><i></i><b>${esc(c.area)}</b><p>${esc(c.summary)}${wip(c)}</p></div>`).join('');const gts=all('.gt');
$('ix').innerHTML=CS.map(c=>`<button aria-label="${esc(c.area)}"><span>${esc(c.area)}</span></button>`).join('');const ixs=all('#ix button');
$('flat').innerHTML=CS.map(c=>`<li><b>${esc(c.area)}</b><p>${esc(c.summary)}${wip(c)} <a href="#case-${esc(c.id)}">${esc(c.title)}</a></p></li>`).join('');
/* width of the longest project name, in ems, so every name fits on one line */
const nameEm=()=>{gts.forEach(g=>g.style.setProperty('--f','100px'));return Math.max(...gts.map(g=>g.children[1].offsetWidth))/100};
const sizeScene=()=>{const W=pin.clientWidth,H=pin.clientHeight,nar=W<=760,cw=Math.min(nar?W-48:640,W*.88),ch=lim(H*.33,nar?218:206,280),cy=H*(nar?.56:.54),em=nar?0:nameEm(),g=parseFloat(getComputedStyle(pin.querySelector('.sh')).left)||0,f=nar?Math.min(56,W*.136,H*.076):Math.min(H*.15,132,(W/2+cw/2+18-g)/em),gap=Math.max(cw*1.22,W*.56,f*em+80),lead=nar?30:70;
S={W,H,cw,ch,cy,nar,gap,lead,off:lead+cw+(nar?14:40),seg:lim(H*.6,380,580)};
scene.style.height=still?'':(NA*S.seg+H)+'px';card.style.cssText=`width:${cw}px;height:${ch}px;top:${cy}px`;card.style.setProperty('--tx',(nar?26:lim(cw*.062,26,40))+'px');
const base=cy-ch/2-lim(H*.045,20,44),d=cy+ch/2+lim(H*.035,14,32);gts.forEach(g=>{g.style.setProperty('--f',f+'px');const t=base-g.children[1].offsetHeight;g.style.setProperty('--t',t+'px');g.style.setProperty('--h',(d+(nar?70:54)-t)+'px');g.style.setProperty('--d',d+'px');g.style.setProperty('--w',Math.min(cw*.8,440)+'px')});drawScene()};
const drawScene=()=>{const {W,cw,cy}=S,x=i=>W/2+cw/2+S.lead+i*S.gap-cur,L=W/2-cw/2;let on=-1;
gts.forEach((g,i)=>{const gx=x(i);g.style.transform=`translateX(${gx.toFixed(1)}px)`;g.style.visibility=gx>W+40||gx<-S.gap?'hidden':'';if(gx<W/2+cw*.3)on=i});
ly.forEach((l,i)=>{if(!i)return;const c=lim(x(i-1)-L,0,cw);l.style.clipPath=`inset(0 0 0 ${c.toFixed(1)}px)`;l.style.visibility=c>=cw?'hidden':''});
$('base').setAttribute('d',`M0 ${cy}H${W}`);if(on!==act){act=on;gts.forEach((g,i)=>g.classList.toggle('on',i===on));ixs.forEach((b,i)=>i===on?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current'));$('more').href='#case-'+CS[Math.max(0,on)].id}};
ixs.forEach((b,i)=>b.onclick=()=>{scrollTo({top:scene.offsetTop-64+(i+1)*S.seg})});
if(still)scene.classList.add('still');
/* the camera rests on each project and moves quickly between them */
const rest=i=>i<0?0:S.off+i*S.gap;
const aim2=()=>{const p=lim((64-scene.getBoundingClientRect().top)/S.seg,0,NA),k=Math.min(NA-1,Math.floor(p));return rest(k-1)+(rest(k)-rest(k-1))*ease(lim((p-k-.2)/.6))};

/* ---------- try three of them: one line that merges, splits or passes through ---------- */
let sizeDemo,join;{
const tabs=all('#tabs button'),cps=all('.cp'),tf=$('tf'),w0=$('w0'),w1=$('w1');let dm=0;
const rel=(e,b)=>{const r=e.getBoundingClientRect(),o=b.getBoundingClientRect();return {l:r.left-o.left,r:r.right-o.left,t:r.top-o.top,b:r.bottom-o.top,x:(r.left+r.right)/2-o.left,y:(r.top+r.bottom)/2-o.top}},at=(p,u)=>p.getPointAtLength(p.getTotalLength()*lim(u)),put=(c,p,u)=>{const q=at(p,u);c.setAttribute('cx',q.x.toFixed(1));c.setAttribute('cy',q.y.toFixed(1))};

/* the line leaves the heading and splits into the three demos */
tf.innerHTML='<path/>'.repeat(3)+'<circle r="6"/>';const tp=all('path',tf),td=tf.lastElementChild;let go=still?1:0;
const sizeTf=()=>{const b=$('th'),t=tabs.map(x=>rel(x,b)),e=t[0].l-12,x=innerWidth<=1000?-b.getBoundingClientRect().left:rel($('tryh'),b).r+26,y=t[1].y,o=x+(e-x)*.3,m=(o+e)/2;tp.forEach((p,i)=>p.setAttribute('d',`M${x} ${y}H${o}C${m} ${y} ${m} ${t[i].y} ${e} ${t[i].y}`));put(td,tp[dm],ease(go))};
const show3=(i,focus)=>{dm=i;tabs.forEach((t,k)=>{t.setAttribute('aria-selected',k===i);t.tabIndex=k===i?0:-1});cps.forEach((p,k)=>p.classList.toggle('on',k===i));tp.forEach((p,k)=>p.classList.toggle('on',k===i));tf.insertBefore(tp[i],td);go=still?1:0;sizeDemo();if(focus)tabs[i].focus()};
tabs.forEach((t,i)=>{t.onclick=()=>{if(i!==dm)show3(i)};t.onkeydown=e=>{const d={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];if(d){e.preventDefault();show3((i+d+3)%3,true)}}});

/* merge: three signals become one score. Each line is as thick as the points it adds */
const V=[['CRM history',.25,62],['Call notes',.35,70],['Product activity',.4,80]],PR={Thriving:[90,88,96],Quiet:[60,55,38],'At risk':[25,14,8]};let now=V.map(v=>v[2]),aim=[...now],G=null,pulse=0;
$('pre').innerHTML=Object.keys(PR).map(k=>`<button class="btn" data-p="${k}">${k}</button>`).join('');$('valves').innerHTML=V.map((v,i)=>`<div><label for="v${i}">${v[0]}<span id="vt${i}" class="mut"></span></label><input type="range" id="v${i}" min="0" max="100" value="${v[2]}"></div>`).join('');
w0.innerHTML='<path class="rb"/>'.repeat(3)+'<path class="ce"/>'.repeat(3)+'<circle r="5"/>'.repeat(3);const rb=all('.rb',w0),ce=all('.ce',w0),d0=all('circle',w0);
const ribbon=(p,w)=>{const L=p.getTotalLength(),n=30,A=[],B=[];for(let k=0;k<=n;k++){const u=k/n,a=p.getPointAtLength(Math.max(0,L*u-1)),b=p.getPointAtLength(Math.min(L,L*u+1)),q=p.getPointAtLength(L*u),l=Math.hypot(b.x-a.x,b.y-a.y)||1,h=(1+(w-1)*ease(lim(u*1.3)))/2,nx=-(b.y-a.y)/l*h,ny=(b.x-a.x)/l*h;A.push(`${(q.x+nx).toFixed(1)} ${(q.y+ny).toFixed(1)}`);B.unshift(`${(q.x-nx).toFixed(1)} ${(q.y-ny).toFixed(1)}`)}return 'M'+A.concat(B).join('L')+'Z'};
const paint=()=>{const s=now.reduce((t,v,i)=>t+v*V[i][1],0);$('arc').setAttribute('stroke-dasharray',`${s.toFixed(1)} 100`);$('score').textContent=Math.round(s);if(!G)return;const w=now.map((v,i)=>Math.max(1.5,v*V[i][1]*G.k));let o=-w.reduce((a,b)=>a+b,0)/2-2.5;
w.forEach((h,i)=>{const c=o+h/2,p=G.s[i];o+=h+2.5;const X=G.r.x-c,Y=G.r.y+c;ce[i].setAttribute('d',G.down?`M${p.r} ${p.y}Q${X} ${p.y} ${X} ${p.y+Math.max(12,X-p.r)}V${G.r.t+5}`:`M${p.r} ${p.y}C${(p.r+G.r.l)/2} ${p.y} ${(p.r+G.r.l)/2} ${Y} ${G.r.l+5} ${Y}`);rb[i].setAttribute('d',ribbon(ce[i],h))})};
const sizeHealth=()=>{const b=$('wa');if(!b.clientWidth)return;G={down:innerWidth<=760,k:innerWidth<=760?.36:.6,s:V.map((_,i)=>rel($('v'+i),b)),r:rel($('ring'),b)};paint();if(still)d0.forEach((c,i)=>put(c,ce[i],.12))};
const read=()=>{aim=V.map((_,i)=>+$('v'+i).value);const s=Math.round(aim.reduce((t,v,i)=>t+v*V[i][1],0));aim.forEach((v,i)=>$('vt'+i).textContent=v<34?'Low':v<67?'Mixed':'Healthy');$('arc').setAttribute('stroke',s<40?'#2447c6':'#17181a');$('verdict').textContent=s<40?'Needs a call today':s<70?'Worth a check-in this week':'Healthy account';
all('button',$('pre')).forEach(b=>b.setAttribute('aria-pressed',PR[b.dataset.p].every((v,i)=>v===aim[i])));if(still){now=[...aim];paint()}};
V.forEach((_,i)=>$('v'+i).oninput=read);$('pre').onclick=e=>{const p=PR[e.target.dataset.p];if(p){p.forEach((v,i)=>$('v'+i).value=v);read()}};

/* split: one Slack form fills in every CRM field */
const RC=['Customer joined','Call owner','First call','Meeting notes','Next step'];$('rec').innerHTML=RC.map(l=>`<div><dt>${l}</dt><dd>Empty</dd></div>`).join('');const rw=all('#rec>div');
w1.innerHTML='<path/>'.repeat(5)+'<circle r="5.5"/>'.repeat(5);const p1=all('path',w1),d1=all('circle',w1);let fly=[];d1.forEach(c=>c.style.display='none');
const field=(i,v='')=>{rw[i].classList.toggle('in',!!v);rw[i].lastElementChild.textContent=v||'Empty';p1[i].classList.toggle('in',!!v);if(v)w1.insertBefore(p1[i],d1[0])};
const send3=m=>{if(still)m.forEach(([i,v])=>field(i,v));else fly=fly.concat(m.map(([i,v])=>({i,v,p:0})))};
const sizeCall=()=>{const b=$('wb');if(!b.clientWidth)return;const s=rel($('slack'),b),r=rw.map(x=>rel(x,b)),y=r[2].b,o=s.r+(r[0].l-s.r)*.3,m=(o+r[0].l)/2;p1.forEach((p,i)=>p.setAttribute('d',innerWidth<=760?`M6 ${s.b}V${r[i].b-14}Q6 ${r[i].b} 20 ${r[i].b}`:`M${s.r} ${y}H${o}C${m} ${y} ${m} ${r[i].b} ${r[i].l} ${r[i].b}`))};
const C0=()=>({m:0,at:'idle',rem:0,call:'Yes',mn:'Wants a demo',nt:'Send the guide'});let C=C0(),ph=0;
const clock=()=>{$('mn0').textContent=C.m?'Minute '+C.m:'Not started';$('tl').style.setProperty('--m',C.m/25);$('s11').classList.toggle('on',C.m>=10);$('s21').classList.toggle('on',C.m>=20)};
const slack=()=>{const box=$('slack'),had=box.contains(document.activeElement),b=(k,t,g='')=>`<button type="button" class="btn ${g}" data-k="${k}">${t}</button>`;
box.innerHTML={idle:`<h4>Before the call</h4><p>You take the call. Start it and wait for Slack.</p><div class="row">${b('go','Start the call','go')}</div>`,
run:`<h4>${C.rem?'Reminder sent':'On the call'}</h4><p>${C.rem?'The customer has an email asking them to join.':'Slack will message you while the call is still going.'}</p>`,
ask:`<h4>Slack message</h4><p>${C.rem?'Has the customer joined now?':'Has the customer joined?'}</p><div class="row">${b('yes','Yes, they’re here','go')}${b('no',C.rem?'Still no one':'Not yet')}</div>`,
form:`<h4>Slack form</h4><form class="fm"><div class="fq"><span id="q1">Was this their first call?</span><div class="row" role="group" aria-labelledby="q1">${['Yes','No'].map(v=>`<button type="button" class="btn" data-c="${v}" aria-pressed="${C.call===v}">${v}</button>`).join('')}</div></div><div class="fi"><label for="mn">Meeting notes</label><input id="mn" maxlength="40" autocomplete="off" value="${esc(C.mn)}"></div><div class="fi"><label for="nt">Next step</label><input id="nt" maxlength="40" autocomplete="off" value="${esc(C.nt)}"></div><button class="btn go">Update the CRM</button></form>`,
done:`<h4>Done</h4><p>The CRM record is complete, and you never had to open the CRM.</p><div class="row">${b('again','Start over')}</div>`,
none:`<h4>No one joined</h4><p>The call is marked as missed, ready for a follow-up.</p><div class="row">${b('again','Start over')}</div>`}[C.at];
if(had)(box.querySelector('button,input')||box).focus({preventScroll:true});const f=box.querySelector('form');if(f)f.onsubmit=e=>{e.preventDefault();C.mn=$('mn').value.trim();C.nt=$('nt').value.trim();send3([[1,'You'],[2,C.call],[3,C.mn||'None'],[4,C.nt||'None']]);step('done')};sizeCall()};
const step=s=>{C.at=s;slack();clock()};
const wait=async to=>{const id=++ph;step('run');while(C.m<to){await nap(130);if(id!==ph)return;C.m++;clock()}step('ask')};
$('slack').onclick=e=>{const t=e.target.closest('button');if(!t)return;if(t.dataset.c){C.call=t.dataset.c;all('[data-c]',$('slack')).forEach(b=>b.setAttribute('aria-pressed',b===t))}
({go:()=>wait(10),yes:()=>{send3([[0,'Yes']]);step('form')},no:()=>{if(C.rem){send3([[0,'No'],[1,'You'],[2,'Missed'],[4,'Did not join']]);step('none')}else{C.rem=1;wait(20)}},again:()=>{ph++;fly=[];RC.forEach((_,i)=>field(i));C=C0();step('idle')}})[t.dataset.k]?.()};step('idle');

/* pass through: one message goes through four checks, then out in every language the visitor chose */
const EN='Your order is ready. Pick it up before the weekend.',LG=[['German','de','Deine Bestellung ist fertig. Hol sie vor dem Wochenende ab.'],['French','fr','Votre commande est prête. Venez la récupérer avant le week-end.'],['Spanish','es','Tu pedido está listo. Recógelo antes del fin de semana.'],['Italian','it','Il tuo ordine è pronto. Ritiralo prima del fine settimana.'],['Portuguese','pt-BR','Seu pedido está pronto. Retire antes do fim de semana.'],['Polish','pl','Twoje zamówienie jest gotowe. Odbierz je przed weekendem.'],['Japanese','ja','ご注文の準備ができました。週末になる前にお受け取りください。']],ST3=['Tone','Terms','Draft','Review'];
$('en').textContent=EN;$('st').innerHTML='<i></i><u></u><ol>'+ST3.map(s=>`<li><span>${s}</span><b></b><em></em></li>`).join('')+'</ol>';const sl=all('#st li');
const pickd=new Set([0,1,2]);let job=0;const hint=s=>$('hint').textContent=s,many=n=>n+(n===1?' language':' languages'),stop3=(k,v)=>{$('st').style.setProperty('--p',k<0?0:k>3?1:(k+.5)/4);sl.forEach((l,i)=>{l.classList.toggle('on',i<=k);if(k<0||(i===k&&v))l.lastElementChild.textContent=v||''})};
$('langs').innerHTML=LG.map((l,i)=>`<button class="btn" data-l="${i}" aria-pressed="${pickd.has(i)}">${l[0]}</button>`).join('');
const reset=()=>{job++;stop3(-1);$('txt').innerHTML=LG.map((l,i)=>pickd.has(i)?`<li data-i="${i}"><span>${l[0]}</span><p></p></li>`:'').join('');hint(pickd.size?'You chose '+many(pickd.size)+'.':'Choose at least one language.');$('run').disabled=!pickd.size;$('run').textContent='Run the workflow'};
$('langs').onclick=e=>{const b=e.target.closest('[data-l]');if(!b)return;const i=+b.dataset.l;pickd.has(i)?pickd.delete(i):pickd.add(i);b.setAttribute('aria-pressed',pickd.has(i));reset()};
$('run').onclick=async()=>{reset();const id=job,ok=()=>id===job,out=all('#txt li');$('run').disabled=true;$('run').textContent='Running';hint('Working on '+many(out.length)+'.');
stop3(0,'Matched');await nap(800);if(!ok())return;stop3(1,'Loaded');await nap(800);if(!ok())return;stop3(2,'Writing');
for(const li of out){const l=LG[+li.dataset.i],p=li.lastElementChild;p.lang=l[1];if(!still)for(let k=1;k<=9;k++){p.textContent=l[2].slice(0,Math.floor(l[2].length*k/9));await nap(35);if(!ok())return}p.textContent=l[2]}
stop3(2,'Written');await nap(500);if(!ok())return;stop3(3,'Passed');out.forEach(l=>l.classList.add('ok'));await nap(800);if(!ok())return;stop3(4);hint('Published in '+many(out.length)+'.');$('run').disabled=false;$('run').textContent='Run it again'};

sizeDemo=()=>{sizeTf();sizeHealth();sizeCall()};reset();read();paint();show3(0);
join=dt=>{const r=$('jobs').getBoundingClientRect();if(r.top>innerHeight*.8||r.bottom<0)return;if(go<1){go=Math.min(1,go+dt/.8);put(td,tp[dm],ease(go))}
if(dm===0){if(now.some((v,i)=>Math.abs(v-aim[i])>.05)){now=now.map((v,i)=>v+(aim[i]-v)*(1-Math.exp(-dt*9)));paint()}pulse=(pulse+dt/3.2)%1;if(G)d0.forEach((c,i)=>put(c,ce[i],(pulse+i*.33)%1))}
fly=fly.filter(f=>{f.p+=dt/.95;if(f.p>=1){field(f.i,f.v);return false}return true});d1.forEach((c,k)=>{const f=fly[k];c.style.display=f?'':'none';if(f)put(c,p1[f.i],ease(f.p))})};
}

/* ---------- case studies ---------- */
const dlg=$('dlg');let tick=0;
$('list').innerHTML=CS.map(c=>`<li><a href="#case-${esc(c.id)}"><b>${two(c.title)}</b><p><span>${esc(c.result)}</span><span class="mut">${esc(c.tools.join(', '))}</span></p><em>Read more <span aria-hidden="true">→</span></em></a></li>`).join('');
const show=c=>{dlg.innerHTML=`<div class="db"><div class="dx"><button class="btn" id="dx">Close</button></div><div><h2 id="dT">${two(c.title)}</h2>${c.role?`<dl class="spec"><div><dt>My role</dt><dd>${esc(c.role)}</dd></div></dl>`:''}</div><p class="pit">${esc(c.summary)}${wip(c)}</p><ol class="ba">${[['Before',c.before],[c.status==='Live'?'With the workflow':'The goal',c.after]].map(([k,v])=>`<li><h3>${k}</h3><b>${esc(v[0])}</b><p>${esc(v[1])}</p></li>`).join('')}</ol>${c.skill?`<div><h3>What it took</h3><dl class="spec cap">${c.skill.map(k=>`<div><dt>${esc(k[0])}</dt><dd>${esc(k[1])}</dd></div>`).join('')}</dl></div>`:''}<div><h3>How it works</h3><ol class="fl">${c.steps.map((s,i)=>`<li><button data-i="${i}"><b>${esc(s[0])}</b><span>${esc(s[1])}</span></button></li>`).join('')}</ol></div>${c.image?`<img src="${esc(c.image)}" alt="Screenshot of ${esc(c.title)}">`:''}<div><h3>Built with</h3><p>${c.tools.map(esc).join(', ')}</p></div>${c.link?`<a class="btn go" href="${esc(c.link[1])}" target="_blank" rel="noopener">${esc(c.link[0])}</a>`:''}</div>`;
const bs=all('.fl button',dlg),set=i=>bs.forEach((b,k)=>b.classList.toggle('on',k===i));let i=0;set(0);clearInterval(tick);if(!still)tick=setInterval(()=>set(i=(i+1)%bs.length),1500);bs.forEach((b,k)=>b.onclick=()=>{clearInterval(tick);set(k)});$('dx').onclick=()=>dlg.close();if(!dlg.open)dlg.showModal();dlg.scrollTop=0};
dlg.onclose=()=>{if(dlg.open)return;clearInterval(tick);if(location.hash.startsWith('#case-'))history.replaceState(null,'',location.pathname+location.search)};dlg.onclick=e=>{if(e.target===dlg)dlg.close()};
const OT=window.OTHER||[],route=()=>{const c=[...CS,...OT].find(c=>c.id&&'#case-'+c.id===location.hash);if(c)show(c);else if(dlg.open)dlg.close()};addEventListener('hashchange',route);route();

/* ---------- other projects ---------- */
if(OT.length)$('oth').innerHTML=OT.map(o=>`<li><span class="mut">${esc(o.where)}</span><h3>${two(o.title)}</h3><p>${esc(o.text)}</p><p class="mut">${esc(o.tools.join(', '))}</p>${o.id?`<a href="#case-${esc(o.id)}" aria-label="Read more: ${esc(o.title)}">Read more</a>`:''}${o.link?`<a href="${esc(o.link[1])}" target="_blank" rel="noopener">${esc(o.link[0])}</a>`:''}</li>`).join('');else $('other').remove();

/* ---------- skills ---------- */
const sk=all('#sk4 li'),pick=$('pick');pick.innerHTML=['All',...CS.map(c=>c.area)].map((n,i)=>`<button class="btn" aria-pressed="${!i}">${esc(n)}</button>`).join('');const pks=all('button',pick);
const choose=i=>{pks.forEach((x,k)=>x.setAttribute('aria-pressed',k===i));$('sk4').classList.toggle('sel',i>0);sk.forEach(l=>l.classList.toggle('in',i>0&&CS[i-1].skills.includes(l.textContent)))};
pks.forEach((b,i)=>b.onclick=()=>choose(b.getAttribute('aria-pressed')==='true'?0:i));

/* ---------- run ---------- */
const measure=()=>{sizeFan();sizeScene();sizeDemo();nx=headGoal();drawHead();shade()};new ResizeObserver(measure).observe(document.documentElement);addEventListener('resize',measure);document.fonts&&document.fonts.ready.then(measure);measure();
addEventListener('scroll',()=>{shade();if(still){nx=headGoal();drawHead()}},{passive:true});
let last=0;const frame=t=>{const el=(t-last)/1000,dt=Math.min(.05,el);last=t;const g=headGoal();if(Math.abs(g-nx)>.05){nx+=(g-nx)*(1-Math.exp(-dt*10));drawHead()}
if(hh.getBoundingClientRect().bottom>0)flow(dt,t);const a=aim2();if(Math.abs(a-cur)>.1){cur+=(a-cur)*(1-Math.exp(-Math.min(1,el)*9));drawScene()}join(lim(el,0,.6));requestAnimationFrame(frame)};
if(!still)requestAnimationFrame(frame);

/* how I work: the line draws itself from step to step the first time it is seen */
const hw=$('hw');if(hw&&!still&&'IntersectionObserver'in window){hw.classList.add('wait');new IntersectionObserver((en,ob)=>{if(en.some(x=>x.isIntersecting)){hw.classList.remove('wait');ob.disconnect()}},{threshold:.5}).observe(hw)}
}
