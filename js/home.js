{
const $=i=>document.getElementById(i);
const S='https://serix.co.ke/solutions/',sol=u=>Serix.href('solutions/'+u);
const P=[
 ['Rentsasa','Rental management that runs itself.',['Automated billing','Tenant portal','Maintenance tracking','Financial reports'],'rentals','rentsasa',1],
 ['SerixPay Gateway','One API for M-Pesa, banks, and cards.',['Multi-bank integration','Real-time processing','Fraud detection','Compliance'],'payments','serixpay',0],
 ['SoftPOS','Run your whole business from one POS.',['Sales & checkout','Inventory tracking','Multi-branch','Reports & insights'],'softpos','softpos',0],
 ['Express SoftPOS','Collect payments on any Android phone.',['Tap & Go cards','M-Pesa & Airtel','Digital receipts','Field collections'],'express-softpos','express',0],
 ['Serix Parking','Normal, Enterprise & Intelligent tiers.',['Entry & exit control','Ticketing','M-Pesa payments','Live occupancy'],'parking','parking',1],
 ['OneAccess','Visitor management with verification.',['Digital check-in','ID verification','Vehicle logging','Badge printing'],'visitor','oneaccess',2],
 ['Serix Guard','Every guard and checkpoint, accounted for.',['Digital roll-call','Incident reports','Real-time monitoring','Scheduling'],'guard','guard',2],
 ['Serix Rollcall','Time, attendance & leave in one place.',['Biometric clock-in','Shift scheduling','Leave management','Payroll exports'],'rollcall','rollcall',2],
 ['SmartTag School','Every student safe, every parent sure.',['RFID attendance','Pick-up & drop-off','Parent app','Digital wallets'],'smarttag','smarttag',2],
 ['SMS Campaigns','Reach every customer in seconds.',['Bulk messaging','Survey tools','Analytics','Campaign scheduling'],'sms','sms',3],
 ['Insurance Agent 360','Agents, policies, and claims — unified.',['Client management','Policy tracking','Commission calc','Sales pipeline'],'insurance','insurance',3],
 ['Cybersecurity','Kaspersky & SentinelOne, managed.',['Endpoint protection','Autonomous EDR','Licensing & renewals','Deployment & support'],'cybersecurity','cybersecurity',4],
 ['Hardware & Devices','Laptops, meters, POS equipment & more.',['Laptops & computers','Electricity meters','POS terminals','Warranty support'],'hardware','hardware',4],
 ['Asset Management','Track, audit & depreciate every fixed asset.',['Barcode & RFID tagging','Check-in / check-out','Depreciation & reports','Maintenance schedules'],'asset-management','asset',1],
 ['Access Control','Doors, gates & turnstiles — installed and supported.',['Biometric & card readers','Turnstiles & barriers','Site survey & install','Maintenance & support'],'access-control','access-control',2],
 ['Ewarranty','Digital warranties, registration & claims.',['Digital warranty cards','Product registration','Expiry reminders','Claims management'],'ewarranty','ewarranty',0],
 ['AI & Automation','Put the busywork on autopilot',['Workflow automation','AI assistants','Document AI','Forecasting'],'ai','ai',3,1]
];
const G=[['Payments & retail',['SerixPay Gateway','SoftPOS','Express SoftPOS','Ewarranty']],['Property & assets',['Rentsasa','Serix Parking','Asset Management']],['People & access',['OneAccess','Serix Guard','Serix Rollcall','SmartTag School','Access Control']],['Communications & tools',['SMS Campaigns','Insurance Agent 360','AI & Automation']],['IT & security',['Cybersecurity','Hardware & Devices']]];
const by=Object.fromEntries(P.map(p=>[p[0],p]));
const slug=s=>s.toLowerCase().replace(/[^a-z]+/g,'-');
const card=p=>`<article class="pc"><div class="vis">${p[6]?'<span class="new">New</span>':''}<img src="assets/figma-${p[4]}.webp" alt="" loading="lazy"></div><div class="t"><h4>${p[0]}${p[6]?'':'<sup>™</sup>'}</h4><p>${p[1]}</p></div><ul>${p[2].map(f=>`<li>${f}</li>`).join('')}</ul><a class="ex" href="${sol(p[3])}">Explore <span aria-hidden="true">→</span></a></article>`;
$('jump').innerHTML=G.map(([g,l],i)=>`<a class="tab" href="#g-${slug(g)}"><span><b>${g}</b><small>${l.join(' · ')}</small></span><span class="c">${l.length}</span><i class="bar" aria-hidden="true"><i></i></i></a>`).join('');
$('groups').innerHTML=G.map(([g,l])=>`<section class="grp" id="g-${slug(g)}"><header><h3>${g}</h3></header><div class="cards">${l.map((n,i)=>card(by[n]).replace('<article class="pc"',`<article class="pc" style="--i:${i}"`)).join('')}</div></section>`).join('');
/* bands span the viewport: tell each group how far it sits from the left edge */
{const GS=[...$('groups').children];const fit=()=>GS.forEach(g=>g.style.setProperty('--gx',g.getBoundingClientRect().left+'px'));fit();addEventListener('resize',fit);
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&'IntersectionObserver' in window){document.documentElement.classList.add('rv');
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -18% 0px'});GS.forEach(g=>io.observe(g))}}
/* category rail: highlight the group being read, show progress through it, jump on click */
{const TB=[...$('jump').children],GR=[...$('groups').children],rm=matchMedia('(prefers-reduced-motion: reduce)').matches;let cur=-1,queued=false;
 function spy(){queued=false;const line=innerHeight*.38;let act=0;GR.forEach((g,i)=>{if(g.getBoundingClientRect().top<line)act=i});
  TB.forEach((t,i)=>{const r=GR[i].getBoundingClientRect();t.style.setProperty('--p',Math.max(0,Math.min(1,(line-r.top)/r.height)).toFixed(3))});
  if(act!==cur){cur=act;TB.forEach((t,i)=>{t.classList.toggle('on',i===act);if(i===act)t.setAttribute('aria-current','location');else t.removeAttribute('aria-current')});
   const tabs=$('jump');if(tabs.scrollWidth>tabs.clientWidth)tabs.scrollTo({left:TB[act].offsetLeft-16,behavior:rm?'auto':'smooth'})}}
 addEventListener('scroll',()=>{if(!queued){queued=true;requestAnimationFrame(spy)}},{passive:true});addEventListener('resize',spy);spy();
 $('jump').addEventListener('click',e=>{const a=e.target.closest('a');if(!a)return;e.preventDefault();const g=document.querySelector(a.getAttribute('href'));
  g.scrollIntoView({behavior:rm?'auto':'smooth',block:'start'});history.replaceState(null,'',a.getAttribute('href'))})}

const mq=(el,html)=>{const ul=`<ul>${html}</ul>`;el.innerHTML=ul+ul.replace('<ul>','<ul aria-hidden="true">')};
mq($('mqC'),['CFAO','Bob Morgan Security','Powerstar Supermarket','Amaco','Tsavo','Sheer Logic','Premier Bank','Hotpoint','Hisense','KulmiPay'].map(x=>`<li>${x}</li>`).join(''));
mq($('mqB'),[['IandM','I&M Bank'],['dtb','Diamond Trust Bank'],['absa','Absa Bank'],['kcb','KCB Bank'],['stanbic','Stanbic Bank'],['coop','Co-operative Bank'],['ncba','NCBA Bank'],['equity','Equity Bank'],['mpesa','M-Pesa']].map(([f,a])=>`<li><img src="assets/bank-${f}.png" alt="${a}"></li>`).join(''));

const Q=[["We've cut down on admin time by over 60%. Serix handles scheduling, invoicing, and even lease renewals automatically — our team finally focuses on residents, not paperwork.",'Olivia J.','Office Manager','60% less admin time'],
["Serix has completely streamlined how we manage our rental units. From automated rent collection to maintenance tracking, it's made life easier for our whole team.",'Daniel K.','Property Manager'],
["The dashboard is a game-changer. I can view occupancy, rent status, and issue logs across all my buildings in real time.",'Greg W.','Property Manager'],
["As a tenant, communication has never been smoother. I report issues, track updates, and pay rent online. It's all just… easy.",'Aisha M.','Tenant'],
["We run several small shops, and Serix has made lease tracking and maintenance requests so simple. Fewer phone calls, happier tenants.",'Michelle T.','Property Owner'],
["The support team is fantastic, and the platform keeps getting better. Highly recommend for anyone managing mixed-use properties.",'Reece L.','Real Estate']];
$('qs').innerHTML=Q.map(([t,n,r,k])=>`<figure class="q">${k?`<span class="kpi">${k}</span>`:''}<blockquote>${t}</blockquote><footer><i aria-hidden="true">${n.split(' ').map(x=>x[0]).join('')}</i><div><b>${n}</b><span>${r}</span></div></footer></figure>`).join('');

const F=[['What services does Serix offer?','We provide a range of technology solutions including Rental Management Systems, SMS & Email Marketing Platforms, Payment Gateway Integration, Security Management Systems, and custom software development. Each product is designed to help businesses automate operations and scale efficiently.'],
['How long does it take to implement a solution?',"Implementation timelines vary depending on the product. Our ready-to-use platforms like SMS Campaign and Rental Management can be set up within 24-48 hours. Custom development projects typically take 4-12 weeks depending on complexity. We'll provide a detailed timeline during our initial consultation."],
['Is my data secure?','Absolutely. We use industry-standard encryption for all data storage and transmission. Our systems are hosted on secure cloud infrastructure with regular backups, access controls, and compliance with data protection regulations. Your business data and customer information are always protected.'],
['What payment integrations do you support?','Our Payment Gateway integrates with major banks and mobile money providers across East Africa including M-Pesa, Airtel Money, Equity, KCB, Co-operative Bank, and more. We also support international payments via Stripe, PayPal, and Pesapal.'],
['Do you offer custom software development?','Yes! Beyond our ready-made products, we build custom solutions tailored to your specific business needs. Whether you need a mobile app, web application, API integration, or a complete enterprise system, our development team can bring your vision to life.'],
['What kind of support do you provide?','We offer 24/7 technical support for all our products. This includes email support, phone assistance, and remote troubleshooting. Enterprise clients also get access to a dedicated account manager and priority response times.'],
['Can I try before I commit?','Yes. Most of our products offer a free trial or demo period so you can explore the features before making a decision. Contact our sales team to schedule a personalized demo or request trial access.'],
['How do I get started?','Getting started is easy. Simply reach out to us via email at info@serix.co.ke or use the contact form on our website. Our team will schedule a consultation to understand your needs and recommend the best solution for your business.']];
$('faq').innerHTML=F.map(([q,a],i)=>`<details${i?'':' open'}><summary>${q}</summary><div class="fa"><p>${a}</p></div></details>`).join('');
Serix.acc($('faq'));

$('copyEmail').addEventListener('click',async e=>{const b=e.currentTarget;try{await navigator.clipboard.writeText('info@serix.co.ke');b.textContent='Email copied'}catch(_){b.textContent='info@serix.co.ke'}});

const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
/* pinned hero only on wide, non-portrait screens; tall portrait tablets get the stacked layout */
const wide=()=>innerWidth>900&&innerHeight<=innerWidth*1.15;
const hero=$('hero'),copy=$('copy'),pn=$('panelC'),st=$('strip');
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),ease=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;

/* the five photos, each captioned with its own product and live tagline */
const PH=[['ke-sms-market-phone-sm.webp','SMS Campaigns','Reach every customer in seconds.','sms'],
['ke-office-lobby-sm.webp','OneAccess','Visitor management with verification.','visitor'],
['ke-pay-tap-card-sm.webp','SerixPay Gateway','One API for M-Pesa, banks, and cards.','payments'],
['ke-school-classroom-sm.webp','SmartTag School','Every student safe, every parent sure.','smarttag'],
['ke-rent-building-sm.webp','Rentsasa','Rental management that runs itself.','rentals']];
st.innerHTML=PH.map(([f,n,t,u])=>`<li><img src="assets/${f}" alt=""><div class="cap"><i class="ln" aria-hidden="true"></i><a href="${sol(u)}">${n}</a><span>${t}</span></div></li>`).join('');
const LI=[...st.children];

const cols=Serix.cols;
const drawC=cols($('cvC'),26,0),drawD=cols($('cvD'),26,2);

/* logo orbs: the blue and yellow circles of the Serix mark, drifting and overlapping */
const O1=document.querySelector('.orbs .o1'),O2=document.querySelector('.orbs .o2');
function orbs(t){const sg=$('stage'),W=sg.clientWidth||innerWidth,H=Math.min(sg.clientHeight||innerHeight,innerHeight*1.2),a=O1.offsetWidth,b=O2.offsetWidth;
 const sr=sg.getBoundingClientRect(),ir=IMG[2].getBoundingClientRect(),py=ir.top-sr.top+ir.height*.45;
 const d=.5+.5*Math.sin(t*.16);
 O1.style.transform=`translate(${W*(.5-.1*d+.05*Math.sin(t*.07))-a/2}px,${H*(.34+.05*Math.sin(t*.11+1))-a/2}px)`;
 O2.style.transform=`translate(${W*(.6+.16*d+.08*Math.sin(t*.09+2))-b/2}px,${py+H*(.04*Math.cos(t*.13)-.04*(1-d))-b/2}px)`}

/* moving payments: points of light travel along curved paths and land on the photos */
const pc=$('cvP'),px=pc.getContext('2d'),IMG=LI.map(li=>li.querySelector('img'));let CW=0,CH=0,DPR=1;const PK=[],PU=[];let nextSpawn=0;
function sizeP(){const sg=$('stage');DPR=Math.min(2,devicePixelRatio||1);CW=sg.clientWidth;CH=sg.clientHeight;pc.width=Math.round(CW*DPR);pc.height=Math.round(CH*DPR);pc.style.width=CW+'px';pc.style.height=CH+'px'}
const bz=(a,b,c,d,u)=>{const v=1-u;return v*v*v*a+3*v*v*u*b+3*v*u*u*c+u*u*u*d};
function targets(cr){return IMG.map((m,i)=>{const r=m.getBoundingClientRect();return {i,x:r.left+r.width/2-cr.left,y:r.top-cr.top+3,ok:r.right>cr.left+8&&r.left<cr.right-8&&r.top<cr.bottom-20&&r.bottom>cr.top}})}
function spawn(now,T){const ok=T.filter(x=>x.ok);if(!ok.length)return;const g=ok[Math.random()*ok.length|0],side=Math.random()<.5?-1:1;
 PK.push({i:g.i,side,sy:CH*(.12+.5*Math.random()),k1:.18+.22*Math.random(),k2:.08+.14*Math.random(),k3:.22+.18*Math.random(),t0:now,dur:4400+2600*Math.random()})}
function drawP(now){const cr=pc.getBoundingClientRect(),T=targets(cr);
 if(now>nextSpawn&&PK.length<9){spawn(now,T);nextSpawn=now+650+550*Math.random()}
 px.setTransform(DPR,0,0,DPR,0,0);px.clearRect(0,0,CW,CH);px.lineCap='round';
 for(let n=PK.length-1;n>=0;n--){const k=PK[n],g=T[k.i],tt=(now-k.t0)/k.dur;
  if(tt>=1){PK.splice(n,1);PU.push({i:k.i,t0:now});continue}
  const sx=k.side<0?-30:CW+30,sy=k.sy,ex=g.x,ey=g.y,c1x=sx-k.side*CW*k.k1,c1y=sy+CH*.04,c2x=ex+k.side*CW*k.k2,c2y=ey-CH*k.k3;
  const P=u=>[bz(sx,c1x,c2x,ex,u),bz(sy,c1y,c2y,ey,u)],u=tt<.5?2*tt*tt:1-Math.pow(-2*tt+2,2)/2,env=Math.sin(Math.PI*Math.min(1,tt*1.15));
  px.beginPath();for(let j=0;j<=24;j++){const q=P(j/24);j?px.lineTo(q[0],q[1]):px.moveTo(q[0],q[1])}
  px.strokeStyle=`rgba(160,190,255,${(.1*env).toFixed(3)})`;px.lineWidth=1;px.stroke();
  for(let j=1;j<=14;j++){const a=P(Math.max(0,u-.09*(1-(j-1)/14))),b=P(Math.max(0,u-.09*(1-j/14)));
   px.beginPath();px.moveTo(a[0],a[1]);px.lineTo(b[0],b[1]);px.strokeStyle=`rgba(225,235,255,${(.55*j/14).toFixed(3)})`;px.lineWidth=.6+1.6*j/14;px.stroke()}
  const h=P(u),gl=px.createRadialGradient(h[0],h[1],0,h[0],h[1],12);gl.addColorStop(0,'rgba(255,255,255,.9)');gl.addColorStop(.25,'rgba(190,210,255,.45)');gl.addColorStop(1,'rgba(190,210,255,0)');
  px.fillStyle=gl;px.beginPath();px.arc(h[0],h[1],12,0,7);px.fill()}
 for(let n=PU.length-1;n>=0;n--){const q=PU[n],g=T[q.i],tt=(now-q.t0)/900;if(tt>=1){PU.splice(n,1);continue}
  px.beginPath();px.arc(g.x,g.y,4+20*tt,0,7);px.strokeStyle=`rgba(255,190,22,${(.85*(1-tt)).toFixed(3)})`;px.lineWidth=1.5;px.stroke();
  px.beginPath();px.arc(g.x,g.y,3,0,7);px.fillStyle=`rgba(255,190,22,${(1-tt).toFixed(3)})`;px.fill()}}
let mx=null,mxT=null;
hero.addEventListener('pointermove',e=>{const r=hero.getBoundingClientRect();mxT=cl((e.clientX-r.left)/r.width)});
hero.addEventListener('pointerleave',()=>{mxT=null});

/* stacked layout: captions draw in as each photo scrolls into view */
const capIO=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');capIO.unobserve(x.target)}}),{threshold:.6});
function layout(){const flow=!wide()||reduce;hero.classList.toggle('flow',flow);lastKey='';if(flow)pc.style.left=pc.style.top='0px';
 if(flow){copy.style.cssText=pn.style.cssText=st.style.cssText=$('shade').style.cssText=$('fhead').style.cssText=$('fcta').style.cssText='';LI.forEach(li=>{li.style.cssText='';li.querySelector('img').style.cssText='';li.querySelector('.cap').style.cssText='';if(reduce)li.classList.add('in');else capIO.observe(li)})}}

/* pinned layout: one scroll progress drives everything */
function prog(){const r=hero.getBoundingClientRect(),pin=Math.max(1,r.height-innerHeight);return cl(-r.top/pin)}
let dimNow=0,lastKey='';
let fitKey='',FIT=null;document.fonts&&document.fonts.ready.then(()=>{fitKey='';lastKey='';apply()});
function apply(){
 if(hero.classList.contains('flow'))return;
 const p=prog(),key=p.toFixed(4)+'|'+innerWidth+'|'+innerHeight;if(key===lastKey)return;lastKey=key;
 const f=ease(cl(p/.6)),fade=cl((p-.06)/.3);
 copy.style.transform=`translateY(${-ease(fade)*110}px)`;copy.style.opacity=String(1-fade);copy.style.visibility=fade>.98?'hidden':'';
 const m=f*12;pn.style.inset=`${m}px`;pn.style.borderRadius=`${34*f}px`;pc.style.left=pc.style.top=`${-m}px`;
 $('shade').style.opacity=String(f);dimNow=f;
 const ph=pn.clientHeight,ih=LI[0].querySelector('img').offsetHeight||260,ch=Math.max(...LI.map(li=>li.querySelector('.cap').offsetHeight))||110;
 /* stack: heading, photos, captions, button; centre it in the panel, dropping the description if it can't fit */
 const FH=$('fhead'),FC=$('fcta');
 if(fitKey!==innerWidth+'x'+innerHeight){fitKey=innerWidth+'x'+innerHeight;FH.classList.remove('tight');
  /* roomy spacing first; if it won't fit, drop the description, then tighten the spacing */
  const ah=FC.offsetHeight,room=ph,trial=(g1,g2,t,bt)=>{const fh=FH.offsetHeight;return {fh,ah,G1:g1,G2:g2,TOP:t,BOT:bt,need:fh+g1+ih+ch+g2+ah}},fits=o=>o.need+24<=room-o.TOP-o.BOT;
  let o=trial(28,26,96,20);if(!fits(o)){FH.classList.add('tight');o=trial(28,26,96,20);if(!fits(o))o=trial(16,14,78,12)}FIT=o}
 const {fh,G1,G2,TOP,BOT,need}=FIT;
 const top0=Math.min(copy.offsetTop+copy.offsetHeight+36,ph-ih*.55),top1=TOP+fh+G1+Math.max(0,(ph-TOP-BOT-need)/2);
 const ha=ease(cl((p-.42)/.16)),ca=ease(cl((p-.8)/.1));
 FH.style.top=(top1-G1-fh)+'px';FH.style.opacity=String(ha);FH.style.transform=`translateY(${(1-ha)*16}px)`;FH.style.visibility=ha>0?'visible':'hidden';
 FC.style.top=(top1+ih+ch+G2)+'px';FC.style.opacity=String(ca);FC.style.transform=`translateY(${(1-ca)*12}px)`;FC.style.visibility=ca>0?'visible':'hidden';
 st.style.top=(top0+(top1-top0)*f)+'px';
 LI.forEach((li,i)=>{const d=i-2;li.style.transform=`translate(${d*f*14}px,${Math.abs(d)*14*(1-f)}px)`;
  li.querySelector('img').style.transform=`rotate(${d*3*(1-f)}deg) scale(${1+.04*f})`;
  const s0=.6+Math.abs(d)*.045,l=cl((p-s0)/.1),t=cl((p-s0-.07)/.1),c=li.querySelector('.cap');
  c.style.setProperty('--l',l.toFixed(3));c.style.setProperty('--t',t.toFixed(3));c.style.visibility=l>0?'visible':'hidden'})
}
let t0=performance.now(),vis={c:true,d:false};
const io=new IntersectionObserver(es=>es.forEach(x=>vis[x.target.id==='cvC'?'c':'d']=x.isIntersecting));io.observe($('cvC'));io.observe($('cvD'));
function frame(now){const t=(now-t0)/1000;apply();
 mx=mxT==null?(mx==null?null:(Math.abs(mx-.5)<.01?null:mx+(.5-mx)*.03)):(mx==null?mxT:mx+(mxT-mx)*.08);
if(vis.c){orbs(t+20);drawP(now)}
 if(vis.c)drawC(t+4,mx,hero.classList.contains('flow')?.35:dimNow);if(vis.d)drawD(t+9,null,0);
 requestAnimationFrame(frame)}
layout();sizeP();orbs(20);new ResizeObserver(()=>{sizeP();orbs(20)}).observe($('stage'));
addEventListener('resize',()=>{lastKey='';fitKey='';layout();sizeP();orbs(20);apply()});
addEventListener('scroll',()=>{if(reduce)apply()},{passive:true});
drawC(4,null,hero.classList.contains('flow')?.35:0);drawD(9,null,0);apply();
if(!reduce)requestAnimationFrame(frame);
document.fonts&&document.fonts.ready.then(()=>{lastKey='';apply();sizeP();orbs(20)});

}
