const $=(selector,root=document)=>root.querySelector(selector);
const icons={
 edit:'<path d="M4 5h16v14H4zM4 9h16M8 5v4m8-4v4M9 14l3-2 3 2-3 2z"/>',
 design:'<path d="m12 3 8 8-8 10-8-10 8-8zM12 3v8m0 5v5M4 11h4m8 0h4"/><circle cx="12" cy="13" r="2"/>',
 discord:'<path d="M5 7c5-3 9-3 14 0l2 10-5 3-2-3m-4 0-2 3-5-3L5 7zM8 17c3 1 5 1 8 0"/><path d="M9 12v1m6-1v1"/>',
 bot:'<rect x="4" y="6" width="16" height="14" rx="4"/><path d="M12 3v3M8 12v1m8-1v1m-6 3h4"/>',
 web:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18m-11 4-3 2 3 2m4-4 3 2-3 2"/>',
 instagram:'<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17 7h.01"/>',
 brand:'<path d="m12 3 3 6 6 3-6 3-3 6-3-6-6-3 6-3 3-6z"/>',
 game:'<path d="M7 7h10c3 0 4 4 5 8s-3 5-5 2l-2-2H9l-2 2c-2 3-6 2-5-2s2-8 5-8zM6 10v5m-2-2.5h4m8-.5h.01m3 2h.01"/>',
 appeal:'<path d="M5 4h14v16H5zM8 8h8M8 12h8M8 16h4"/>',
 security:'<path d="M12 2l8 4v6c0 5-8 10-8 10s-8-5-8-10V6l8-4zM9 12l2 2 4-4"/>',
 mod:'<path d="m12 3 9 5-9 5-9-5 9-5zM3 12l9 5 9-5M3 16l9 5 9-5"/>',
 valorant:'<path d="m3 4 9 10v6L3 10zm18 0-7 8 3 3 4-5z"/>'
};
const services=[
 {id:'editing',side:'studio',group:'Creative',icon:'edit',title:'Photo & Video Editing',desc:'Cinematic edits, reels, image retouching, and polished visual content.',items:['Short-form edits and reels','Photo retouching and enhancement','Gaming montages and promotional videos','Export for social media or other agreed formats']},
 {id:'design',side:'studio',group:'Creative',icon:'design',title:'Graphic Design',desc:'Distinctive posters, thumbnails, banners, and digital artwork.',items:['Social media graphics and thumbnails','Discord banners and profile graphics','Event, promotional, and launch posters','Custom layouts and visual assets']},
 {id:'server',side:'studio',group:'Development',icon:'discord',title:'Discord Server Development',desc:'Build a well-organized community with roles, permissions, and channels.',items:['Custom channel and category structure','Role hierarchy and permission configuration','Onboarding, tickets, and community setup','Moderation configuration for your own server']},
 {id:'bot',side:'studio',group:'Development',icon:'bot',title:'Custom Bot Development',desc:'Purpose-built Discord bots for your community and workflow.',items:['Slash commands and interactive menus','Ticketing and welcome workflows','Moderation and role automation for your server','Bot setup and integration guidance']},
 {id:'web',side:'studio',group:'Development',icon:'web',title:'Website Development',desc:'Modern, responsive websites for creators, teams, and businesses.',items:['Landing pages and portfolios','Community and business websites','Responsive design and interactive features','Deployment and maintenance discussion']},
 {id:'social',side:'studio',group:'Social',icon:'instagram',title:'Instagram Support',desc:'Improve your profile, content presentation, and account safety.',items:['Profile and bio presentation','Content and visual planning','Official account recovery guidance for your own account','Account security and privacy settings']},
 {id:'identity',side:'studio',group:'Creative',icon:'brand',title:'Brand Identity',desc:'Build a consistent, memorable look across your online presence.',items:['Logo and visual direction','Color and typography systems','Social media identity assets','Brand consistency guidance']},
 {id:'roblox',side:'tech',group:'Roblox',icon:'game',title:'Roblox Development',desc:'Build and refine your own Roblox experience with custom gameplay and UI.',items:['Roblox Studio game systems and UI','Bug fixes for your own experience','Performance and gameplay improvements','Authorized testing in private or development environments']},
 {id:'valorant',side:'tech',group:'Gaming',icon:'valorant',title:'Valorant Technical Support',desc:'Troubleshoot legitimate client, performance, and configuration issues.',items:['Game performance and settings guidance','Client troubleshooting and diagnostics','Official account support guidance','Recording and streaming setup']},
 ...[
 ['gta','GTA V','PC','Single-player customization and performance tuning.','Graphics and frame pacing review','Offline mod compatibility and backup planning'],
 ['freefire','Free Fire','Mobile','Build a comfortable HUD and capture your best matches.','Touch layout and sensitivity guidance','Mobile recording and highlight edits'],
 ['cod','Call of Duty','Multi-platform','Set up multiplayer, Warzone or Mobile for your device.','Controller and audio setup','Performance and connection troubleshooting'],
 ['bgmi','BGMI','Mobile','Set up gyro controls and record squad highlights.','Gyroscope and control layout review','Device performance and capture settings'],
 ['minecraft','Minecraft','Multi-platform','Plan a private world or a community server.','World backups and server permissions','Supported add-ons and resource packs'],
 ['fortnite','Fortnite','Multi-platform','Create a custom island or improve your recording setup.','Creative island layout planning','Replay editing and stream setup'],
 ['cs2','Counter-Strike 2','PC','Fine-tune your setup and review match footage.','Crosshair and video settings','Demo review and highlight editing'],
 ['apex','Apex Legends','Multi-platform','Configure audio, controls and team clips.','Controller and display settings','Squad montage editing'],
 ['pubgm','PUBG Mobile','Mobile','Personalize touch controls and optimize recording.','HUD and sensitivity setup','Gameplay capture and edit planning'],
 ['rocket','Rocket League','Multi-platform','Get a clearer view of the pitch and cut your best replays.','Camera and controller preferences','Replay exports and goal compilations']
 ].map(([id,title,group,desc,...items])=>({id,title,group,desc,items,icon:'game',side:'tech'})),
 {id:'appeal',side:'tech',group:'Support',icon:'appeal',title:'Ban Appeal Assistance',desc:'Prepare an honest, clear appeal for a restriction on your own account.',items:['Understand the official appeal process','Organize relevant evidence and dates','Draft a factual appeal to platform support','No guaranteed reinstatement or restriction evasion']},
 {id:'mods',side:'tech',group:'Gaming',icon:'mod',title:'Custom Mods & Add-ons',desc:'Approved modifications and custom content for games that support them.',items:['Custom content and cosmetic assets','Single-player or private-environment mods where allowed','Configuration and compatibility support','Respect game rules and multiplayer integrity']},
 {id:'security',side:'tech',group:'Security',icon:'security',title:'Authorized Security Testing',desc:'Review and strengthen systems you own or are permitted to test.',items:['Defined-scope reviews of your own systems','Configuration and access-control checks','Defensive findings and remediation guidance','Written permission and agreed testing scope']}
];
const svg=id=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+icons[id]+'</svg>';
const card=s=>'<button class="service-card" data-id="'+s.id+'"><span class="card-top"><span class="icon">'+svg(s.icon)+'</span><span class="category">'+s.group+'</span></span><h3>'+s.title+'</h3><p>'+s.desc+'</p><span class="detail-link">Service details</span></button>';
function render(group='All'){
 $('#studio-grid').innerHTML=services.filter(s=>s.side==='studio'&&(group==='All'||s.group===group)).map(card).join('');
 document.querySelectorAll('.filter-row .filter').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.group===group)));
}
$('.filter-row').innerHTML=['All','Creative','Development','Social'].map(g=>'<button class="filter" data-group="'+g+'" aria-pressed="'+(g==='All')+'">'+g+'</button>').join('');
render();
const tech=services.filter(s=>s.side==='tech')
const filters=$('.game-filters')
for(const name of ['All','PC','Mobile','Multi-platform','Support']){
 const b=document.createElement('button');b.className='filter';b.textContent=name
 b.onclick=()=>{
 for(const el of filters.children)el.setAttribute('aria-pressed',String(el===b))
 $('#tech-grid').innerHTML=tech.filter(s=>name==='All'||(name==='Support'?['mods','appeal','security'].includes(s.id):s.group===name||(['valorant','roblox'].includes(s.id)&&(['PC','Multi-platform'].includes(name)))||(name==='Mobile'&&['cod','roblox','minecraft','fortnite'].includes(s.id))||(name==='PC'&&['cod','minecraft','fortnite','apex','rocket'].includes(s.id)))).map(card).join('')
 }
 filters.append(b)
}
filters.firstChild.click()
if(location.hash==='#legal')location.replace('#studio')

$('.filter-row').addEventListener('click',e=>{const b=e.target.closest('.filter');if(b)render(b.dataset.group)});
const detail=$('#detail'),request=$('#request'),form=$('#request-form'),prepared=$('#prepared');
function details(id){
 const s=services.find(s=>s.id===id);if(!s)return;
 $('#detail-body').innerHTML='<div class="eyebrow">'+svg(s.icon)+s.group.toUpperCase()+'</div><h2 id="detail-title">'+s.title+'</h2><p>'+s.desc+'</p><h3 style="font-size:20px;margin-top:28px">Project scope</h3><ul>'+s.items.map(i=>'<li>'+i+'</li>').join('')+'</ul><button class="btn primary" data-request="'+s.id+'">Request this service</button>';
 detail.showModal();
}
$('#service').innerHTML='<option value="" disabled selected>Select a service</option>'+['studio','tech'].map(side=>'<optgroup label="'+(side==='studio'?'Studio services':'Underground services')+'">'+services.filter(s=>s.side===side).map(s=>'<option value="'+s.id+'">'+s.title+'</option>').join('')+'</optgroup>').join('');
function openRequest(id){
 if(detail.open)detail.close();
 if(id)$('#service').value=id;
 form.hidden=false;prepared.hidden=true;$('#feedback').textContent='';
 if(!request.open)request.showModal();
}
document.addEventListener('click',e=>{
 const c=e.target.closest('.service-card');if(c)details(c.dataset.id);
 const b=e.target.closest('[data-request]');if(b)openRequest(b.dataset.request);
 if(e.target.closest('.close'))e.target.closest('dialog').close();
 const menu=$('#mobile-nav');if(e.target.closest('.menu-button')){menu.hidden=!menu.hidden;$('.menu-button').setAttribute('aria-expanded',String(!menu.hidden))}
 else if(e.target.closest('#mobile-nav')||!menu.hidden){menu.hidden=true;$('.menu-button').setAttribute('aria-expanded','false')}
});
for(const d of [detail,request])d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}});
form.addEventListener('submit',e=>{
 e.preventDefault();const s=services.find(s=>s.id===$('#service').value);if(!s)return;
 $('#output').value=['WetPaper project request','Service: '+s.title,'Name: '+$('#name').value.trim(),'Timeline: '+$('#timeline').value,'','Project requirements:',$('#brief').value.trim(),'','Authorization and applicable platform rules confirmed.'].join('\n');
 form.hidden=true;prepared.hidden=false;$('#copy').focus();
});
$('#edit').onclick=()=>{prepared.hidden=true;form.hidden=false;$('#service').focus()};
$('#copy').onclick=async()=>{
 try{await navigator.clipboard.writeText($('#output').value);$('#feedback').textContent='Request copied.'}
 catch{$('#output').focus();$('#output').select();$('#feedback').textContent='Select and copy the request text.'}
};
$('#download').onclick=()=>{
 const url=URL.createObjectURL(new Blob([$('#output').value],{type:'text/plain;charset=utf-8'})),a=document.createElement('a');a.href=url;a.download='wetpaper-project-request.txt';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);$('#feedback').textContent='Download prepared.';
};
if(matchMedia('(pointer:fine) and (prefers-reduced-motion:no-preference)').matches){
 document.addEventListener('pointermove',e=>{
  const card=e.target.closest('.service-card');if(card){const r=card.getBoundingClientRect();card.style.setProperty('--x',(e.clientX-r.left)+'px');card.style.setProperty('--y',(e.clientY-r.top)+'px')}
 });
}
