document.querySelectorAll('.mw').forEach(w=>{const b=w.querySelector('.mb'),m=w.querySelector('.mn'),i=[...m.querySelectorAll('[role=menuitem]')];
const set=(o,f)=>{m.classList.toggle('off',!o);b.setAttribute('aria-expanded',o);if(f)(o?i[0]:b).focus()};
b.onclick=()=>set(m.classList.contains('off'),true);
b.onkeydown=e=>{if(e.key==='ArrowDown'){e.preventDefault();set(true,true)}};
m.onkeydown=e=>{const n=i.indexOf(document.activeElement);const k={ArrowDown:(n+1)%i.length,ArrowUp:(n-1+i.length)%i.length,Home:0,End:i.length-1}[e.key];if(k!==undefined){e.preventDefault();i[k].focus()}if(e.key==='Escape')set(false,true);if(e.key==='Tab')set(false)};
i.forEach(x=>x.onclick=()=>x.getAttribute('aria-disabled')||set(false,true));
document.addEventListener('pointerdown',e=>{if(!w.contains(e.target))set(false)})});
document.querySelectorAll('form').forEach(f=>{const m=f.querySelector('[type=email]'),x=f.querySelector('.x'),s=f.querySelector('[role=status]');
f.onsubmit=e=>{e.preventDefault();const ok=/^\S+@\S+\.\S+$/.test(m.value);m.setAttribute('aria-invalid',!ok);x.textContent=ok?'':'Enter a full email address, such as sam@example.com.';s.textContent=ok?'Invite sent to '+m.value+' (preview only, nothing was sent).':'';if(!ok)m.focus()};
f.onreset=()=>{m.setAttribute('aria-invalid',false);x.textContent='';s.textContent='';setTimeout(()=>m.value='')}});
document.querySelectorAll('.rt').forEach(r=>{const[a,l,o]=['.er','.ld','.ok'].map(q=>r.querySelector(q));r.querySelector('.ry').onclick=()=>{a.hidden=true;l.hidden=false;r.setAttribute('aria-busy',true);setTimeout(()=>{l.hidden=true;o.hidden=false;r.removeAttribute('aria-busy');o.focus()},1500)}});

document.querySelectorAll('.rh').forEach(p=>{const s=p.parentElement.querySelector('select'),t={Reviewer:'Reviewers can approve pages but not edit projects.',Editor:'Editors can change projects and approve pages.',Admin:'Admins can do everything, including managing people.'},u=()=>p.textContent=t[s.value];s.addEventListener('change',u);s.form.addEventListener('reset',()=>setTimeout(u));u()});

document.querySelectorAll('.ch').forEach(g=>{const D=[[62,66,71,78,84,92],[48,52,50,58,63,66],[30,33,39,41,44,47],[20,19,24,26,25,31],[10,12,11,14,15,17]],M=['Jan','Feb','Mar','Apr','May','Jun'];
const draw=()=>{const W=g.clientWidth;if(!W)return;const X=i=>48+i*(W-64)/5,Y=v=>204-v*1.9;g.setAttribute('viewBox',`0 0 ${W} 240`);
g.innerHTML=[0,50,100].map(v=>`<line x1=36 x2=${W} y1=${Y(v)} y2=${Y(v)} style="stroke:var(--color-divider)"/><text x=28 y=${Y(v)+5} text-anchor=end>${v}</text>`).join('')+M.map((m,i)=>`<text x=${X(i)} y=232 text-anchor=middle>${m}</text>`).join('')+D.map((r,k)=>`<polyline fill=none style="stroke:var(--chart-${k+1})" stroke-width=2 stroke-linejoin=round points="${r.map((v,i)=>X(i)+','+Y(v)).join(' ')}"/><circle cx=${X(5)} cy=${Y(r[5])} r=4 style="fill:var(--chart-${k+1})"/>`).join('')};
new ResizeObserver(draw).observe(g);draw()});

const V=document.getElementById('v'),B=document.querySelectorAll('.bar,.pages-end');document.querySelectorAll('[data-set]').forEach(b=>b.onclick=()=>{V.dataset.v=b.dataset.set;B.forEach(x=>x.dataset.theme=b.dataset.set=='d'?'dark':'light');document.querySelectorAll('[data-set]').forEach(x=>x.setAttribute('aria-pressed',x==b))});

const RM=matchMedia('(prefers-reduced-motion:reduce)'),RUN='cubic-bezier(.6,0,.1,1)',OUT='cubic-bezier(.22,1,.36,1)';
const go=(e,k,o)=>{e.getAnimations().forEach(a=>a.cancel());return RM.matches?e.animate({opacity:[0,1]},150):e.animate(k,{fill:'backwards',easing:RUN,...o})};
document.querySelectorAll('.mo').forEach(m=>{const q=s=>m.querySelector(s),P=q('.ch1 button'),k=m.dataset.m;
if(k=='logo'){const L=brandLogo(q('svg'));m.logo=L;P.onclick=L.play}
if(k=='dur')P.onclick=()=>m.querySelectorAll('[data-d]').forEach(b=>go(b,{transform:['scaleX(0)','scaleX(1)']},{duration:+b.dataset.d}));
if(k=='story')P.onclick=()=>m.querySelectorAll('.pg').forEach(g=>{const c=+g.dataset.cx,n=+g.dataset.n,d=n*120;
if(g.dataset.k=='ride')go(g,{transform:[`translate(${-c-40}px,0)`,'translate(0,0)']},{duration:640,delay:d+480});
else go(g,[{transform:`translate(${-c-40}px,-190px) scale(.6)`,easing:RUN},{transform:'translate(0,-190px) scale(.6)',easing:RUN,offset:.62},{transform:'translate(0,0) scale(1)'}],{duration:1100,delay:d,easing:'linear'})});
if(k=='sel'){const b=[...m.querySelectorAll('.flt button')],i=q('.flt i'),at=(x,w)=>`translateX(${x}px) scaleX(${w})`;let c=0;const box=n=>({x:b[n].offsetLeft,w:b[n].offsetWidth}),put=()=>{const t=box(c);i.style.transform=at(t.x,t.w)};
b.forEach((e,n)=>e.onclick=()=>{if(n==c)return;const r=i.getBoundingClientRect(),f={x:r.left-i.parentElement.getBoundingClientRect().left,w:r.width},t=box(n);b[c].setAttribute('aria-pressed',false);e.setAttribute('aria-pressed',true);c=n;put();const l=Math.min(f.x,t.x),R=Math.max(f.x+f.w,t.x+t.w);go(i,{transform:[at(f.x,f.w),at(l,R-l),at(t.x,t.w)]},{duration:250})});new ResizeObserver(put).observe(q('.flt'));put()}
if(k=='prog'){let T=[];P.onclick=()=>{T.forEach(clearTimeout);T=[];const bar=q('.pgs i'),box=q('.pgs'),t=q('.pgt'),s=t.querySelector('span'),c=t.querySelector('path');bar.getAnimations().forEach(a=>a.cancel());bar.style.transition='none';bar.style.transform='scaleX(0)';bar.offsetWidth;bar.style.transition=RM.matches?'none':'transform .4s '+RUN;t.classList.add('on');s.textContent='Uploading 14 files';box.setAttribute('aria-valuenow',0);
[[100,4],[600,9],[1100,14]].forEach(([w,n])=>T.push(setTimeout(()=>{bar.style.transform=`scaleX(${n/14})`;box.setAttribute('aria-valuenow',Math.round(n/14*100))},w)));
T.push(setTimeout(()=>{t.classList.remove('on');s.textContent='14 files uploaded';go(c,{strokeDashoffset:[1,0]},{duration:250,easing:OUT})},1550))}}
});
const CO=new IntersectionObserver((E,o)=>E.forEach(x=>{if(!x.isIntersecting)return;o.unobserve(x.target);x.target.querySelectorAll('polyline').forEach(p=>{p.setAttribute('pathLength',1);p.style.strokeDasharray=1;go(p,{strokeDashoffset:[1,0]},{duration:400}).finished.then(()=>p.style.strokeDasharray='',()=>{})});x.target.querySelectorAll('circle').forEach(c=>c.animate({opacity:[0,1]},{duration:150,delay:RM.matches?0:400,fill:'backwards'}))}),{threshold:.5});document.querySelectorAll('.ch').forEach(c=>CO.observe(c));
document.querySelectorAll('.mo dialog').forEach(d=>{const m=d.closest('.mo'),s=m.querySelector('.dst');m.querySelector('.ch1 button').onclick=()=>{s.textContent='';const R=document.documentElement;R.style.setProperty('--sbw',innerWidth-R.clientWidth+'px');d.showModal()};d.addEventListener('click',e=>{const b=e.target.closest('button');if(b||e.target===d){d.close();if(b?.dataset.say)s.textContent=b.dataset.say}})});
