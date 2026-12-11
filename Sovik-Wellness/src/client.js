// Runs inside the generated classic script so the delivered pages also open offline.
const { page, base } = document.body.dataset;
let lang = 'en';
try { if (localStorage.getItem('sowik-lang')==='hi') lang='hi'; } catch {}
let view = makeView(data, base, page, lang);
const site = document.getElementById('site');
const dialog = document.getElementById('dialog');
const byId = id => document.getElementById(id);
let slide=0, group='doctors', photo=0;
let restoreFocus=null;
let largerText=false;
try { largerText=localStorage.getItem('sovik-large-text')==='true'; } catch {}
function applyTextSize() {
  document.documentElement.classList.toggle('large-text',largerText);
  document.querySelector('[data-action="text-size"]')?.setAttribute('aria-pressed',String(largerText));
}

function renderPage() {
  view=makeView(data,base,page,lang);
  document.documentElement.lang=lang;
  document.title=view.title();
  site.innerHTML=view.pageHtml();
  applyTextSize();
  if (page==='home') { renderSlide(); renderPeople(); }
  if (page==='therapies') {
    const params=new URLSearchParams(location.search);
    byId('category').value=data.categories[params.get('category')] ? params.get('category') : '';
    byId('catalog-query').value=params.get('q') || '';
    filterCatalogue();
  }
}
function renderSlide() { byId('top').innerHTML=view.hero(slide); }
function renderPeople() {
  byId('people').innerHTML=view.teamCards(group);
  for(const b of document.querySelectorAll('[data-action="team"]')) {
    b.setAttribute('aria-pressed',String(b.dataset.id===group));
    b.classList.toggle('active',b.dataset.id===group);
  }
}
function filterCatalogue() {
  const category=byId('category').value, q=byId('catalog-query').value;
  const {count,html}=view.serviceList(category,q);
  byId('service-list').innerHTML=html;
  byId('match-count').textContent=count+' '+view.l(count===1?'service':'services',count===1?'सेवा':'सेवाएँ');
}
function rememberFilters() {
  const url=new URL(location.href);
  for (const [key,val] of [['category',byId('category').value],['q',byId('catalog-query').value.trim()]]) {
    if(val) url.searchParams.set(key,val); else url.searchParams.delete(key);
  }
  try { history.replaceState(null,'',url); } catch {}
}
function closeMenu() {
  const nav=byId('mobile-menu');
  nav.hidden=true;
  const b=document.querySelector('[data-action="menu"]');
  b.setAttribute('aria-expanded','false'); b.querySelector('svg').outerHTML=view.icon('menu');
}
function showDialog(content,kind,focusSelector) {
  const {l,icon,btn}=view;
  if(!dialog.open) restoreFocus=document.activeElement;
  dialog.className='dialog '+kind;
  dialog.setAttribute('aria-labelledby','dialog-heading');
  dialog.innerHTML=btn('close',icon('close'),'dialog-close icon-btn',`aria-label="${l('Close','बंद करें')}"`)+content;
  if(!dialog.open)dialog.showModal();
  document.body.classList.add('modal-open');
  const target=dialog.querySelector(focusSelector||'#dialog-heading');
  if(target)target.focus({preventScroll:true});
}
dialog.addEventListener('close',()=>{
  document.body.classList.remove('modal-open');
  if(restoreFocus?.isConnected)restoreFocus.focus({preventScroll:true});
  restoreFocus=null;
});
dialog.addEventListener('click',e=>{
  if(e.target!==dialog)return;
  const r=dialog.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom) dialog.close();
});
function showService(id) {
  const s=data.services.find(s=>s.id===id); if(!s)return;
  const {l,t,esc,img,money,serviceFacts,bookingLinks}=view;
  showDialog(`<div class="service-modal"><div class="poster-wrap">
    <img src="${img('therapies/'+s.picture)}" alt="${l('Sovik service brochure','सोविक सेवा का ब्रोशर')}"></div>
    <div class="dialog-pad"><h2 id="dialog-heading" tabindex="-1">${esc(t(s.name))}</h2>
    ${t(s.traditionalName).toLocaleLowerCase()!==t(s.name).toLocaleLowerCase()?`<p class="traditional-name">${l('Also called','दूसरा नाम')} ${esc(t(s.traditionalName))}</p>`:''}
    <p>${esc(t(s.description))}</p>${serviceFacts(s)}
    <p class="regular-fee">${l('Regular price','सामान्य कीमत')} ${money(s.original)}</p>
    ${bookingLinks(s)}</div></div>`,'service-dialog');
}
function showPerson(id){
  const p=data.people.find(p=>p.id===id); if(!p)return;
  const {l,t,img,label,btn}=view;
  showDialog(`<div class="dialog-pad profile-dialog"><img src="${img('team/'+p.picture)}" alt=""><div>${label(t(p.role))}<h2 id="dialog-heading" tabindex="-1">${p.name}</h2><p class="credentials">${t(p.title)}</p><p>${t(p.bio)}</p>${p.fee?`<strong class="fee">${t(p.fee)}</strong>`:''}${btn('book',p.fee?l('Enquire about a consultation','परामर्श के बारे में पूछें'):l('Contact the team','टीम से संपर्क करें'),'btn forest',`data-id="${p.fee?id:''}"`)}</div></div>`,'profile');
}
function showBooking(id='') {
  const {l,t,esc,btn,icon,label}=view;
  const doctors=data.people.filter(p=>p.fee);
  const option=(key,name)=>`<option value="${esc(key)}" ${key===id?'selected':''}>${esc(name)}</option>`;
  showDialog(`<div class="dialog-pad">${label(l('Booking enquiry','बुकिंग की जानकारी'))}<h2 id="dialog-heading" tabindex="-1">${l('Plan your visit.','अपनी विज़िट तय करें।')}</h2><p>${l('Choose a service and continue to WhatsApp. The Sovik team will confirm availability and the fee with you.','सेवा चुनें और व्हाट्सऐप पर आगे बढ़ें। सोविक टीम उपलब्धता और शुल्क की पुष्टि करेगी।')}</p><div class="field-stack"><label for="book-service">${l('Service','सेवा')}</label><select id="book-service">${option('',l('Help me choose','चुनने में मेरी मदद करें'))}<optgroup label="${l('Therapies','थेरेपी')}">${data.services.map(s=>option(s.id,t(s.name))).join('')}</optgroup><optgroup label="${l('Online doctor consultations','ऑनलाइन डॉक्टर परामर्श')}">${doctors.map(p=>option(p.id,p.name)).join('')}</optgroup></select></div><div id="book-summary"></div><div class="field-stack" id="area-field"><label for="book-area">${l('Your area (optional)','आपका क्षेत्र (वैकल्पिक)')}</label><input id="book-area" maxlength="100" placeholder="${l('e.g. Indirapuram','जैसे इंदिरापुरम')}" autocomplete="address-level2"></div><div class="book-actions"><a class="btn forest" id="wa-enquiry" target="_blank" rel="noopener noreferrer">${icon('chat',17)}${l('Continue to WhatsApp','व्हाट्सऐप पर आगे बढ़ें')}</a><a class="detail-link" href="${data.contact.phoneHref}">${l('Call instead','फ़ोन करें')}</a></div></div>`,'booking');
  updateBooking();
}
function updateBooking(){
  const {l,t,esc,money}=view;
  const id=byId('book-service').value;
  const s=data.services.find(x=>x.id===id), p=data.people.find(x=>x.fee&&x.id===id);
  const online=Boolean(p)||id==='online-yoga';
  byId('area-field').hidden=online;
  const area=online?'':byId('book-area').value.trim();
  const info=s?[money(s.price),s.note?t(s.note):l('per session','प्रति सत्र'),t(s.duration)].join(' · '):p?t(p.fee):'';
  byId('book-summary').innerHTML=info?`<p class="booking-summary">${esc(info)}</p>`:'';
  let message=p?l(`Namaste Sovik Wellness, I'd like to enquire about an online consultation with ${p.name}.`,`नमस्ते सोविक वेलनेस, मुझे ${p.name} से ऑनलाइन परामर्श की जानकारी चाहिए।`)
    :s?l(`Namaste Sovik Wellness, I'd like to enquire about ${t(s.name)}.`,`नमस्ते सोविक वेलनेस, मुझे ${t(s.name)} के बारे में जानकारी चाहिए।`)
    :l("Namaste Sovik Wellness, could you help me choose a therapy for a home visit?","नमस्ते सोविक वेलनेस, क्या आप घर पर विज़िट के लिए थेरेपी चुनने में मेरी मदद कर सकते हैं?");
  if(info)message+=' '+info+'.';
  if(area)message+=' '+l('My area is ','मेरा क्षेत्र है ')+area+'.';
  byId('wa-enquiry').href=view.enquiryLink(message);
}
function showPhoto(i,focus='') {
  photo=(i+data.gallery.length)%data.gallery.length;
  const {l,t,esc,icon,btn}=view;
  showDialog(`<div class="lightbox"><img src="${view.galleryPhoto(photo)}" alt="${esc(t(data.gallery[photo]))}"><div class="lightbox-foot"><div><span>${photo+1} / ${data.gallery.length}</span><h2 id="dialog-heading" tabindex="-1">${t(data.gallery[photo])}</h2></div><div class="light-nav">${btn('photo-prev',icon('prev'),'ring',`aria-label="${l('Previous photo','पिछली फ़ोटो')}"`)}${btn('photo-next',icon('next'),'ring',`aria-label="${l('Next photo','अगली फ़ोटो')}"`)}</div></div></div>`,'photo-dialog',focus);
}
function searchResults(q) {
  const {l,t,esc}=view;
  const term=q.trim().toLocaleLowerCase();
  const matches=[
    ...data.services.map(s=>({id:s.id,action:'service',name:t(s.name),sub:t(data.categories[s.group]),keys:[...s.name,...s.traditionalName,...s.subtitle,...s.keywords,...data.categories[s.group],...s.description]})),
    ...data.people.map(p=>({id:p.id,action:'person',name:p.name,sub:t(p.title),keys:[p.name,...p.title,...p.role,p.fee?'doctors डॉक्टर':'founders संस्थापक']}))
  ].filter(r=>r.keys.some(a=>a.toLowerCase().includes(term)));
  return (term?matches:matches.slice(0,4)).map(r=>`<button type="button" data-action="${r.action}" data-id="${r.id}" class="result"><b>${esc(r.name)}</b><small>${esc(r.sub)}</small></button>`).join('')||`<p>${l('No matches. Try a therapy or practitioner name.','कोई मिलान नहीं। थेरेपी या विशेषज्ञ का नाम खोजें।')}</p>`;
}
function showSearch() {
  const {l,icon}=view;
  showDialog(`<div class="dialog-pad"><h2 id="dialog-heading" tabindex="-1">${l('Search Sovik.','सोविक में खोजें।')}</h2><label class="search-field">${icon('search')}<input type="search" id="site-search" aria-label="${l('Search therapies and practitioners','थेरेपी और विशेषज्ञ खोजें')}" placeholder="${l('Therapy or practitioner name','थेरेपी या विशेषज्ञ का नाम')}"></label><div id="results">${searchResults('')}</div></div>`,'search-dialog','#site-search');
}
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-action]');
  if(!b) { if(!e.target.closest('.header'))closeMenu(); else if(e.target.closest('#mobile-menu a'))closeMenu(); return; }
  const {action,id}=b.dataset;
  if(action==='text-size') {
    largerText=!largerText;
    try {localStorage.setItem('sovik-large-text',String(largerText));} catch {}
    applyTextSize();
    return;
  }
  if(action==='menu') {
    const n=byId('mobile-menu'); n.hidden=!n.hidden;
    b.setAttribute('aria-expanded',String(!n.hidden)); b.querySelector('svg').outerHTML=view.icon(n.hidden?'menu':'close');
    return;
  }
  if(action==='language') {
    const query=byId('catalog-query')?.value, category=byId('category')?.value;
    lang=lang==='en'?'hi':'en'; try{localStorage.setItem('sowik-lang',lang);}catch{}
    renderPage();
    if(page==='therapies'){byId('catalog-query').value=query;byId('category').value=category;filterCatalogue();}
    document.querySelector('[data-action="language"]').focus({preventScroll:true}); return;
  }
  if(action==='book'||action==='search') {
    const mobileTrigger=b.closest('#mobile-menu');
    closeMenu(); if(mobileTrigger)document.querySelector('.menu-btn').focus({preventScroll:true});
  }
  switch(action) {
    case 'close': dialog.close(); break;
    case 'slide-prev':case 'slide-next':
      slide=(slide+(action==='slide-next'?1:2))%3; renderSlide(); document.querySelector(`[data-action="${action}"]`).focus({preventScroll:true}); break;
    case 'team': group=id; renderPeople(); break;
    case 'service': showService(id); break;
    case 'person': showPerson(id); break;
    case 'book': showBooking(id); break;
    case 'search': showSearch(); break;
    case 'photo': showPhoto(Number(id)); break;
    case 'photo-prev':case 'photo-next':showPhoto(photo+(action==='photo-next'?1:-1),`[data-action="${action}"]`);break;
    case 'reset': byId('category').value=''; byId('catalog-query').value=''; filterCatalogue(); rememberFilters(); byId('catalog-query').focus(); break;
  }
});
document.addEventListener('input',e=>{
  if(e.target.id==='catalog-query'){filterCatalogue();rememberFilters();}
  if(e.target.id==='site-search')byId('results').innerHTML=searchResults(e.target.value);
  if(e.target.id==='book-area')updateBooking();
});
document.addEventListener('change',e=>{
  if(e.target.id==='category'){filterCatalogue();rememberFilters();}
  if(e.target.id==='book-service')updateBooking();
});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&!dialog.open&&!byId('mobile-menu').hidden){closeMenu();document.querySelector('.menu-btn').focus();}
  if(!dialog.open)return;
  if(dialog.classList.contains('photo-dialog')&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();showPhoto(photo+(e.key==='ArrowRight'?1:-1));}
  if(e.target.id==='site-search'&&e.key==='Enter')byId('results').querySelector('button')?.click();
});
function resolveOldLink(){
  if(page!=='home'||!location.hash)return;
  const id=location.hash.slice(1);
  if(Object.hasOwn(data.categories,id)) location.replace(view.catalog+'?category='+encodeURIComponent(id));
  else if(data.services.some(s=>s.id===id)) showService(id);
  else if(data.people.some(p=>p.id===id)) showPerson(id);
}
renderPage();
resolveOldLink();
window.addEventListener('hashchange',resolveOldLink);
