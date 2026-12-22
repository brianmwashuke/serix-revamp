/* Inner-page behaviour: walkthrough, tabs and the contact form.
   Each part only runs if its section is on the page. */
{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* demo links remember which service to preselect on the contact page */
document.addEventListener('click',e=>{const a=e.target.closest('[data-service]');if(a){try{sessionStorage.setItem('serix-service',a.dataset.service)}catch(_){}}});

/* walkthrough: the step nearest the middle of the screen drives the sticky stage */
/* runs only when every step has its own screen; otherwise the steps stay stacked */
{const W=$('.walk');if(W&&[...W.querySelectorAll('.step')].every(s=>s.querySelector('.scr'))){
 const steps=$$('.walk .step'),stage=W.querySelector('.stage'),prog=W.querySelector('.prog');
 document.documentElement.classList.add('js-walk');
 /* the stage shows a copy of each step's screen; the copies are hidden from screen readers */
 steps.forEach((s,i)=>{const c=s.querySelector('.scr').cloneNode(true);c.setAttribute('aria-hidden','true');c.dataset.i=i;stage.insertBefore(c,prog)});
 prog.innerHTML=steps.map(()=>'<i></i>').join('');
 const scr=[...stage.querySelectorAll('.scr')],bars=[...prog.children];
 const set=k=>{steps.forEach((s,i)=>s.classList.toggle('on',i===k));scr.forEach((s,i)=>s.classList.toggle('on',i===k));bars.forEach((b,i)=>b.classList.toggle('on',i<=k))};
 set(0);
 /* the active step is the one whose centre is nearest the centre of the sticky screen card */
 let cur=0,q=0;const pick=()=>{q=0;const r=stage.getBoundingClientRect(),c=r.top+r.height/2;let k=0,d=1e9;
  steps.forEach((s,i)=>{const b=s.getBoundingClientRect(),x=Math.abs(b.top+b.height/2-c);if(x<d){d=x;k=i}});if(k!==cur){cur=k;set(k)}};
 addEventListener('scroll',()=>{if(!q)q=requestAnimationFrame(pick)},{passive:true});addEventListener('resize',pick);pick()}}

/* tabs: arrow keys move between tabs, as in a native tab control */
$$('.ptabs').forEach(box=>{const T=[...box.querySelectorAll('[role=tab]')],P=T.map(t=>document.getElementById(t.getAttribute('aria-controls')));
 const pick=(k,focus)=>{T.forEach((t,i)=>{const on=i===k;t.setAttribute('aria-selected',String(on));t.tabIndex=on?0:-1;P[i].hidden=!on});if(focus)T[k].focus();
  if(box.querySelector('[role=tablist]').scrollWidth>box.querySelector('[role=tablist]').clientWidth)T[k].scrollIntoView({block:'nearest',inline:'center',behavior:reduce?'auto':'smooth'})};
 T.forEach((t,i)=>{t.addEventListener('click',()=>pick(i));t.addEventListener('keydown',e=>{const n=T.length;let k=null;
  if(e.key==='ArrowRight')k=(i+1)%n;else if(e.key==='ArrowLeft')k=(i-1+n)%n;else if(e.key==='Home')k=0;else if(e.key==='End')k=n-1;
  if(k!=null){e.preventDefault();pick(k,true)}})})});

/* contact form: checks each field, then shows a preview notice; nothing is sent */
{const F=$('#cform');if(F){
 const sel=$('#c-service');try{const s=sessionStorage.getItem('serix-service');if(s&&[...sel.options].some(o=>o.value===s))sel.value=s;sessionStorage.removeItem('serix-service')}catch(_){}
 const rules={'c-name':v=>v.trim()?'':'Enter your name.','c-email':v=>!v.trim()?'Enter your email address.':/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim())?'':'Enter an email address like name@company.co.ke.',
  'c-phone':v=>!v.trim()?'Enter your phone number.':/^[+()\d\s-]{7,}$/.test(v.trim())?'':'Enter a phone number using digits, spaces or +.','c-service':v=>v?'':'Choose a service.','c-message':v=>v.trim()?'':'Tell us how we can help.'};
 const check=id=>{const el=document.getElementById(id),m=rules[id](el.value),box=el.closest('.fld'),er=box.querySelector('.err');er.textContent=m;box.classList.toggle('bad',!!m);el.setAttribute('aria-invalid',String(!!m));return !m};
 Object.keys(rules).forEach(id=>{const el=document.getElementById(id);el.addEventListener('blur',()=>{if(el.value||el.closest('.fld').classList.contains('bad'))check(id)});el.addEventListener('input',()=>{if(el.closest('.fld').classList.contains('bad'))check(id)})});
 F.addEventListener('submit',e=>{e.preventDefault();const bad=Object.keys(rules).filter(id=>!check(id));const ok=$('#c-sent');
  if(bad.length){ok.hidden=true;document.getElementById(bad[0]).focus();return}
  ok.hidden=false;ok.textContent='Preview only: nothing was sent. On the live site this message would go to the Serix team, who respond within one business day.';F.reset();ok.focus()})}}
}
