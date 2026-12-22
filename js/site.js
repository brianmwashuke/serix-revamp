/* Shared by every page: logo, header, mobile menu, footer, theme switch,
   header states, FAQ accordion, newsletter preview and the pixel-glow columns.
   Pages set <html data-page="..." data-root="../"> (root only for pages in a subfolder). */
(function(){
const R=document.documentElement,root=R.dataset.root||'',page=R.dataset.page||'',home=page==='home';
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const LIVE='https://serix.co.ke/';
/* pages built in this concept; every other link still goes to the live site */
const BUILT=new Set(['about','contact','customers','partners','terms','privacy','refund','coming-soon',
 ...['rentals','payments','softpos','express-softpos','ewarranty','parking','asset-management','visitor','guard','rollcall','smarttag','access-control','sms','insurance','ai','cybersecurity','hardware'].map(x=>'solutions/'+x)]);
const href=p=>BUILT.has(p)?root+p+'.html':LIVE+p;
const H=a=>home?a:root+'index.html'+a;

const SPRITE='<svg class="sprite" aria-hidden="true" focusable="false"><symbol id="serix-logo" viewBox="0 0 323.35 105.96"><path fill-rule="evenodd" style="fill:var(--lg-y,#ffbe16)" d="M22.52,58.55l6.25,11.98c2.09,4,9.69,2.43,10.64-2.21l1.37-6.66c.72-3.52,4.66-6.33,8.87-6.33h25.55c6.2,0,8.88,5.79,4.66,10.1l-19.2,19.65-15.56,15.93c-6.44,6.59-18.03,6.59-22.15,0l-9.94-15.93L.77,65.43c-2.68-4.32,2.03-10.1,8.23-10.1h7.39C19.15,55.33,21.49,56.55,22.52,58.55Z"/><path fill-rule="evenodd" style="fill:var(--lg-b,#0132b8)" d="M71.24,47.41l-6.25-11.98c-2.08-4.01-9.68-2.43-10.63,2.2l-1.37,6.67c-.72,3.52-4.66,6.33-8.87,6.33h-25.55c-6.2,0-8.88-5.79-4.66-10.11l19.2-19.65,15.56-15.92c6.44-6.6,18.03-6.6,22.15,0l9.94,15.92,12.24,19.66c2.68,4.31-2.03,10.1-8.23,10.1h-7.39C74.62,50.63,72.28,49.4,71.24,47.41Z"/><g style="fill:var(--lg-w,#13140f)"><path d="M135.61,56.17l-7.56-1.81q-2.83-.71-4.85-2.12t-2.01-3.33,2.01-3.13,5.45-1.31q2.93,0,5.5,1.21,2.57,1.21,4.19,4.24l11.29-4.94q-1.81-3.84-4.84-6.31-3.02-2.47-7.16-3.68-4.14-1.21-9.28-1.21-5.55,0-10.14,1.92-4.59,1.91-7.26,5.34-2.68,3.43-2.67,8.07,0,4.14,2.06,7.32,2.07,3.17,5.4,5.24,3.33,2.07,7.06,2.88l6.06,1.31q2.11.4,4.13,1.06,2.02.65,3.38,1.81,1.36,1.16,1.36,3.18,0,2.83-2.62,3.89-2.63,1.05-5.85,1.05-3.94,0-6.86-1.86-2.93-1.87-4.64-5.5l-11.8,5.14q1.41,3.74,4.33,6.86,2.93,3.13,7.62,5.05,4.69,1.91,11.35,1.92,6.05,0,10.99-2.07,4.95-2.07,7.87-5.85,2.93-3.79,2.93-8.83,0-5.65-3.89-9.68Q143.28,57.99,135.61,56.17Z"/><path d="M195.43,37.31q-5.65-3.53-13.92-3.53-7.66,0-13.62,3.78t-9.38,10.04-3.43,13.62q0,7.87,3.48,14.02,3.49,6.16,9.59,9.68,6.1,3.53,13.87,3.54,8.57,0,14.42-3.69,5.85-3.68,9.49-10.03l-10.7-5.25q-1.81,3.13-5.04,5.19-3.23,2.07-7.97,2.07-4.04,0-7.32-1.86-3.27-1.87-5.19-5.45c-.81-1.51-1.33-3.26-1.63-5.2h38.55q.1-.5.2-1.66c.07-.77.11-1.7.11-2.77q0-7.17-2.93-13.07Q201.08,40.84,195.43,37.31ZM168.59,54.86c.28-.94.6-1.84,1.02-2.67q1.82-3.58,4.99-5.6,3.18-2.02,7.01-2.02,2.93,0,5.2.96,2.27.96,3.88,2.47,1.62,1.52,2.53,3.33.9,1.82,1,3.53H168.59Z"/><path d="M242.34,33.88q-3.33,0-6.25,1.11t-5.1,2.98-3.48,4.28h-.8v-6.86h-12.41v51.45h13.21v-25.62q0-4.24,1.52-7.62,1.51-3.38,4.39-5.35,2.87-1.96,6.8-1.96,2.33,0,4.39.55,2.07.56,4.19,1.36v-13.21c-.81-.34-1.75-.61-2.82-.81Q244.36,33.88,242.34,33.88Z"/><rect x="254.25" y="35.39" width="13.21" height="51.45"/><path d="M260.9,12.69q-3.53,0-6.05,2.48t-2.52,6,2.52,6.05,6.05,2.52,6.01-2.52,2.47-6.05-2.47-6T260.9,12.69Z"/><polygon points="323.35 35.39 307.21 35.39 297.75 50.56 287.63 35.39 272 35.39 289.77 60.7 271.9 86.84 287.53 86.84 297.52 71.37 307.71 86.84 323.35 86.84 305.27 60.72 323.35 35.39"/></g></symbol></svg>';
/* A <base> tag (the 404 page on GitHub Pages) re-roots "#id" links, so point the logo at this document explicitly */
const self_=document.querySelector('base')?location.href.split('#')[0]:'';
const mark=`<svg class="lg" viewBox="0 0 323.35 105.96" aria-hidden="true" focusable="false"><use href="${self_}#serix-logo"/></svg>`;
const logo=`<a class="logo" href="${home?'#top':root+'index.html'}" aria-label="Serix home">${mark}</a>`;
const start=href('contact');

/* header menus: wording and grouping follow the live site's dropdowns */
const I={building:'<rect x="4.5" y="3" width="15" height="18" rx="2"/><path d="M9 7h1M14 7h1M9 11h1M14 11h1M9 15h1M14 15h1M10.5 21v-3h3v3"/>',
 phone:'<rect x="6.5" y="2.5" width="11" height="19" rx="2.5"/><path d="M11 18h2"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 box:'<path d="M21 7.5l-9-4.5-9 4.5 9 4.5z"/><path d="M3 7.5v9l9 4.5 9-4.5v-9M12 12v9"/>',
 card:'<rect x="2.5" y="5" width="19" height="14" rx="2.5"/><path d="M2.5 10h19M6.5 15h4"/>',
 tap:'<path d="M7 8.5a5 5 0 0 1 0 7M10.5 6a8.5 8.5 0 0 1 0 12M14 3.5a12 12 0 0 1 0 17"/>',
 car:'<path d="M5 17H3.5v-4l2-5A2 2 0 0 1 7.4 6.5h9.2a2 2 0 0 1 1.9 1.5l2 5v4H19M9 17h6"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/><path d="M3.5 12.5h17"/>',
 shield:'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
 users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.6a3.5 3.5 0 0 1 0 6.8M18 14a6.5 6.5 0 0 1 3.5 6"/>',
 cap:'<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5M22 9v6"/>',
 lock:'<rect x="4.5" y="10.5" width="15" height="10.5" rx="2.5"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/>',
 door:'<path d="M5 21V4.5A1.5 1.5 0 0 1 6.5 3h11A1.5 1.5 0 0 1 19 4.5V21M3 21h18M14.5 12v.01"/>',
 msg:'<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9.5h8M8 12.5h5"/>',
 brief:'<rect x="3" y="7" width="18" height="13" rx="2.5"/><path d="M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7M3 12.5h18"/>',
 laptop:'<rect x="5" y="5" width="14" height="10" rx="1.5"/><path d="M3 19h18l-2-4H5z"/>',
 badge:'<circle cx="12" cy="12" r="9"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
 spark:'<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/>',
 star:'<path d="M12 3l2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3l-5.5 2.9 1-6.2L3 9.6l6.2-.9z"/>',
 link:'<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
 doc:'<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>',
 api:'<path d="M8 8l-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14"/>',
 term:'<rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M7 9l3 3-3 3M12.5 15H17"/>',
 help:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6v.6M12 17v.01"/>'};
const ic=k=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${I[k]}</svg>`;
const chev='<svg class="cv" viewBox="0 0 12 12" aria-hidden="true" focusable="false"><path d="M3 4.5L6 7.5 9 4.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const MSOL=[['Operations',[['Rentsasa','Rental & property management','rentals','building'],['SoftPOS','Point of sale for business','softpos','phone'],['Serix Rollcall','Time, attendance & leave','rollcall','clock'],['Asset Management','Barcode & RFID asset tracking','asset-management','box']]],
 ['Payments',[['SerixPay Gateway','Cards, M-Pesa & bank API','payments','card'],['Express SoftPOS','Collect on any phone','express-softpos','tap'],['Serix Parking','Parking management tiers','parking','car']]],
 ['Security & Access',[['Serix Guard','Guard & patrol management','guard','shield'],['OneAccess','Visitor management','visitor','users'],['SmartTag School','RFID attendance & wallets','smarttag','cap'],['Cybersecurity','Kaspersky · SentinelOne','cybersecurity','lock'],['Access Control','Biometric, card & turnstile installs','access-control','door']]],
 ['Grow & Equip',[['SMS Campaigns','Bulk messaging & surveys','sms','msg'],['Insurance Agent 360','Agent & policy management','insurance','brief'],['Hardware & Devices','Laptops, meters, POS gear','hardware','laptop'],['Ewarranty','Digital warranties & claims','ewarranty','badge']]]]
 .map(([g,L])=>[g,L.map(([n,d,p,i])=>[n,d,'solutions/'+p,i])]);
const MCO=[['About Us','Learn more about our story and team','about','users'],['Customer Stories',"See how we've helped our clients succeed",'customers','star'],['Partners','The technology & security partners we build with','partners','link']];
const MRES=[['Documentation','Complete API docs, guides, and tutorials','doc'],['API Management','Comprehensive API gateway with rate limiting and analytics','api'],['Developer Portal','SDKs, documentation, and integration tools','term'],['Help Center','24/7 support and knowledge base','help']].map(([n,d,i])=>[n,d,'coming-soon',i]);
const cur=p=>p===page&&p!=='coming-soon'?' aria-current="page"':'';
const item=([n,d,p,i])=>`<li><a class="di" href="${href(p)}"${cur(p)}><i>${ic(i)}</i><span><b>${n}</b><small>${d}</small></span></a></li>`;
const groups=()=>MSOL.map(([g,L])=>`<div><p class="ddg">${g}</p><ul>${L.map(item).join('')}</ul></div>`).join('');
const grp=page.startsWith('solutions/')?'sol':['about','customers','partners'].includes(page)?'co':'';
const TOPS=[['sol','Solutions'],['co','Company'],['res','Resources']];
const PANEL={
 sol:`<div class="dd dd-sol" id="dd-sol" hidden><div class="ddh"><div><p class="ddt">Our Solutions</p><p class="dds">One platform, seventeen products — built for East Africa</p></div><a class="ddm" href="${H('#solutions')}">Explore all</a></div>
  <div class="ddb"><a class="ddf" href="${href('solutions/ai')}"${cur('solutions/ai')}><span class="ddf-top"><i>${ic('spark')}</i><em>New</em></span><span class="ddf-tx"><span class="k">AI & Automation</span><b>Put the busywork on autopilot</b><small>Workflow automation, AI assistants, document AI & forecasting — built into how you work.</small></span><span class="go">Explore AI</span></a>
  <div class="ddc">${groups()}</div></div>
  <div class="ddx"><i>${ic('spark')}</i><p><b>Not sure which solution fits?</b><small>Let us help you find the right tools</small></p><a class="btn pri" href="${start}">Schedule a demo</a></div></div>`,
 co:`<div class="dd dd-s" id="dd-co" hidden><p class="ddt">Company</p><p class="dds">Learn more about who we are</p><ul>${MCO.map(item).join('')}</ul><div class="ddq"><span>Have questions?</span><a href="${start}">Contact us</a></div></div>`,
 res:`<div class="dd dd-s" id="dd-res" hidden><p class="ddt">Resources</p><p class="dds">Everything you need to get started</p><ul>${MRES.map(item).join('')}</ul><div class="ddq"><span><b>Need help?</b> Our team is here for you</span><a href="${start}">Contact Support</a></div></div>`};
const dnav=TOPS.map(([k,n])=>`<div class="ni"><button class="nt${grp===k?' cur':''}" type="button" aria-expanded="false" aria-controls="dd-${k}">${n}${chev}</button>${PANEL[k]}</div>`).join('');
const MBODY={
 sol:`<a class="mai" href="${href('solutions/ai')}"${cur('solutions/ai')}><i>${ic('spark')}</i><span><b>AI & Automation <em>New</em></b><small>Workflows, assistants & document AI</small></span></a>${groups()}`,
 co:`<ul>${MCO.map(item).join('')}</ul>`,
 res:`<ul>${MRES.map(item).join('')}</ul>`};
const mlinks=TOPS.map(([k,n])=>`<div class="mg"><button class="mgt" type="button" aria-expanded="false" aria-controls="mg-${k}">${n}${chev}</button><div class="mgb" id="mg-${k}" hidden>${MBODY[k]}</div></div>`).join('');

function header(){
 const hd=document.getElementById('hd');if(!hd||hd.dataset.done)return;hd.dataset.done=1;
 document.body.insertAdjacentHTML('afterbegin',SPRITE);
 hd.innerHTML=`<div class="bar">${logo}<nav aria-label="Main">${dnav}</nav><button class="thm" type="button" aria-label="Dark theme" aria-pressed="false"><svg class="moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11z"/></svg><svg class="sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6"/></svg></button><a class="btn pri" href="${start}">Get Started</a><button class="mnu" type="button" aria-expanded="false" aria-controls="mnav" aria-label="Open menu"><span></span><span></span></button></div><nav class="mnav" id="mnav" aria-label="Mobile" hidden>${mlinks}<a class="btn pri" href="${start}">Get Started</a></nav>`;
}

const SOL=[['Rentsasa Rentals','rentals'],['SerixPay Gateway','payments'],['SoftPOS','softpos'],['Express SoftPOS','express-softpos'],['Serix Parking','parking'],['OneAccess Visitor','visitor'],['Serix Guard','guard'],['Serix Rollcall','rollcall'],['SmartTag School','smarttag'],['SMS Campaigns','sms'],['Insurance Agent 360','insurance'],['Asset Management','asset-management'],['Access Control','access-control'],['Cybersecurity','cybersecurity'],['Hardware & Devices','hardware'],['Ewarranty','ewarranty']];
const CO=[['About Us','about'],['Customer Stories','customers'],['Partners','partners'],['Contact','contact'],['Terms of Service','terms'],['Privacy Policy','privacy'],['Refund Policy','refund']];
const li=([t,p])=>`<li><a href="${href(p)}">${t}</a></li>`;
function footer(){
 const f=document.getElementById('ft');if(!f||f.dataset.done)return;f.dataset.done=1;
 f.innerHTML=`<div class="wrap"><div class="fcols">
  <div>${logo}<p style="margin-top:18px;font-size:17px;font-weight:700;letter-spacing:-.02em">We are always here when you need us.</p>
   <div class="reach"><div><span>Write to us</span>info@serix.co.ke</div><div><span>Call us</span>+(254) 743 770 216</div><div><span>Our office</span>Liaison House, State House Avenue</div></div></div>
  <div><h4>Solutions</h4><ul>${SOL.map(([t,u])=>li([t,'solutions/'+u])).join('')}</ul></div>
  <div><h4>Company</h4><ul>${CO.map(li).join('')}</ul></div>
  <div><h4>Platform</h4><ul>${['Core Infrastructure','API Management','Developer Portal','Analytics Engine','Security Framework'].map(x=>`<li><a href="${href('coming-soon')}">${x}</a></li>`).join('')}<li><a href="${href('solutions/ai')}">AI & Automation</a></li></ul></div>
  <div><h4>Newsletter</h4><p style="font-size:15px">Sign up to the Serix newsletter for product updates and insights.</p>
   <form class="nl" id="nl"><input id="nlEmail" type="email" placeholder="Enter your email" aria-label="Email address" autocomplete="email"><button type="submit" aria-label="Subscribe to newsletter">→</button></form>
   <p id="nlmsg" role="status"></p>
   <p class="fine">By continuing, you agree to Serix Terms of Use and Privacy Policy.</p></div>
 </div><div class="base"><span>© 2026 Serix. All rights reserved. · Privacy · Terms</span><span>Kenya (English)</span></div></div>`;
 document.getElementById('nl').addEventListener('submit',e=>{e.preventDefault();document.getElementById('nlmsg').textContent='Preview only: nothing was sent.'});
}

/* theme switch: circular reveal from the button where supported; choice kept if storage allows */
function theme(){const B=document.querySelector('.thm');if(!B)return;const sync=()=>B.setAttribute('aria-pressed',String(R.dataset.theme==='dark'));sync();
 const set=d=>{if(d)R.dataset.theme='dark';else delete R.dataset.theme;sync();try{localStorage.setItem('serix-theme',d?'dark':'light')}catch(e){}};
 B.addEventListener('click',()=>{const d=R.dataset.theme!=='dark';
  if(!document.startViewTransition||reduce){set(d);return}
  const r=B.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2,rad=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y));
  document.startViewTransition(()=>set(d)).ready.then(()=>R.animate({clipPath:[`circle(0px at ${x}px ${y}px)`,`circle(${rad}px at ${x}px ${y}px)`]},{duration:700,easing:'cubic-bezier(.2,.8,.2,1)',pseudoElement:'::view-transition-new(root)'})).catch(()=>{})})}

/* mobile menu */
function menu(){const M=document.querySelector('.mnu'),N=document.getElementById('mnav');if(!M)return;
 const set=o=>{M.setAttribute('aria-expanded',String(o));M.setAttribute('aria-label',o?'Close menu':'Open menu');N.hidden=!o};
 M.addEventListener('click',()=>set(N.hidden));
 N.addEventListener('click',e=>{if(e.target.closest('a'))set(false)});
 addEventListener('keydown',e=>{if(e.key==='Escape'&&!N.hidden){set(false);M.focus()}});
 document.addEventListener('click',e=>{if(!N.hidden&&!e.target.closest('#hd'))set(false)});
 matchMedia('(min-width:821px)').addEventListener('change',e=>{if(e.matches)set(false)})}

/* header menus: open on click, or on hover where a mouse is used; Esc, an outside click or tabbing away closes */
function menus(){const hd=document.getElementById('hd');if(!hd)return;
 const T=[...hd.querySelectorAll('.nt')],P=t=>document.getElementById(t.getAttribute('aria-controls')),hov=matchMedia('(hover:hover) and (pointer:fine)');
 let on=null,tm=0,at=0;
 const place=(t,p)=>{if(!p.classList.contains('dd-s'))return;p.style.left='0px';const o=p.offsetParent.getBoundingClientRect(),r=t.getBoundingClientRect(),w=p.offsetWidth;
  p.style.left=(cl(r.left+r.width/2-w/2,12,innerWidth-12-w)-o.left)+'px'};
 const close=f=>{clearTimeout(tm);if(!on)return;const t=on;on=null;t.setAttribute('aria-expanded','false');P(t).hidden=true;if(f)t.focus()};
 const open=t=>{clearTimeout(tm);if(on===t)return;close();on=t;t.setAttribute('aria-expanded','true');const p=P(t);p.hidden=false;place(t,p);at=performance.now()};
 T.forEach(t=>{const p=P(t);
  t.addEventListener('click',()=>{if(on!==t)open(t);else if(performance.now()-at>450)close()});
  t.addEventListener('mouseenter',()=>{if(!hov.matches)return;clearTimeout(tm);tm=setTimeout(()=>open(t),on?0:80)});
  for(const el of [t,p]){el.addEventListener('mouseleave',()=>{if(!hov.matches)return;clearTimeout(tm);tm=setTimeout(close,240)});
   el.addEventListener('mouseenter',()=>{if(on===t)clearTimeout(tm)})}
  p.addEventListener('click',e=>{if(e.target.closest('a'))close()})});
 addEventListener('keydown',e=>{if(e.key==='Escape'&&on)close(true)});
 document.addEventListener('click',e=>{if(on&&!e.target.closest('.ni'))close()});
 hd.addEventListener('focusout',e=>{const n=e.relatedTarget;if(on&&n&&!on.parentNode.contains(n))close()});
 addEventListener('resize',()=>close());
 /* mobile menu sections */
 hd.querySelectorAll('.mgt').forEach(b=>b.addEventListener('click',()=>{const o=b.getAttribute('aria-expanded')!=='true';b.setAttribute('aria-expanded',String(o));document.getElementById(b.getAttribute('aria-controls')).hidden=!o}))}

/* header: frosted once scrolled; dark glass while it sits over an element marked data-hd-dark */
let DZ=[];
function hdState(){const hd=document.getElementById('hd');if(!hd)return;hd.classList.toggle('sc',scrollY>8);
 hd.classList.toggle('dk',DZ.some(z=>{const r=z.getBoundingClientRect();return r.top<70&&r.bottom>70}))}

/* FAQ accordion: one answer open at a time, heights animate open and shut */
function acc(box){const D=[...box.querySelectorAll('details')],dur=reduce?0:420,ease='cubic-bezier(.2,.8,.2,1)';
 const shut=d=>{const f=d.querySelector('.fa');d.classList.add('closing');const a=f.animate({height:[f.offsetHeight+'px','0px'],opacity:[1,0]},{duration:dur,easing:ease});a.onfinish=()=>{d.open=false;d.classList.remove('closing')}};
 const show=d=>{d.open=true;const f=d.querySelector('.fa');f.animate({height:['0px',f.scrollHeight+'px'],opacity:[0,1]},{duration:dur,easing:ease})};
 D.forEach(d=>d.querySelector('summary').addEventListener('click',e=>{e.preventDefault();if(d.classList.contains('closing'))return;
  if(d.open){shut(d);return}D.forEach(o=>{if(o!==d&&o.open&&!o.classList.contains('closing'))shut(o)});show(d)}))}

/* pixel columns, drawn on a tiny canvas and stretched so the browser blurs them.
   Each column pulses, a light sweep crosses every few seconds, light rises up
   the columns, and the hero columns lean toward the pointer. */
function cols(cv,n,seed){const ctx=cv.getContext('2d'),H=40;cv.width=n;cv.height=H;
 const sp=Array.from({length:n},(_,i)=>.35+((i*7919+seed*31)%97)/97*.9),ph=Array.from({length:n},(_,i)=>((i*104729+seed*17)%89)/89);
 return (t,mx,dim)=>{ctx.clearRect(0,0,n,H);const sweep=(t*3.2)%(n+14)-7;
  for(let i=0;i<n;i++){
   const slow=.5+.5*Math.sin(t*.45+i*.9+seed)*Math.sin(t*.27+i*.37);
   const wave=.5+.5*Math.sin(t*1.25-i*.42+seed);
   const sw=Math.exp(-((i-sweep)**2)/4);
   const pt=mx==null?0:Math.exp(-((i/(n-1)-mx)**2)/.006);
   const a=cl((.12+.5*slow+.3*wave*wave+.45*sw+.45*pt)*(1-.35*dim));
   const top=cl(.62-.42*a,.12,.8);
   const g=ctx.createLinearGradient(0,0,0,H);
   g.addColorStop(0,'rgba(2,8,66,1)');g.addColorStop(top,`rgba(1,${34+a*30|0},${140+a*70|0},1)`);
   g.addColorStop(1,`rgb(${24+a*70|0},${72+a*96|0},255)`);
   ctx.fillStyle=g;ctx.fillRect(i,0,1,H);
   const y=H-((t*sp[i]*7+ph[i]*H*1.6)%(H*1.6)),k=.14+.26*a;
   for(let j=0;j<8;j++){ctx.fillStyle=`rgba(200,218,255,${(k*(1-j/8)).toFixed(3)})`;ctx.fillRect(i,y+j,1,1)}
  }}}

/* glow panels on inner pages: any canvas.glow animates while on screen */
function glows(){const C=[...document.querySelectorAll('canvas.glow')];if(!C.length)return;
 const G=C.map((c,i)=>({c,d:cols(c,26,i*3+1),v:false}));G.forEach((g,i)=>g.d(4+i*5,null,0));
 if(reduce||!('IntersectionObserver' in window))return;
 const io=new IntersectionObserver(es=>es.forEach(e=>{const g=G.find(g=>g.c===e.target);if(g)g.v=e.isIntersecting}));G.forEach(g=>io.observe(g.c));
 const t0=performance.now();(function f(now){const t=(now-t0)/1000;G.forEach((g,i)=>{if(g.v)g.d(t+4+i*5,null,0)});requestAnimationFrame(f)})(t0)}

/* reveal: elements marked .rv-i slide in as they enter (instant with reduced motion) */
function reveal(){const E=[...document.querySelectorAll('[data-rv]')];if(!E.length)return;
 if(reduce||!('IntersectionObserver' in window)){E.forEach(e=>e.classList.add('in'));return}
 R.classList.add('rv');const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -12% 0px'});E.forEach(e=>io.observe(e))}

header();theme();menu();menus();
document.addEventListener('DOMContentLoaded',()=>{footer();DZ=[...document.querySelectorAll('[data-hd-dark]')];hdState();glows();reveal()});
addEventListener('scroll',()=>requestAnimationFrame(hdState),{passive:true});addEventListener('resize',hdState);
window.Serix={root,href,reduce,cl,cols,acc,hdState};
})();
