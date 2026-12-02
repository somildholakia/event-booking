'use strict';
const events = [
 {id:'after-hours',name:'After Hours: Orbit Room',kind:'Music',city:'Mumbai',place:'Orbit Room · Lower Parel',date:'2027-01-16',time:'8:00 PM',art:'violet',mark:'A/H',story:'Three selectors take the room from warm dub to left-field house. The dancefloor stays intimate, and the last set runs after midnight.',tiers:[{name:'General entry',price:899,capacity:12,detail:'Main room access'},{name:'Early entry',price:599,capacity:5,detail:'Arrive before 9:00 PM'},{name:'Balcony pass',price:1499,capacity:2,detail:'Main room and balcony'}]},
 {id:'long-table',name:'The Long Table',kind:'Food',city:'Bengaluru',place:'The Print Kitchen · Indiranagar',date:'2027-01-23',time:'6:30 PM',art:'lime',mark:'L/T',story:'A shared-table supper with a rotating seasonal menu and stories from the cooks who made it. This sample listing does not accept dietary or personal information.',tiers:[{name:'Supper seat',price:1599,capacity:6,detail:'One seat at the shared table'},{name:'Pair seats',price:2899,capacity:4,detail:'Two adjacent seats per ticket'}]},
 {id:'open-frame',name:'Open Frame: Short Film Night',kind:'Film',city:'Pune',place:'Studio B · Koregaon Park',date:'2027-01-30',time:'7:00 PM',art:'coral',mark:'O/F',story:'Six independent shorts, followed by a small-room conversation about what stays outside the frame.',tiers:[{name:'Screening pass',price:399,capacity:8,detail:'Six shorts and filmmaker conversation'}]},
 {id:'type-floor',name:'Type on the Floor',kind:'Design',city:'Mumbai',place:'Room Five · Fort',date:'2027-02-06',time:'4:00 PM',art:'blue',mark:'T/F',story:'A hands-on poster workshop with oversized type, tracing paper, and one rule: every letter goes on the floor first.',tiers:[{name:'Workshop seat',price:1199,capacity:6,detail:'Materials included'}]},
 {id:'night-market',name:'Lantern Night Market',kind:'Food',city:'Pune',place:'Lantern Yard · Camp',date:'2027-02-12',time:'5:30 PM',art:'yellow',mark:'L/M',story:'Independent bakers and small-batch makers under one canopy. Stay for the lights, the courtyard, and the late chai.',tiers:[{name:'Market pass',price:199,capacity:20,detail:'One-time entry'},{name:'Tasting pass',price:749,capacity:4,detail:'Entry and three tasting tokens'}]},
 {id:'listening-bar',name:'Listening Room No. 4',kind:'Music',city:'Bengaluru',place:'B Side · Jayanagar',date:'2027-02-20',time:'7:30 PM',art:'rose',mark:'L/4',story:'An in-the-round album listening session on a small hi-fi system. This sample listing starts sold out so you can test the alternative discovery path.',tiers:[{name:'Listening seat',price:449,capacity:0,detail:'Seated hi-fi session'}]},
 {id:'letterpress-proof',name:'The Late Letterpress Proof',kind:'Design',city:'Pune',place:'Spool Press · Shivajinagar',date:'2027-01-22',time:'6:00 PM',art:'yellow',mark:'LP',story:'Set one line of type, pull a proof by hand, and compare what changes when you move from screen to paper. Spare aprons and a cleanup break are part of this fictional workshop.',tiers:[{name:'Press bench',price:850,capacity:5,detail:'Type, paper and a printing turn'}]},
 {id:'reading-room',name:'The Reading Room: Streets at Night',kind:'Talks',city:'Mumbai',place:'The Side Room · Matunga',date:'2027-01-24',time:'6:00 PM',art:'blue',mark:'RR',story:'Three short readings about Mumbai after dark followed by a moderated conversation. A printed one-page reading list makes it easy to keep exploring afterwards.',tiers:[{name:'Reading room seat',price:349,capacity:9,detail:'Readings and moderated conversation'}]},
 {id:'breakfast-loop',name:'The Breakfast Loop',kind:'Outdoors',city:'Bengaluru',place:'Loop House · Cubbon Park route',date:'2027-02-07',time:'7:30 AM',art:'lime',mark:'BL',story:'A slow-paced, fictional group ride with two regrouping stops and breakfast at the finish. The ride assumes you bring a bicycle and helmet; it is not a closed-road race.',tiers:[{name:'Rider pass',price:499,capacity:10,detail:'Guided route and a breakfast token'}]},
 {id:'needle-sunday',name:'Needle Sunday',kind:'Music',city:'Pune',place:'Bench Two Records · Deccan',date:'2027-02-14',time:'4:30 PM',art:'coral',mark:'NS',story:'A record-shop listening hour built around three B-sides. Come for the selected records, stay for a short conversation about how they travelled from studio to pressing plant.',tiers:[{name:'Listening spot',price:549,capacity:7,detail:'Shop listening session'}]},
 {id:'regional-supper',name:'The Coastal Pantry Supper',kind:'Food',city:'Mumbai',place:'Counter Nine · Mahim',date:'2027-02-21',time:'7:00 PM',art:'yellow',mark:'CP',story:'A fictional supper that follows one coastal ingredient through three dishes. Each course comes with a short note on its preparation; no medical or dietary information is collected by this demo.',tiers:[{name:'Counter seat',price:1299,capacity:7,detail:'Three-course sample supper'}]},
 {id:'scene-cut',name:'Before the Cut: An Editing Room',kind:'Film',city:'Bengaluru',place:'Room 28 Cinema · Ulsoor',date:'2027-03-05',time:'7:30 PM',art:'blue',mark:'BC',story:'Two cuts of the same short play back-to-back. The fictional editor talks through what moved, what disappeared, and why timing mattered more than dialogue.',tiers:[{name:'Screening seat',price:429,capacity:12,detail:'Screening with English captions and discussion'}]},
 {id:'material-library',name:'Borrow a Material',kind:'Design',city:'Mumbai',place:'Sample Desk · Byculla',date:'2027-03-13',time:'11:30 AM',art:'lime',mark:'BM',story:'Handle a small library of paper, wood and surface samples, then build one finish board. The fictional studio provides the sample cards and mounting material.',tiers:[{name:'Sample table',price:749,capacity:8,detail:'One workspace and shared supplies'}]},
 {id:'backyard-radio',name:'Backyard Radio Live',kind:'Music',city:'Pune',place:'Transistor Yard · Aundh',date:'2027-03-20',time:'6:30 PM',art:'rose',mark:'BR',story:'Three short live sessions in a courtyard, with room between sets to hear how each act made its sound. The sample programme ends before the late-night stretch.',tiers:[{name:'Courtyard entry',price:699,capacity:15,detail:'All three sets'}]}
];
events.sort((a,b)=>a.date.localeCompare(b.date));
const $ = (selector, root=document) => root.querySelector(selector);
const priceFormatter=new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:0});
const dateFormatter=new Intl.DateTimeFormat('en-IN',{day:'numeric',month:'short',weekday:'short',timeZone:'UTC'});
const monthFormatter=new Intl.DateTimeFormat('en',{month:'short',timeZone:'UTC'});
const money=amount=>priceFormatter.format(amount);
const dateText=date=>dateFormatter.format(new Date(date+'T12:00:00Z'));
const dayParts=date=>{
 const item=new Date(date+'T12:00:00Z');
 return {day:item.getUTCDate(),month:monthFormatter.format(item)};
};
const filters = $('#filters'), grid = $('#events-grid'), eventDialog = $('#event-dialog'), eventBody = $('#event-body'), ticketDialog = $('#ticket-dialog');
const key = 'nightshift:demo-tickets:v1', favoritesKey='nightshift:favorites:v1', draftKey='nightshift:checkout-draft:v1';
const knownIds=new Set(events.map(event=>event.id));
const eventGuide={
 'after-hours':['10:30 PM main-room headline set','Standing venue; stairs to balcony; 18+ concept.'],
 'long-table':['6:30 PM doors; 7:00 PM first course','Seated shared tables. Sample listing only; no dietary details collected.'],
 'open-frame':['7:00 PM first shorts block; 8:30 PM stage conversation','Seated screening; sample programme assumes English subtitles.'],
 'type-floor':['4:00 PM workshop introduction; 5:30 PM group critique','Workshop tables provided. No personal materials needed.'],
 'night-market':['5:30 PM gates; 7:30 PM live courtyard set','Open-air event; some pathways may be uneven in this fictional venue.'],
 'listening-bar':['7:30 PM doors; 8:00 PM listening session','Seated format. Demo inventory starts sold out.'],
 'letterpress-proof':['6:00 PM setup; 6:40 PM first proofs; cleanup before 8:00 PM','Standing workbench with two seated stools; one step at the fictional entrance.'],
 'reading-room':['6:00 PM doors; 6:20 PM readings; 7:10 PM questions','The sample space includes step-free entrance and moveable chairs.'],
 'breakfast-loop':['7:30 AM check-in; 7:50 AM roll-out; 9:00 AM breakfast','Outdoor route has uneven surfaces; participants bring a bicycle and helmet.'],
 'needle-sunday':['4:30 PM doors; 5:00 PM first record; 5:45 PM listening notes','Mostly standing in the fictional record shop; a short step at the entrance.'],
 'regional-supper':['7:00 PM seating; 7:15 PM first course','Fictional level entrance and movable counter-height chairs.'],
 'scene-cut':['7:30 PM first cut; 8:10 PM discussion','Sample venue has flat entry and English captions; the film room is seated.'],
 'material-library':['11:30 AM sample introduction; 12:10 PM finish boards','Sample tables include one lower, wheelchair-height station in this fictional venue.'],
 'backyard-radio':['6:30 PM doors; 7:00 PM first set; 9:00 PM finish','Open-air fictional venue with unpaved courtyard sections.']
};
const lengths={
 'after-hours':300,'long-table':150,'open-frame':120,'type-floor':120,'night-market':240,
 'listening-bar':120,'letterpress-proof':120,'reading-room':90,'breakfast-loop':120,
 'needle-sunday':90,'regional-supper':120,'scene-cut':90,'material-library':80,'backyard-radio':150
};
const stepFree=new Set(['long-table','open-frame','night-market','reading-room','regional-supper','scene-cut','material-library']);
const $available=$('#available-only'),$saved=$('#saved-only'),$sort=$('#sort-order'),$stepFree=$('#step-free');
let visibleEvents=[];
function storedDraft(){
 try{
  const record=JSON.parse(localStorage.getItem(draftKey)||'null'),event=events.find(event=>event.id===record?.event);
  if(!event||!Number.isInteger(record.tier)||!event.tiers[record.tier]||!Number.isInteger(record.qty)||record.qty<1||record.qty>6)return null;
  return {event:record.event,tier:record.tier,qty:record.qty};
 }catch{return null;}
}
let remembered=storedDraft();
function keepDraft(next,mode){
 remembered=next;
 try{
  if(next)localStorage.setItem(draftKey,JSON.stringify(next));else localStorage.removeItem(draftKey);
 }catch{if(mode==='save')$('#review-error').textContent='This browser did not save the draft. Keep this screen open to continue.';}
}
function readFavorites(){try{const value=JSON.parse(localStorage.getItem(favoritesKey)||'[]');return new Set(Array.isArray(value)?value.filter(id=>knownIds.has(id)):[]);}catch{return new Set();}}
let favorites=readFavorites(), removed=null;
function favoriteButton(event){const saved=favorites.has(event.id);return `<button type="button" class="favorite" data-favorite="${event.id}" aria-pressed="${saved}" aria-label="Save event: ${event.name}">${saved?'Saved':'Save'}</button>`;}
function toggleFavorite(id){
 if(!knownIds.has(id))return;
 if(favorites.has(id))favorites.delete(id);else favorites.add(id);
 try{localStorage.setItem(favoritesKey,JSON.stringify([...favorites]));}catch{}
}

let tickets = [], storageAvailable = true;
function readTickets() {
 try {
  const raw = JSON.parse(localStorage.getItem(key) || '[]');
  if (!Array.isArray(raw)) return [];
  const seen=new Set();
  return raw.slice(0,80).filter(ticket => {
   const tier = Number.isInteger(ticket?.tier) ? events.find(event=>event.id===ticket.event)?.tiers[ticket.tier] : null;
   if (!tier || !Number.isInteger(ticket.qty) || ticket.qty < 1 || ticket.qty > Math.min(6,tier.capacity) || typeof ticket.ref !== 'string' || !/^NS-[0-9A-F]{12}$/.test(ticket.ref) || seen.has(ticket.ref)) return false;
   seen.add(ticket.ref); return true;
  });
 } catch { storageAvailable = false; return []; }
}
tickets = readTickets();
function saveTickets() { try { localStorage.setItem(key, JSON.stringify(tickets)); storageAvailable=true; } catch { storageAvailable=false; } }
function available(event,tierIndex) { return Math.max(0,event.tiers[tierIndex].capacity-tickets.reduce((sum,t)=>sum+(t.event===event.id&&t.tier===tierIndex?t.qty:0),0)); }
function relevantAlternatives(event){
 const rank=item=>(item.city===event.city?3:0)+(item.kind===event.kind?2:0);
 return events.filter(other=>other.id!==event.id&&!soldOut(other)&&rank(other)>0).sort((a,b)=>rank(b)-rank(a)||Math.abs(Date.parse(a.date)-Date.parse(event.date))-Math.abs(Date.parse(b.date)-Date.parse(event.date))).slice(0,2);
}
function alternativeCards(event){
 const matches=relevantAlternatives(event);
 if(!matches.length)return '';
 return `<section class="alternatives" aria-label="Available alternatives"><h3>Other available events</h3>${matches.map(other=>`<button type="button" class="secondary" data-alternative="${other.id}"><span><b>${other.name}</b><small>${other.city} · ${dateText(other.date)}</small></span><span aria-hidden="true">→</span></button>`).join('')}</section>`;
}
const lowestPrice = event => Math.min(...event.tiers.filter((_,index)=>available(event,index)>0).map(tier=>tier.price));
const soldOut = event => event.tiers.every((_,index)=>available(event,index)===0);
function updateCount() { const count=String(tickets.reduce((sum,ticket)=>sum+ticket.qty,0));$('#ticket-count').textContent=count;$('#dock-ticket-count').textContent=count; }
function renderEvents() {
 const {query,city,category,month} = Object.fromEntries(new FormData(filters));
 document.querySelectorAll('[data-city]').forEach(button=>button.setAttribute('aria-pressed',String(city===button.dataset.city)));
 document.querySelectorAll('[data-category]').forEach(button=>button.setAttribute('aria-pressed',String(category===button.dataset.category)));
 const words = query.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
 const selected = events.filter(event => (!$stepFree.checked||stepFree.has(event.id)) && (!$available.checked||!soldOut(event)) && (!$saved.checked||favorites.has(event.id)) && (!city||event.city===city) && (!category||event.kind===category) && (!month||event.date.slice(5,7)===month) && words.every(word=>[event.name,event.place,event.city,event.kind].join(' ').toLocaleLowerCase().includes(word)));
 if($sort.value==='price')selected.sort((a,b)=>lowestPrice(a)-lowestPrice(b)||a.date.localeCompare(b.date));
 if($sort.value==='name')selected.sort((a,b)=>a.name.localeCompare(b.name));
 visibleEvents=selected;
 $('#export-visible').disabled=selected.length===0;
 $('#results-count').textContent = selected.length===1 ? '1 event' : selected.length+' events';
 grid.innerHTML = selected.length ? selected.map((event,index)=>{
  const {day,month}=dayParts(event.date),out=soldOut(event), prices=event.tiers.filter((_,i)=>available(event,i)>0).map(tier=>tier.price);
  return `<article class="event-card"><div class="event-art art-${event.art} ${index%2?'alt':''}" aria-hidden="true"><div class="card-date"><strong>${day}</strong><span>${month.toUpperCase()}</span></div><span class="card-mark">${event.mark}</span></div><div class="event-content"><div class="card-top"><p class="overline">${event.kind.toUpperCase()} / ${event.city.toUpperCase()}</p>${favoriteButton(event)}</div><h3>${event.name}</h3><p class="event-meta"><time datetime="${event.date}">${dateText(event.date)}</time> · ${event.time}</p><p class="event-meta">${event.place}</p>${stepFree.has(event.id)?'<p class="access-tag">Step-free option</p>':''}<div class="event-actions"><strong class="${out?'sold':''}">${out?'Sold out':'From '+money(Math.min(...prices))}</strong><button type="button" data-event="${event.id}" aria-label="View details: ${event.name}">View details</button></div></div></article>`;
 }).join('') : '<div class="empty"><h3>No events match.</h3><p>Try a different neighbourhood, change the category, or clear the filters.</p><button class="secondary" data-reset type="button">Reset event search</button></div>';
}
function restoreFilters(){
 const url=new URL(location.href);
 $available.checked=url.searchParams.get('available')==='1';$saved.checked=url.searchParams.get('saved')==='1';$stepFree.checked=url.searchParams.get('stepfree')==='1';
 const sort=url.searchParams.get('sort');if(['name','price'].includes(sort))$sort.value=sort;
 for(const [key,control] of Object.entries({query:filters.elements.query,city:filters.elements.city,category:filters.elements.category,month:filters.elements.month})){
  const value=url.searchParams.get(key)||'';
  if(control instanceof HTMLSelectElement)control.value=[...control.options].some(option=>option.value===value)?value:'';
  else control.value=value.slice(0,80);
 }
}
function syncFilters(){
 const url=new URL(location.href), state=new FormData(filters);
 for(const [key,value] of [['available',$available.checked?'1':''],['saved',$saved.checked?'1':''],['stepfree',$stepFree.checked?'1':''],['sort',$sort.value==='date'?'':$sort.value]])value?url.searchParams.set(key,value):url.searchParams.delete(key);
 for(const [key,value] of state){if(key==='query')continue;value.trim()?url.searchParams.set(key,value.trim()):url.searchParams.delete(key);}
 if(url.href!==location.href)history.replaceState(null,'',url);
 renderEvents();
}
restoreFilters();
filters.addEventListener('input',syncFilters);
filters.addEventListener('submit',e=>{e.preventDefault();syncFilters();});
filters.addEventListener('reset',()=>setTimeout(()=>{$available.checked=false;$saved.checked=false;$stepFree.checked=false;$sort.value='date';syncFilters();},0));
for(const control of [$available,$saved,$sort,$stepFree])control.addEventListener('change',syncFilters);
document.querySelectorAll('[data-category]').forEach(button=>button.addEventListener('click',()=>{
 const category=filters.elements.category;
 category.value=category.value===button.dataset.category?'':button.dataset.category;
 syncFilters();$('#calendar-title').focus();$('#events').scrollIntoView();
}));
document.querySelectorAll('[data-city]').forEach(button=>button.addEventListener('click',()=>{
 const city=filters.elements.city;
 city.value=city.value===button.dataset.city?'':button.dataset.city;syncFilters();
 $('#calendar-title').focus({preventScroll:true});$('#events').scrollIntoView();
}));
const agenda=$('#agenda-list');
agenda.innerHTML=events.slice(0,3).map((event,index)=>{
 const {day,month}=dayParts(event.date);
 return `<li><button type="button" class="agenda-row" data-agenda="${event.id}" ${index===0?`id="featured-open" aria-label="Featured: ${event.name}, ${day} ${month}, ${event.city}, ${event.time}"`:''}><span class="agenda-date"><b>${day}</b><small>${month.toUpperCase()}</small></span><span class="agenda-event"><strong>${event.name}</strong><small>${event.city} · ${event.time}</small></span><span class="agenda-kind" data-kind="${event.kind}">${event.kind}</span><span class="agenda-arrow" aria-hidden="true">→</span></button></li>`;
}).join('');
agenda.addEventListener('click',event=>{const button=event.target.closest('[data-agenda]');if(button)openEvent(events.find(item=>item.id===button.dataset.agenda),button);});
let activeEvent = null, originEventButton = null, draft = null;
function eventURL(id,view=''){
 const url=new URL(location.href);url.searchParams.set('event',id);
 if(view==='venue')url.searchParams.set('view','venue');else url.searchParams.delete('view');
 url.hash='';return url;
}
function openEvent(event, origin, view='') {
 if(!event)return;
 history.replaceState(null,'',eventURL(event.id,view));
 activeEvent=event;originEventButton=origin;draft=null;
 renderDetails();
 if(!eventDialog.open)eventDialog.showModal();else $('#event-name').focus();
 if(view==='venue'){
  const preview=$('.venue-preview',eventBody);
  preview.open=true;
  requestAnimationFrame(()=>{
   if(!preview.isConnected||!eventDialog.open)return;
   const target=preview.dataset.ready==='true'?$('.venue-figure',preview):$('summary',preview);
   target?.focus({preventScroll:true});
   preview.scrollIntoView({block:'nearest',behavior:'instant'});
  });
 }
}
function clearEventURL(){const url=new URL(location.href);url.searchParams.delete('event');url.searchParams.delete('view');history.replaceState(null,'',url);}
function refreshEventsOnClose() {
 const old=originEventButton;
 const event=activeEvent;
 clearEventURL();
 if(!old)$('#calendar-title').focus({preventScroll:true});

 const current = old && old.isConnected;
 if (current) old.focus({preventScroll:true});
 if (old && old.dataset.stale==='true') {
  const didLaunchFromGrid=!!old.closest('#events-grid');delete old.dataset.stale;
  renderEvents();
  const replacement = [...grid.querySelectorAll('[data-event]')].find(button=>button.dataset.event===(old.dataset.event||event?.id));
  if(didLaunchFromGrid)replacement?.focus({preventScroll:true});
 }
}
eventDialog.addEventListener('close',refreshEventsOnClose);
eventDialog.addEventListener('cancel',clearEventURL);
eventDialog.querySelector('form').addEventListener('submit',clearEventURL);
grid.addEventListener('click',e=>{
 const button=e.target.closest('[data-event]');
 if(button)openEvent(events.find(event=>event.id===button.dataset.event),button);
 const save=e.target.closest('[data-favorite]');
 if(save){toggleFavorite(save.dataset.favorite);renderEvents();[...grid.querySelectorAll('[data-favorite]')].find(button=>button.dataset.favorite===save.dataset.favorite)?.focus({preventScroll:true});}
 if(e.target.closest('[data-reset]')){filters.reset();filters.elements.query.focus();}
});
function venueContents(inline=false){
 return `${inline?'':'<p class="hint">Fictional layout, not a seat map or access guarantee. Use the buttons or arrow keys on the model.</p>'}
 <div class="venue-figure" tabindex="0" role="region" aria-label="${inline?'Interactive homepage venue model':'Illustrative three-dimensional venue model'}"></div>
 <p class="venue-view" aria-live="polite"></p>
 <div class="venue-controls" aria-label="Rotate the model"><button type="button" class="secondary" data-venue-turn="left">Rotate left</button><button type="button" class="secondary" data-venue-turn="right">Rotate right</button><button type="button" class="secondary" data-venue-turn="top" aria-pressed="false">Top view</button></div>
 <div class="venue-controls" aria-label="Explore areas"><button type="button" class="secondary" data-venue-zone="entry" aria-pressed="true">Entry and route</button><button type="button" class="secondary" data-venue-zone="audience" aria-pressed="false">Audience</button><button type="button" class="secondary" data-venue-zone="stage" aria-pressed="false">Stage</button></div>
 <p class="venue-note" role="status">Entry, audience, and presentation zones are illustrative. See the event access notes for details.</p>`;
}
function venueMarkup(){return `<details class="event-guide venue-preview"><summary>Explore a sample venue in 3D</summary>${venueContents()}</details>`;}
function renderDetails(selection=null) {
 const event=activeEvent;
 const [schedule,access]=eventGuide[event.id];
 const initial=selection && available(event,selection.tier)>0 ? selection.tier : event.tiers.findIndex((_,i)=>available(event,i)>0);
 const tiers = event.tiers.map((tier,i)=>{
  const free=available(event,i);
  return `<label class="tier"><input name="tier" type="radio" value="${i}" ${i===initial?'checked':''} ${free?'':'disabled'}><span><strong>${tier.name}</strong><small>${tier.detail} · ${free?free+' left in this demo':'Unavailable'}</small></span><strong>${money(tier.price)}</strong></label>`;
 }).join('');
 const booking = initial<0 ? '<p class="error">Sold out in the demo. The alternatives below have sample inventory.</p>' : `<form id="booking" class="booking-form"><fieldset><legend>Choose a ticket tier</legend>${tiers}</fieldset><div class="booking-controls"><label>Quantity <select name="quantity"></select></label><strong aria-live="polite" id="booking-total"></strong></div><button type="submit" class="button primary">Review demo booking</button><p class="hint">Prices are examples. No fees or payments. Maximum 6 tickets per booking.</p><p id="booking-error" class="error" role="status"></p></form>`;
 eventBody.innerHTML=`<p class="overline">${event.kind.toUpperCase()} / ${event.city.toUpperCase()}</p><h2 tabindex="-1" id="event-name">${event.name}</h2><p class="event-meta">${dateText(event.date)} 2027 · ${event.time} IST · ${event.place}</p><p class="event-description">${event.story}</p><details class="event-guide"><summary>Schedule and venue access</summary><p>${schedule}</p><p>${access}</p>${stepFree.has(event.id)?'<p class="access-tag">This fictional event includes a step-free option.</p>':''}</details>${venueMarkup()}<div class="event-utilities">${favoriteButton(event)}<button class="text-button" type="button" data-share>Share event</button><button class="text-button" type="button" data-calendar="${event.id}">Add to calendar</button></div><div id="share-feedback" role="status"></div>${booking}${initial<0?alternativeCards(event):''}`;
 if(typeof window.mountVenuePreview==='function')window.mountVenuePreview($('.venue-preview',eventBody),event,stepFree.has(event.id));
 if(initial<0)return;
 const form=$('#booking'), quantity=form.elements.quantity;
 const redraw=(wanted=1)=>{
  const index=Number(form.elements.tier.value), limit=Math.min(6,available(event,index));
  const selected=Math.max(1,Math.min(limit,wanted||1));
  quantity.replaceChildren(...Array.from({length:limit},(_,i)=>new Option(String(i+1),String(i+1),false,i+1===selected)));
  $('#booking-total').textContent=money(event.tiers[index].price*selected)+' total';
 };
 redraw(selection?.qty);
 form.addEventListener('change',()=>redraw(Number(quantity.value)));
 form.addEventListener('submit',e=>{
  e.preventDefault();
  const tier=Number(form.elements.tier.value), qty=Number(quantity.value);
  if(!validBooking(event,tier,qty)){$('#booking-error').textContent='Choose a tier and an available quantity.';return;}
  draft={event:event.id,tier,qty};
  renderReview();
  keepDraft(draft,'save');
 });
}
function validBooking(event,tier,qty) { return Number.isInteger(tier)&&!!event.tiers[tier]&&Number.isInteger(qty)&&qty>=1&&qty<=Math.min(6,available(event,tier)); }
function renderReview() {
 const event=activeEvent,tier=event.tiers[draft.tier];
 eventBody.innerHTML=`<p class="overline">SIMULATED CHECKOUT</p><h2 tabindex="-1" id="event-name">Review your booking</h2><dl class="confirm-list"><dt>Event</dt><dd>${event.name}</dd><dt>Session</dt><dd>${dateText(event.date)} · ${event.time} IST</dd><dt>Ticket tier</dt><dd>${tier.name}</dd><dt>Quantity</dt><dd>${draft.qty}</dd><dt>Example total</dt><dd>${money(tier.price*draft.qty)}</dd><dt>Amount charged</dt><dd>${money(0)}</dd></dl><p class="hint">No payment, email, or account is needed. The sample ticket is saved in this browser when storage is available. Unconfirmed selections can be resumed from the ticket wallet.</p><div class="actions"><button type="button" id="confirm-booking" class="button primary">Confirm demo booking</button><button type="button" id="edit-booking" class="secondary">Edit selection</button></div><p id="review-error" class="error" role="status"></p>`;
 $('#event-name').focus();
 $('#edit-booking').addEventListener('click',()=>{renderDetails(draft);$('#event-name').focus();});
 $('#confirm-booking').addEventListener('click',()=>{
  if(storageAvailable)tickets=readTickets();
  if (!validBooking(event,draft.tier,draft.qty)) { $('#review-error').textContent='Availability changed. Edit your selection to continue.'; return; }
  if (tickets.length>=80) { $('#review-error').textContent='This browser has reached the demo booking limit. Remove a ticket before booking again.'; return; }
  let ref;
  do { ref='NS-'+Array.from(crypto.getRandomValues(new Uint8Array(6)),number=>number.toString(16).padStart(2,'0')).join('').toUpperCase(); } while(tickets.some(ticket=>ticket.ref===ref));
  const ticket={...draft,ref};
  tickets.push(ticket); saveTickets();keepDraft(null);updateCount();
  if(originEventButton)originEventButton.dataset.stale='true';else renderEvents();
  renderConfirmation(ticket);
 });
}
function renderConfirmation(ticket){
 eventBody.innerHTML=`<p class="overline">SIMULATION COMPLETE</p><h2 tabindex="-1" id="event-name">Your demo tickets are ready.</h2>${ticketCard(ticket,false)}<p class="hint">${storageAvailable?'Saved in this browser. Nothing was sent or charged.':'Browser storage is unavailable. Download your ticket before reloading. Nothing was sent or charged.'}</p>`;
 $('#event-name').focus();
}
function ticketCard(ticket,canRemove) {
 const event=events.find(item=>item.id===ticket.event),tier=event.tiers[ticket.tier];
 return `<article class="ticket"><p class="overline">SAMPLE / NOT VALID FOR ENTRY</p><h3>${event.name}</h3><p>${dateText(event.date)} · ${event.time} IST · ${event.place}</p><p>${ticket.qty} × ${tier.name}</p><code>${ticket.ref}</code><div class="ticket-actions"><button type="button" class="secondary" data-download="${ticket.ref}">Download ticket</button><button type="button" class="text-button" data-copy="${ticket.ref}">Copy reference</button>${canRemove?`<button type="button" class="text-button" data-remove="${ticket.ref}">Remove booking</button>`:''}</div></article>`;
}
function renderTickets() {
 const draftEvent=events.find(item=>item.id===remembered?.event);
 $('#wallet-draft').innerHTML=draftEvent?`<article class="wallet-draft"><p class="overline">UNCONFIRMED / NO CHARGE</p><h3>Continue a demo booking</h3><p>${draftEvent.name} · ${remembered.qty} × ${draftEvent.tiers[remembered.tier].name}</p><div class="ticket-actions"><button type="button" class="button primary" data-resume>Resume booking</button><button type="button" class="text-button" data-discard>Discard draft</button></div></article>`:'';

 const passes=tickets.reduce((sum,ticket)=>sum+ticket.qty,0);
 $('#wallet-summary').textContent=passes?`${passes} ${passes===1?'pass':'passes'} in ${tickets.length} ${tickets.length===1?'booking':'bookings'} · ₹0 charged.`:'';

 $('#ticket-list').innerHTML=tickets.length ? tickets.slice().reverse().map(ticket=>ticketCard(ticket,true)).join('') : '<p>No demo tickets yet. Choose an event to try booking.</p>';
}
function fileDownload(data,type,name){
 const url=URL.createObjectURL(new Blob([data],{type}));
 const file=Object.assign(document.createElement('a'),{href:url,download:name});
 document.body.append(file);file.click();file.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
}
function calendarEntry(event){
 const [,hour,min,period]=event.time.match(/(\d+):(\d+) (AM|PM)/);
 const start=new Date(event.date+'T00:00:00Z');start.setUTCMinutes((Number(hour)%12+(period==='PM'?12:0))*60+Number(min)-330);
 const finish=new Date(start.getTime()+lengths[event.id]*60*1000);
 const stamp=date=>date.toISOString().replace(/[-:]/g,'').replace(/\.\d{3}/,'');
 const slash=String.fromCharCode(92);
 const prose=value=>value.replaceAll(slash,slash+slash).replaceAll(',',slash+',').replaceAll(';',slash+';');
 return ['BEGIN:VEVENT','UID:'+event.id+'@nightshift.demo','DTSTAMP:'+stamp(new Date()),'DTSTART:'+stamp(start),'DTEND:'+stamp(finish),'SUMMARY:'+prose(event.name)+' (demo)','LOCATION:'+prose(event.place),'DESCRIPTION:Fictional listing. No real entry or ticket sales.','END:VEVENT'];
}
function calendar(eventsToSave,name){
 const body=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Dyvona//NightShift demo//EN',...eventsToSave.flatMap(calendarEntry),'END:VCALENDAR',''].join(String.fromCharCode(13,10));
 fileDownload(body,'text/calendar;charset=utf-8',name);
}
$('#export-visible').addEventListener('click',()=>{if(visibleEvents.length)calendar(visibleEvents,'nightshift-calendar.ics');});
async function copyText(value,container,message){
 try{await navigator.clipboard.writeText(value);container.textContent=message;}
 catch{
  const label=Object.assign(document.createElement('label'),{textContent:'Copy this text: '});
  const field=Object.assign(document.createElement('input'),{readOnly:true,value});
  label.append(field);container.replaceChildren(label);field.focus();field.select();
 }
}
function download(ticket) {
 const event=events.find(item=>item.id===ticket.event),tier=event.tiers[ticket.tier];
 const source=['NIGHT/SHIFT DEMO TICKET','SAMPLE / NOT VALID FOR ENTRY',ticket.ref,event.name,`${event.date} · ${event.time} IST`,event.place,`${ticket.qty} × ${tier.name}`,`Example total: ${money(tier.price*ticket.qty)}`,'No payment was made.',''].join('\n');
 fileDownload(source,'text/plain;charset=utf-8',ticket.ref+'.txt');
}
for(const dialog of [eventDialog,ticketDialog])dialog.addEventListener('click',e=>{
 const downloadButton=e.target.closest('[data-download]'), removeButton=e.target.closest('[data-remove]');
 const calendarButton=e.target.closest('[data-calendar]'), favorite=e.target.closest('[data-favorite]'), copyButton=e.target.closest('[data-copy]');
 const alternative=e.target.closest('[data-alternative]');
 if(alternative){openEvent(events.find(item=>item.id===alternative.dataset.alternative),originEventButton);return;}
 if(calendarButton){const event=events.find(item=>item.id===calendarButton.dataset.calendar);if(event)calendar([event],event.id+'.ics');}
 if(favorite){
  toggleFavorite(favorite.dataset.favorite);const saved=favorites.has(favorite.dataset.favorite);favorite.textContent=saved?'Saved':'Save';favorite.setAttribute('aria-pressed',String(saved));
  if(originEventButton)originEventButton.dataset.stale='true';else renderEvents();
 }
 if(e.target.closest('[data-share]'))copyText(eventURL(activeEvent.id).href,$('#share-feedback'),'Event link copied.');
 if(copyButton){
  const article=copyButton.closest('article');let notice=$('.copy-notice',article);
  if(!notice){notice=Object.assign(document.createElement('p'),{className:'copy-notice'});notice.setAttribute('role','status');article.append(notice);}
  copyText(copyButton.dataset.copy,notice,'Reference copied.');
 }
 if(downloadButton){const ticket=tickets.find(item=>item.ref===downloadButton.dataset.download);if(ticket)download(ticket);}
 if(e.target.closest('[data-discard]')){
  keepDraft(null);renderTickets();$('#wallet-notice').textContent='Unconfirmed booking discarded.';$('.close',ticketDialog).focus();
 }
 if(e.target.closest('[data-resume]')&&remembered){
  const prior=remembered,event=events.find(event=>event.id===prior.event);
  if(!event||!validBooking(event,prior.tier,prior.qty)){
   keepDraft(null);renderTickets();$('#wallet-notice').textContent='That draft is no longer available. Browse another event.';$('.close',ticketDialog).focus();return;
  }
  const origin=walletOrigin;ticketDialog.close();openEvent(event,origin);draft=prior;renderReview();
 }
 if(removeButton){
  removed=tickets.find(item=>item.ref===removeButton.dataset.remove);
  tickets=tickets.filter(item=>item!==removed);saveTickets();updateCount();renderTickets();renderEvents();
  $('#wallet-notice').innerHTML='<p>Demo booking removed.</p><button class="secondary" type="button" data-undo>Undo removal</button>'; $('[data-undo]').focus();
 }
 if(e.target.closest('[data-undo]')&&removed){
  const event=events.find(item=>item.id===removed.event);
  if(validBooking(event,removed.tier,removed.qty)){tickets.push(removed);saveTickets();updateCount();renderTickets();renderEvents();$('#wallet-notice').textContent='Demo booking restored.';}
  else $('#wallet-notice').textContent='Cannot restore this booking because its demo inventory changed.';
  removed=null;$('.close',ticketDialog).focus();
 }
});
let walletOrigin=null;
function openWallet(event){walletOrigin=event.currentTarget;removed=null;$('#wallet-notice').textContent='';renderTickets();ticketDialog.showModal();}
$('#tickets-open').addEventListener('click',openWallet);
$('#dock-wallet').addEventListener('click',openWallet);
$('#dock-browse').addEventListener('click',event=>{
 event.preventDefault();if(location.hash!=='#events')history.pushState(null,'','#events');
 $('#calendar-title').focus({preventScroll:true});$('#events').scrollIntoView();
});
window.addEventListener('storage',event=>{
 if(event.key===draftKey){remembered=storedDraft();if(ticketDialog.open)renderTickets();return;}
 if(event.key===favoritesKey){favorites=readFavorites();if(eventDialog.open&&originEventButton)originEventButton.dataset.stale='true';else renderEvents();return;}
 if(event.key!==key&&event.key!==null)return;
 tickets=readTickets();updateCount();
 if(ticketDialog.open)renderTickets();
 if(eventDialog.open&&originEventButton)originEventButton.dataset.stale='true';else renderEvents();
});
renderEvents();updateCount();
const homeVenue=$('.venue-inline'),showcase=events.find(event=>event.id==='open-frame');
if(homeVenue&&showcase&&typeof window.mountVenuePreview==='function'){
 homeVenue.innerHTML=venueContents(true);
 window.mountVenuePreview(homeVenue,showcase,stepFree.has(showcase.id));
}
const linkParams=new URL(location.href).searchParams;
const linkedEvent=events.find(event=>event.id===linkParams.get('event'));
if(linkedEvent)openEvent(linkedEvent,null,linkParams.get('view'));
