(function(){
const nav=document.querySelector('.navigation'),toggle=document.querySelector('.menu-toggle');
toggle?.addEventListener('click',function(){const opened=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(opened));toggle.textContent=opened?'Close':'Menu'});
nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.textContent='Menu'}));
const filterButtons=[...document.querySelectorAll('.filter')],cards=[...document.querySelectorAll('.skill-card')],note=document.getElementById('results-note');
function filter(domain){let count=0;cards.forEach(card=>{const visible=domain==='all'||card.dataset.domain.split(' ').includes(domain);card.hidden=!visible;if(visible)count++});filterButtons.forEach(btn=>{const selected=btn.dataset.filter===domain;btn.setAttribute('aria-pressed',String(selected));btn.classList.toggle('active',selected)});if(note)note.textContent=domain==='all'?count+' skill categories':count+' matching '+(count===1?'category':'categories')}
filterButtons.forEach(btn=>btn.addEventListener('click',()=>filter(btn.dataset.filter)));filter('all');
if('IntersectionObserver' in window){const linkMap=new Map([...document.querySelectorAll('.navigation a[href^="#"]')].map(a=>[a.getAttribute('href').slice(1),a]));const observer=new IntersectionObserver((entries)=>{for(const entry of entries){if(entry.isIntersecting){for(const a of linkMap.values()){a.classList.remove('active');a.removeAttribute('aria-current')}const a=linkMap.get(entry.target.id);if(a){a.classList.add('active');a.setAttribute('aria-current','location')}}}},{rootMargin:'-18% 0px -54% 0px',threshold:0});for(const key of linkMap.keys()){const section=document.getElementById(key);if(section)observer.observe(section)}}
const role=document.getElementById('rotating-role');const roles=['ITAM Expert','ITOM and Discovery Practitioner','CMDB/CSDM Specialist'];let i=0;
if(role&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){setInterval(()=>{i=(i+1)%roles.length;role.textContent=roles[i]},3200)}
let feedbackTimer;function feedback(message){const el=document.getElementById('feedback');if(!el)return;el.textContent=message;clearTimeout(feedbackTimer);feedbackTimer=setTimeout(()=>{el.textContent=''},2500)}
document.querySelectorAll('[data-copy]').forEach(b=>b.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(b.dataset.copy);feedback('Copied to clipboard')}catch{feedback('Please select and copy the contact detail.')}}))
document.querySelectorAll('[data-print]').forEach(b=>b.addEventListener('click',()=>window.print()));
})();
