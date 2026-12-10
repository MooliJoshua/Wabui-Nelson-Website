/* Wabui Nelson | site interaction */
const themeToggle=document.getElementById('themeToggle');
function setTheme(theme){document.body.setAttribute('data-theme',theme);if(themeToggle){themeToggle.setAttribute('aria-label',theme==='dark'?'Switch to light mode':'Switch to dark mode');themeToggle.setAttribute('aria-pressed',String(theme==='dark'));}}
let savedTheme;try{savedTheme=localStorage.getItem('nelson-theme');}catch(e){}
setTheme(savedTheme==='dark'?'dark':'light');
themeToggle?.addEventListener('click',()=>{const t=document.body.dataset.theme==='dark'?'light':'dark';setTheme(t);try{localStorage.setItem('nelson-theme',t);}catch(e){}});
const menuToggle=document.getElementById('menuToggle'),navlinks=document.getElementById('navlinks');
function setMenu(open){navlinks?.classList.toggle('open',open);menuToggle?.setAttribute('aria-expanded',String(open));menuToggle?.setAttribute('aria-label',open?'Close menu':'Open menu');}
menuToggle?.setAttribute('aria-controls','navlinks');setMenu(false);
menuToggle?.addEventListener('click',()=>setMenu(!navlinks?.classList.contains('open')));
const page=location.pathname.split('/').pop()||'index.html';
navlinks?.querySelectorAll('a').forEach(a=>{if(a.dataset.page===page){a.classList.add('active');a.setAttribute('aria-current','page');}a.addEventListener('click',()=>setMenu(false));});
document.addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false);});
const year=document.getElementById('year');if(year)year.textContent=new Date().getFullYear();
const value=id=>document.getElementById(id)?.value.trim()||'';
function whatsapp(message){window.open('https://wa.me/256780122634?text='+encodeURIComponent(message),'_blank','noopener,noreferrer');}
document.getElementById('quoteForm')?.addEventListener('submit',e=>{e.preventDefault();whatsapp(['Hello Wabui Nelson, I would like to enquire about a project.','','Name: '+value('name'),'Phone: '+value('phone'),'Project type: '+value('type'),'Location: '+(value('location')||'Not provided'),'Details: '+value('details')].join('\n'));});
document.getElementById('consultForm')?.addEventListener('submit',e=>{e.preventDefault();whatsapp(['Hello Wabui Nelson, I have an engineering or design question.','','Name: '+value('consultName'),'Question: '+value('consultQuestion')].join('\n'));});


/* Static gallery filters — all published image files are stored locally. */
const filters=[...document.querySelectorAll('.gallery-section [data-filter]')];
const cards=[...document.querySelectorAll('.gallery-section [data-category]')];
for(const button of filters)button.addEventListener('click',()=>{const category=button.dataset.filter;for(const other of filters)other.setAttribute('aria-pressed',String(other===button));for(const card of cards)card.hidden=category!=='all'&&card.dataset.category!==category;});

/* Use newly supplied original portraits as soon as they exist; retain verified fallback otherwise. */
document.querySelectorAll('img[data-portrait-src]').forEach(el=>{const next=new Image();next.onload=()=>{el.src=next.src;};next.src=el.dataset.portraitSrc;});
