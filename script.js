
const themeToggle=document.getElementById('themeToggle');
function setTheme(theme){document.body.setAttribute('data-theme',theme);if(themeToggle)themeToggle.textContent=theme==='dark'?'☀ Light mode':'☾ Dark mode';}
if(themeToggle)themeToggle.addEventListener('click',()=>setTheme(document.body.getAttribute('data-theme')==='dark'?'light':'dark'));
const menuToggle=document.getElementById('menuToggle'), navlinks=document.getElementById('navlinks');
if(menuToggle&&navlinks)menuToggle.addEventListener('click',()=>navlinks.classList.toggle('open'));
if(navlinks)navlinks.querySelectorAll('a').forEach(a=>{if(a.dataset.page===location.pathname.split('/').pop())a.classList.add('active');a.addEventListener('click',()=>navlinks.classList.remove('open'));});
document.querySelectorAll('.filter-btn').forEach(btn=>btn.addEventListener('click',()=>{document.querySelectorAll('.filter-btn').forEach(b=>b.classList.remove('active'));btn.classList.add('active');const f=btn.dataset.filter;document.querySelectorAll('.project-card').forEach(c=>c.style.display=(f==='all'||c.dataset.category===f)?'':'none');}));
const year=document.getElementById('year');if(year)year.textContent=new Date().getFullYear();
const quoteForm=document.getElementById('quoteForm');
if(quoteForm)quoteForm.addEventListener('submit',e=>{e.preventDefault();const v=id=>document.getElementById(id).value.trim();const msg=`Hello Wabui Nelson, I would like to enquire about a project.\\n\\nName: ${v('name')}\\nPhone: ${v('phone')}\\nProject type: ${v('type')}\\nLocation: ${v('location')||'Not provided'}\\nDetails: ${v('details')}`;window.open('https://wa.me/256780122634?text='+encodeURIComponent(msg),'_blank','noopener');});
const chatForm=document.getElementById('chatForm');
if(chatForm)chatForm.addEventListener('submit',e=>{e.preventDefault();const input=document.getElementById('chatInput'),body=document.getElementById('chatBody'),q=input.value.trim();if(!q)return;const user=document.createElement('div');user.className='bubble user';user.textContent=q;body.appendChild(user);const answer=document.createElement('div');answer.className='bubble bot';const allowed=/civil|engineer|construction|building|architect|architecture|foundation|concrete|drainage|road|bridge|site|structur|design|roof|column|beam|project|material|survey|quantity|cement|brick|water|soil|safety|permit|plan|renovat|estimate|cost|budget/i.test(q);answer.textContent=allowed?'Thanks for your question. The live AI assistant has not been connected yet, so I cannot generate a reliable technical answer in this demo. Please use the Contact page to ask Wabui Nelson directly. For structural safety, calculations, site-specific design, or approvals, consult a qualified professional.':'This consultation assistant is limited to civil engineering, construction, building design and architecture topics. Please ask a question related to those areas.';body.appendChild(answer);input.value='';body.scrollTop=body.scrollHeight;});


/* Uploaded-media support: preserves the existing site until local files arrive. */
(async function localMedia(){
 const page=location.pathname.split('/').pop()||'index.html';
 if(!['index.html','projects.html','services.html'].includes(page))return;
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
 const entries=rows.map(([path,title,category,source])=>({path:'images/'+path,title,category,source,media:'image'}));
 const load=item=>new Promise(resolve=>{const im=new Image();im.onload=()=>resolve({item,im});im.onerror=()=>resolve(null);im.src=item.path;});
 const available=(await Promise.all(entries.map(load))).filter(Boolean);
 if(!available.length)return;
 const find=stem=>available.find(x=>x.item.path.includes('/'+stem+'.'));
 const make=(tag,cls,txt)=>{const el=document.createElement(tag);if(cls)el.className=cls;if(txt)el.textContent=txt;return el;};
 const replace=(selector,stem)=>{const el=document.querySelector(selector),x=find(stem);if(!el||!x)return false;el.src=x.item.path;el.alt=x.item.title;return true;};
 if(page==='index.html'){
   if(replace('.profile-photo img','wabui-nelson-profile'))document.querySelector('.professional-note')?.remove();
   if(replace('.hero-image img','house-construction-tiled-roof')){const label=document.querySelector('.hero-image-label');if(label)label.textContent='Residential construction · @engnelson3';}
 }
 if(page==='services.html'){
   const stems=['three-storey-building-front-concept','blockwork-building-under-construction','slab-timber-shoring','blockwork-perimeter-wall-angle-01','house-construction-tiled-roof','site-worker-membrane-installation'];
   document.querySelectorAll('main .grid-3 .card').forEach((card,i)=>{const x=find(stems[i]);if(!x)return;const im=x.im;im.alt=x.item.title;im.style.cssText='width:100%;height:190px;object-fit:contain;background:var(--cream)';card.prepend(im);card.querySelector('.card-body')?.append(make('p','meta','Supplied example · '+x.item.source));});
 }
 if(page==='projects.html'){
   const items=available.filter(x=>x.item.category!=='Profile');if(!items.length)return;
   const grid=document.querySelector('.project-grid');if(!grid)return;
   const wrap=make('section');wrap.append(make('h2','','Construction photographs and design examples'),make('p','','Supplied material is credited below. Ownership and project completion have not been independently verified. Concepts are illustrative.'));
   const controls=make('div');controls.style.cssText='display:flex;gap:8px;flex-wrap:wrap;margin:20px 0';
   const gallery=make('div');gallery.style.cssText='display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr));gap:18px';
   for(const category of ['All',...new Set(items.map(x=>x.item.category))]){const btn=make('button','filter-btn',category);btn.type='button';btn.setAttribute('aria-pressed',String(category==='All'));btn.addEventListener('click',()=>{for(const b of controls.children){b.setAttribute('aria-pressed',String(b===btn));b.classList.toggle('active',b===btn);}for(const c of gallery.children)c.hidden=category!=='All'&&c.dataset.category!==category;});if(category==='All')btn.classList.add('active');controls.append(btn);}
   for(const {item,im} of items){const card=make('article','card');card.dataset.category=item.category;im.alt=item.title;im.loading='lazy';im.style.cssText='width:100%;height:240px;object-fit:contain;background:var(--cream)';const body=make('div','card-body');body.append(make('p','meta',item.category),make('h3','',item.title),make('p','meta','Source: '+item.source));card.append(im,body);gallery.append(card);}
   wrap.append(controls,gallery);grid.before(wrap);grid.style.display='none';const filters=document.querySelector('.project-filters');if(filters)filters.style.display='none';const notice=grid.parentElement?.querySelector('.notice');if(notice)notice.style.display='none';
 }
})();
