const menuButton=document.querySelector('.menu-toggle');
const menu=document.querySelector('.site-nav');
function closeMenu(){menuButton?.setAttribute('aria-expanded','false');menu?.classList.remove('is-open');}
menuButton?.addEventListener('click',()=>{
 const open=menuButton.getAttribute('aria-expanded')!=='true';
 menuButton.setAttribute('aria-expanded',String(open));menu.classList.toggle('is-open',open);
});
menu?.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape' && menuButton?.getAttribute('aria-expanded')==='true'){closeMenu();menuButton.focus();}});
document.addEventListener('click',e=>{if(menu?.classList.contains('is-open')&&!e.target.closest('.site-header'))closeMenu();});
window.matchMedia('(min-width: 761px)').addEventListener('change',e=>{if(e.matches)closeMenu();});
const filters=[...document.querySelectorAll('[data-filter]')];
const cards=[...document.querySelectorAll('.project-card')];
filters.forEach(button=>button.addEventListener('click',()=>{
 filters.forEach(b=>{const selected=b===button;b.classList.toggle('active',selected);b.setAttribute('aria-pressed',String(selected));});
 let count=0;cards.forEach(card=>{const show=button.dataset.filter==='all'||card.dataset.category===button.dataset.filter;card.hidden=!show;if(show)count++;});
 const output=document.querySelector('.result-count');if(output)output.textContent=`${count} ${count===1?'project':'projects'}`;
}));
document.querySelector('.copy-email')?.addEventListener('click',async e=>{
 const button=e.currentTarget;const output=document.querySelector('.copy-feedback');
 try{await navigator.clipboard.writeText(button.dataset.email);button.textContent='Copied';output.textContent='Email address copied to clipboard.';setTimeout(()=>{button.textContent='Copy email';output.textContent='';},3000);}
 catch{output.textContent=`Copy this address: ${button.dataset.email}`;}
});
if('IntersectionObserver' in window){
 const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){document.querySelectorAll('.site-nav a[href*="#"]').forEach(a=>a.classList.toggle('current',a.hash===`#${entry.target.id}`));}});},{rootMargin:'-15% 0px -60% 0px'});
 document.querySelectorAll('main > section[id]').forEach(section=>observer.observe(section));
}
