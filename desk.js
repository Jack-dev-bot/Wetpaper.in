(()=>{
const desk=document.querySelector('#desk'),panel=desk.querySelector('#panel'),note=desk.querySelector('#note')
const key='wetpaper-demo-v1'
let data={invite:'',tickets:[{id:1001,title:'Demo · Discord server setup',messages:[['Customer','Can you set up a welcome channel and a ticket system for my server?']],closed:false,amount:499,paid:false}]}
try{const saved=JSON.parse(localStorage.getItem(key));if(saved?.tickets?.length)data=saved}catch{}
let current=data.tickets[0],view='Tickets'
const esc=v=>String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const inviteOK=v=>/^https:\/\/(?:discord\.gg\/|discord\.com\/invite\/)[a-zA-Z0-9_-]{2,100}\/?$/.test(v)
function save(){try{localStorage.setItem(key,JSON.stringify(data))}catch{desk.querySelector('#local').textContent='Storage unavailable · This demo lasts until reload.'}}
function set(html){panel.innerHTML=html;note.textContent='';desk.scrollTop=0}
function button(label,act,style='secondary'){return '<button type="button" class="btn '+style+'" data-act="'+act+'">'+label+'</button>'}
function selector(){return '<label for="ticketChoice">Ticket</label><select id="ticketChoice">'+data.tickets.map(t=>'<option value="'+t.id+'" '+(t===current?'selected':'')+'>#'+t.id+' · '+esc(t.title)+(t.closed?' (closed)':'')+'</option>').join('')+'</select>'}
function open(viewName){
 view=viewName
 if(!desk.open)desk.showModal()
 desk.querySelectorAll('[data-view]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.view===view)))
 const admin=view==='Admin',role=admin?'Admin':'Customer',t=current
 if(view==='Discord'){
 set('<h3>WetPaper community</h3>'+(inviteOK(data.invite)?'<p>Invite saved on this device.</p><a class="btn primary" target="_blank" rel="noopener noreferrer" href="'+esc(data.invite)+'">Join Discord</a>':'<p>The server invite hasn’t been added yet. Add a link in the admin demo to preview the join button.</p>')+button('Invite settings','settings'));return
 }
 if(view==='Payments'){
 set(selector()+'<div class="paybox" style="margin-top:16px"><small>UPI · DEMO ONLY</small>'+(t.amount?'<strong>₹'+Number(t.amount).toLocaleString('en-IN')+'</strong>'+(t.paid?'<h3>Simulation complete</h3><p>No money was transferred.</p>'+button('Reset simulation','reset'):'<div class="qr"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9V3h6M15 3h6v6M3 15v6h6m6 0h6v-6M3 12h18"/></svg>QR placeholder</div><p>Preview only. This box cannot be scanned.</p>'+button('Simulate payment','pay','primary')):'<h3>Awaiting quote</h3><p>Set a sample amount in the admin view.</p>'+button('Open admin demo','admin'))+'</div>');return
 }
 set('<div class="deskrow"><h3>'+(admin?'Admin demo':'My tickets')+'</h3>'+button(admin?'Customer view':'New ticket',admin?'customer':'new')+'</div>'+selector()+
 '<div class="thread" aria-live="polite">'+t.messages.map(([who,msg])=>'<div class="bubble '+(who===role?'mine':'')+'"><b>'+esc(who)+'</b><p>'+esc(msg)+'</p></div>').join('')+'</div>'+
 (t.closed?'<p>This ticket is closed.</p>':'<form id="replyForm"><label for="reply">Reply as '+role.toLowerCase()+'</label><textarea required maxlength="2000" id="reply" rows="2" placeholder="Write a message"></textarea><button class="btn primary">Post reply</button></form>')+
 '<div class="deskrow">'+button(t.closed?'Reopen ticket':'Close ticket','toggle')+button(t.paid?'Simulated payment complete':t.amount?'Preview ₹'+t.amount:'Payment status','payments')+'</div>'+
 (admin?'<details id="settings"><summary>Sample quote & Discord invite</summary><form id="settingsForm"><label for="quote">Demo amount for #'+t.id+' (₹)</label><input type="number" id="quote" min="1" max="999999" step="1" value="'+(t.amount||'')+'"><label for="invite">Discord invite for the site</label><input id="invite" type="url" placeholder="https://discord.gg/…" value="'+esc(data.invite)+'"><button class="btn primary">Save demo settings</button></form></details>':''))
 const thread=panel.querySelector('.thread');thread.scrollTop=thread.scrollHeight
}
function create(title,msg){
 current={id:data.tickets[0].id+1,title,messages:[['Customer',msg]],closed:false,amount:0,paid:false}
 data.tickets.unshift(current);save();open('Tickets');note.textContent='Demo ticket #'+current.id+' created.'
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-view]');if(b)open(b.dataset.view)
})
document.querySelector('#ticketBrief').onclick=()=>{document.querySelector('#request').close();create(document.querySelector('#service').selectedOptions[0].textContent,document.querySelector('#output').value)}
panel.onchange=e=>{if(e.target.id==='ticketChoice'){current=data.tickets.find(t=>t.id===Number(e.target.value));open(view)}}
panel.onclick=e=>{
 const act=e.target.closest('[data-act]')?.dataset.act
 if(!act)return
 if(act==='new')return set('<h3>New ticket</h3><form id="newTicket"><label for="subject">Subject</label><input required maxlength="80" id="subject" placeholder="What do you need help with?"><label for="message">Message</label><textarea required rows="4" maxlength="2000" id="message" placeholder="Describe your request"></textarea><div class="deskrow"><button class="btn primary">Create demo ticket</button>'+button('Cancel','customer')+'</div></form>')
 if(act==='customer')return open('Tickets')
 if(act==='admin'||act==='settings'){open('Admin');const settings=panel.querySelector('details');settings.open=true;panel.querySelector(act==='admin'?'#quote':'#invite').focus();return}
 if(act==='payments')return open('Payments')
 if(act==='toggle')current.closed=!current.closed
 if(act==='pay'||act==='reset')current.paid=act==='pay'
 save();open(view)
}
panel.onsubmit=e=>{
 e.preventDefault()
 const get=id=>panel.querySelector('#'+id).value.trim()
 if(e.target.id==='newTicket'){
 if(!get('subject')||!get('message')){note.textContent='Enter a subject and message.';return}
 return create(get('subject'),get('message'))
 }
 if(e.target.id==='replyForm'){
 if(!get('reply'))return
 current.messages.push([view==='Admin'?'Admin':'Customer',get('reply')]);save();open(view);return
 }
 const url=get('invite')
 if(url&&!inviteOK(url)){note.textContent='Use a discord.gg or discord.com/invite HTTPS link.';return}
 data.invite=url
 const amount=Number(get('quote'));if(current.amount!==amount)current.paid=false
 current.amount=amount;save();open('Admin');note.textContent='Demo settings saved.'
}
})()
