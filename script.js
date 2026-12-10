/* Wabui Nelson | site interaction */
const themeToggle=document.getElementById('themeToggle');
function setTheme(theme){document.body.setAttribute('data-theme',theme);if(themeToggle){themeToggle.textContent=theme==='dark'?'☀ Light mode':'☾ Dark mode';themeToggle.setAttribute('aria-pressed',String(theme==='dark'));}}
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

(async function gallery(){if(page!=='projects.html')return;
const rows=[
 ['profile/wabui-nelson-profile.webp','Professional portrait','Profile','Supplied portrait'],
 ['profile/wabui-nelson-profile-alternate.webp','Alternate portrait','Profile','Supplied portrait'],
 ['portfolio/house-construction-tiled-roof.webp','Residential construction','Construction','@engnelson3'],
 ['portfolio/site-worker-membrane-installation.webp','On-site membrane installation','Construction','@engnelson3'],
 ['portfolio/hollow-block-slab-site-progress.webp','Hollow-block slab progress','Structural works','@engnelson3'],
 ['portfolio/hollow-block-slab-formwork.webp','Slab formwork and reinforcement','Structural works','@engnelson3'],
 ['portfolio/slab-timber-shoring.webp','Slab timber shoring','Structural works','@engnelson3'],
 ['portfolio/blockwork-building-under-construction.webp','Building under construction','Construction','@engnelson3'],
 ['portfolio/brick-residential-walls.webp','Residential brickwork','Construction','@engnelson3'],
 ['portfolio/blockwork-perimeter-wall-angle-01.webp','Perimeter wall construction','Walls and fencing','@engnelson3'],
 ['portfolio/blockwork-perimeter-wall-angle-02.webp','Perimeter wall – alternate view','Walls and fencing','@engnelson3'],
 ['portfolio/three-storey-building-front-concept.webp','Three-storey building concept – front','Architectural designs','@engnelson3'],
 ['portfolio/three-storey-building-side-concept.webp','Three-storey building concept – side','Architectural designs','@engnelson3']
 ];

const grid=document.querySelector('.project-grid');if(!grid)return;
const make=(tag,cls,txt)=>{const el=document.createElement(tag);if(cls)el.className=cls;if(txt)el.textContent=txt;return el;};
const load=([path,title,category,source])=>new Promise(resolve=>{const im=new Image();im.onload=()=>resolve({im,path,title,category,source});im.onerror=()=>resolve(null);im.src='images/'+path;});
const available=(await Promise.all(rows.filter(x=>x[2]!=='Profile').map(load))).filter(Boolean);if(available.length<2)return;
grid.replaceChildren();
const controls=make('div','project-filters');controls.style.cssText='display:flex;gap:8px;flex-wrap:wrap;margin:0 0 24px';
for(const cat of ['All',...new Set(available.map(x=>x.category))]){const b=make('button','filter-btn',cat);b.type='button';b.setAttribute('aria-pressed',String(cat==='All'));b.addEventListener('click',()=>{for(const other of controls.children)other.setAttribute('aria-pressed',String(other===b));for(const card of grid.children)card.hidden=cat!=='All'&&card.dataset.category!==cat;});controls.append(b);}
for(const {im,title,category,source} of available){const card=make('article','card project-card');card.dataset.category=category;im.alt=title;im.loading='lazy';const picture=make('div','project-img');picture.append(im,make('span','tag',category));const body=make('div','card-body');body.append(make('h3','',title),make('div','meta','Supplied example · '+source));card.append(picture,body);grid.append(card);}grid.before(controls);
})();
