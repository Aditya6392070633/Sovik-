// Shared rendering keeps the prebuilt pages and both interactive languages in sync.
export function makeView(data, base, page, language) {
  const hi = language === 'hi';
  const l = (en, hindi) => hi ? hindi : en;
  const t = pair => pair[hi ? 1 : 0];
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const money = n => '₹' + n.toLocaleString('en-IN');
  const img = name => base + 'assets/' + name;
  const home = base + 'index.html';
  const catalog = base + 'therapies/index.html';
  const gallery = base + 'gallery/index.html';
  const section = id => (page === 'home' ? '' : home) + '#' + id;
  const { contact, services, people, categories } = data;
  const paths = {
    brand:'<path d="M12 21C6.2 17.5 3.4 13.6 4.8 7.3c4.8.1 8.6 4.1 8.8 9.5M12.1 20.7C11.6 11.8 14 6 19.5 3.1c1.9 8.3-1 14.4-7.4 17.6Z"/><path d="M6.6 10.3c2.5 3.6 4.2 7.2 5.5 10.4 1.2-5.3 3.1-10 5.8-14.3"/>',
    leaf:'<path d="M20 3c1 10-3 16-10 16a6 6 0 0 1-6-6c0-6 8-6 16-10Z"/><path d="M3 21c4-5 7-8 12-11"/>',
    home:'<path d="m2 11 10-8 10 8M5 10v11h14V10M10 21v-6h4v6"/>',
    chat:'<path d="M21 11a9 9 0 0 1-13.5 8L3 20.5l1.3-4.4A9 9 0 1 1 21 11Z"/><path d="M8 10h8M8 13h5"/>',
    pin:'<path d="M12 22s7-7.8 7-13a7 7 0 1 0-14 0c0 5.2 7 13 7 13Z"/><circle cx="12" cy="9" r="2.4"/>',
    sun:'<circle cx="12" cy="12" r="4"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2"/>',
    lotus:'<path d="M12 19C7 16 7 10 12 4c5 6 5 12 0 15ZM9 18C4 17 2 13 2 8c3 0 5 1 7 3m6 7c5-1 7-5 7-10-3 0-5 1-7 3m-11 8c5 3 11 3 16 0"/>',
    search:'<circle cx="10" cy="10" r="6.5"/><path d="m15 15 5.5 5.5"/>',
    menu:'<path d="M3 7h18M3 12h18M3 17h18"/>', close:'<path d="m6 6 12 12M18 6 6 18"/>',
    prev:'<path d="m14 6-6 6 6 6"/>', next:'<path d="m10 6 6 6-6 6"/>',
    plus:'<path d="M12 5v14M5 12h14"/>', grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
    clock:'<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',
    bag:'<rect x="3" y="7" width="18" height="14" rx="3"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2m-4 4v6m-3-3h6"/>',
    phone:'<path d="M4 3l4-.3 2 4.8-2.3 2c1.3 3 3.6 5.4 6.8 6.8l2-2.1 4.3 1.9v4C12 23 1.4 12.1 4 3Z"/>',
    globe:'<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>'
  };
  const icon = (name, size=20) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${paths[name]}</svg>`;
  const btn = (action, text, cls='btn forest', extra='') => `<button type="button" data-action="${action}" class="${cls}" ${extra}>${text}</button>`;
  const label = (text) => `<p class="kicker"><i></i>${text}</p>`;
  const brand = () => `<a class="brand" href="${home}" aria-label="Sovik Wellness"><span class="brand-symbol">${icon('brand',38)}</span><span class="wordmark">Sovik<small>Wellness</small></span></a>`;
  const nav = () => [
    [catalog,l('Services & prices','सेवाएँ और कीमतें')], [section('about'),l('Our approach','हमारा दृष्टिकोण')], [section('team'),l('Practitioners','विशेषज्ञ')], [gallery,l('Gallery','गैलरी')]
  ].map(([url,label])=>`<a href="${url}" ${(page==='gallery'&&url===gallery)||(page==='therapies'&&url===catalog)?'aria-current="page"':''}>${label}</a>`).join('');
  const bookText = l('Book a visit','विज़िट बुक करें');
  const header = () => `<a class="skip" href="#main">${l('Skip to content','मुख्य सामग्री पर जाएँ')}</a><header class="header"><div class="wrap head-inner">${brand()}<nav class="desktop-nav" aria-label="${l('Main navigation','मुख्य नेविगेशन')}">${nav()}</nav><div class="head-tools">${btn('search',icon('search'),'icon-btn search-btn',`aria-label="${l('Search therapies and practitioners','थेरेपी और विशेषज्ञ खोजें')}"`)}${btn('language',icon('globe',16)+'<span>'+l('हिन्दी','English')+'</span>','lang-btn',`lang="${hi?'en':'hi'}"`)}${callLink('forest head-book','',l('Call Sovik','फ़ोन करें'))}${btn('menu',icon('menu')+'<span>'+l('Menu','मेन्यू')+'</span>','icon-btn menu-btn',`aria-expanded="false" aria-controls="mobile-menu" aria-label="${l('Menu','मेन्यू')}"`)}</div></div><nav id="mobile-menu" class="mobile-nav" aria-label="${l('Mobile navigation','मोबाइल नेविगेशन')}" hidden>${nav()}${btn('search',l('Search services and people','सेवाएँ और विशेषज्ञ खोजें'),'mobile-search-link')}${btn('book',bookText)}</nav></header>`;
  const slides = [
    ['still-oil',l('Ayurveda,','आयुर्वेद,'),l('at home.','आपके घर।'),l('Book a massage, a yoga session or care for an older family member at home in Delhi NCR.','दिल्ली एनसीआर में घर पर मालिश, योग या बुज़ुर्गों की देखभाल के लिए बुक करें।'),l('The oil ritual','तेल का स्पर्श')],
    ['still-potli',l('The warmth','गर्माहट'),l('of herbs.','जड़ी-बूटियों की।'),l('Discover Potli massage, a traditional therapy with warm herbal pouches, in your own space.','अपने घर पर गर्म हर्बल पोटली से की जाने वाली पारंपरिक मालिश का अनुभव करें।'),l('The herbal ritual','हर्बल पोटली')],
    ['still-breath',l('Room to','कुछ पल'),l('breathe.','साँसों के लिए।'),l('Set aside time for guided yoga and breathwork with a practice that fits your day.','निर्देशित योग और प्राणायाम के लिए अपनी दिनचर्या में थोड़ा समय निकालें।'),l('The breath practice','प्राणायाम अभ्यास')]
  ];
  const hero = (i=0) => {
    const [art,lead,italic,desc,caption]=slides[i];
    return `<img class="hero-img" src="${img(art+'.webp')}" srcset="${img(art+'-small.webp')} 760w, ${img(art+'.webp')} ${i===0?1938:1536}w" sizes="100vw" alt="" fetchpriority="high"><div class="hero-shade"></div><div class="wrap hero-frame"><div class="hero-copy">${label(l('Home-visit wellness','घर पर वेलनेस सेवा'))}<h1>${lead}<br><em>${italic}</em></h1><p class="hero-desc">${desc}</p><div class="actions"><a class="btn gold" href="${catalog}">${l('See services & prices','सेवाएँ और कीमतें देखें')}</a>${callLink('glass')}</div></div><div class="hero-foot"><span class="hero-location">${icon('pin',15)} ${l('Noida · Greater Noida · Ghaziabad · Indirapuram','नोएडा · ग्रेटर नोएडा · गाज़ियाबाद · इंदिरापुरम')}</span><div class="slide-control"><span class="slide-caption">${caption}</span><span class="slide-count">0${i+1} <b>/ 03</b></span>${btn('slide-prev',icon('prev',16),'ring',`aria-label="${l('Previous feature','पिछली झलक')}"`)}${btn('slide-next',icon('next',16),'ring',`aria-label="${l('Next feature','अगली झलक')}"`)}</div></div></div>`;
  };
  const values = () => `<section class="value-strip"><div class="wrap value-grid">${[
    ['lotus',l('Rooted in Ayurveda','आयुर्वेद की परंपरा'),l('Traditional therapies & guided yoga','पारंपरिक थेरेपी और निर्देशित योग'),catalog],
    ['home',l('Care at your doorstep','आपके द्वार पर देखभाल'),l('Oils and equipment included','तेल और उपकरण सहित'),section('how-it-works')],
    ['bag',l('Online consultations','ऑनलाइन परामर्श'),l('Meet our Ayurvedic doctors','हमारे आयुर्वेदिक डॉक्टरों से मिलें'),section('team')]
  ].map(([ic,h,p,url])=>`<a href="${url}"><span class="value-icon">${icon(ic,31)}</span><span><b>${h}</b><small>${p}</small></span></a>`).join('')}</div></section>`;
  const picks = ['full-body-abhyanga','potli-massage','pranayama'];
  const pickPics = ['still-abhyanga.webp','still-potli-small.webp','still-breath-small.webp'];
  const featured = () => `<section id="formulary" class="section wrap"><div class="section-head"><div>${label(l('At-home services','घर पर सेवाएँ'))}<h2>${l('Choose a','अपनी सेवा')} <em>${l('service.','चुनें।')}</em></h2></div><a class="text-link" href="${catalog}">${icon('grid',16)} ${l('View all','सभी देखें')} ${services.length} ${l('therapies','थेरेपी')}</a></div><div class="feature-grid">${picks.map((id,i)=>{
    const s=services.find(x=>x.id===id);
    return `<article class="feature-card"><button class="feature-open" type="button" data-action="service" data-id="${id}" aria-label="${esc(t(s.name))}"><span class="feature-photo"><img src="${img(pickPics[i])}" loading="lazy" alt=""><span class="time-chip">${icon('clock',14)}${t(s.duration)}</span></span><span class="feature-info"><span class="meta">${t(categories[s.group])}</span><span class="feature-title">${t(s.name)}</span></span></button><p>${t(s.description)}</p><div class="feature-bottom"><span><b>${money(s.price)}</b> <small>${s.note ? t(s.note) : l('per session','प्रति सत्र')}</small></span>${btn('service',l('Details','विवरण'),'detail-link',`data-id="${id}" aria-label="${l('Details for','विवरण')} ${esc(t(s.name))}"`)}</div></article>`;
  }).join('')}</div></section>`;
  const approach = () => `<section class="approach" id="about"><div class="wrap approach-grid"><div class="approach-photo"><img src="${img('gallery/gallery-07.webp')}" alt="${l('Participants practising seated yoga with the Sovik team','सोविक टीम के साथ बैठकर योग करते प्रतिभागी')}" loading="lazy"><a class="photo-link" href="${gallery}">${icon('grid',16)} ${l('Inside Sovik','सोविक की झलक')}</a></div><div>${label(l('Our approach','हमारा दृष्टिकोण'))}<h2>${l('Traditional care,','पारंपरिक देखभाल,')} <em>${l('on your terms.','आपकी सुविधा से।')}</em></h2><p>${l('Sovik brings the practice of Ayurveda into the spaces where people live. Our team offers personal home visits, from an oil massage after a long week to a guided yoga programme.','सोविक आयुर्वेद की परंपरा को आपके घर तक लाता है। लंबे सप्ताह के बाद तेल मालिश से लेकर निर्देशित योग कार्यक्रम तक, हमारी टीम आपकी ज़रूरत के अनुसार घर पर सेवा देती है।')}</p><div id="how-it-works" class="visit-steps"><h3>${l('How a home visit works','घर पर विज़िट कैसे होती है')}</h3>${[
    [l('Choose a therapy','थेरेपी चुनें'),l('Send your preferred therapy, area and time by WhatsApp or phone.','व्हाट्सऐप या फ़ोन पर पसंदीदा थेरेपी, क्षेत्र और समय बताएं।')],
    [l('Confirm your visit','अपनी विज़िट तय करें'),l('The team confirms the therapist, price and available slot with you.','टीम आपके साथ थेरेपिस्ट, कीमत और उपलब्ध समय तय करती है।')],
    [l('Make yourself comfortable','घर पर सत्र लें'),l('Your therapist brings the oils and equipment. Pay after your session.','थेरेपिस्ट तेल और उपकरण लेकर आते हैं। सत्र के बाद भुगतान करें।')]
  ].map(([h,p],i)=>`<details ${i===0?'open':''}><summary>${h}${icon('plus',17)}</summary><p>${p}</p></details>`).join('')}</div></div></div></section>`;
  const teamCards = (group='doctors') => people.filter(p=>group==='doctors'?p.fee:!p.fee).map(p=>`<button type="button" class="person-card" data-action="person" data-id="${p.id}"><img src="${img('team/'+p.picture)}" alt="" loading="lazy"><span class="person-copy"><small>${p.fee?l('Ayurvedic physician','आयुर्वेदिक चिकित्सक'):t(p.role)}</small><strong>${p.name}</strong><span>${t(p.title)}</span></span><span class="person-plus">${icon('plus',17)}</span></button>`).join('');
  const team = () => `<section class="section wrap" id="team"><div class="section-head"><div>${label(l('The practitioners','हमारे विशेषज्ञ'))}<h2>${l('Meet your','मिलिए हमारी')} <em>${l('care team.','टीम से।')}</em></h2></div><div class="switcher" role="group" aria-label="${l('Team members','टीम के सदस्य')}">${btn('team',l('Doctors','डॉक्टर'),'switch active','data-id="doctors" aria-pressed="true"')}${btn('team',l('Founders','संस्थापक'),'switch','data-id="founders" aria-pressed="false"')}</div></div><div class="people-grid" id="people">${teamCards()}</div></section>`;
  const footer = () => `<footer id="contact"><div class="wrap"><div class="footer-head"><div>${label(l('Get in touch','संपर्क करें'))}<h2>${l('Plan your','अपनी विज़िट')} <em>${l('visit.','तय करें।')}</em></h2></div><div class="actions">${btn('book',l('Enquire on WhatsApp','व्हाट्सऐप पर पूछें'),'btn gold')}<a href="${contact.phoneHref}" class="btn glass">${icon('phone',16)} ${contact.phone}</a></div></div><div class="footer-body"><div>${brand()}<p>${l('Ayurvedic care at home in Delhi NCR.','दिल्ली एनसीआर में घर पर आयुर्वेदिक देखभाल।')}</p></div><div><b>${l('Visit our office','हमारा कार्यालय')}</b><p>${esc(contact.address)}</p></div><div><b>${l('Explore','देखें')}</b><a href="${catalog}">${l('Therapies & pricing','थेरेपी और मूल्य')}</a><a href="${gallery}">${l('Practice gallery','अभ्यास की गैलरी')}</a></div><div><b>${l('Follow','सोशल मीडिया')}</b><a href="${esc(contact.instagramUrl)}" target="_blank" rel="noopener noreferrer">Instagram</a><a href="${esc(contact.facebookUrl)}" target="_blank" rel="noopener noreferrer">Facebook</a></div></div><div class="copyright">© ${new Date().getFullYear()} Sovik Wellness</div></div></footer>`;
  const durationText = s => t(s.duration).replace(/[-–]/g,'–').replace(/ min$/, ' minutes');
  const feeLabel = s => s.programme
    ? l('Price for 24 days','24 दिन की कीमत')
    : l('Price per session','एक सत्र की कीमत');
  const callLink = (style='forest', name='', text=l('Call to book','फ़ोन करें')) => `<a class="btn ${style}" href="${contact.phoneHref}"${name ? ` aria-label="${esc(l('Call to book ','बुक करने के लिए फ़ोन करें – ')+name)}"` : ''}>${icon('phone',18)}${text}</a>`;
  const serviceFacts = s => `<dl class="care-facts">
    <div><dt>${feeLabel(s)}</dt><dd>${money(s.price)}</dd></div>
    <div><dt>${l('Session time','सत्र का समय')}</dt><dd>${durationText(s)}</dd></div>
    </dl>${s.note&&!s.programme?`<p class="package-note">${esc(t(s.note))}</p>`:''}`;
  const enquiryLink = (message) => {
    const url = new URL(contact.whatsappHref);
    url.searchParams.set('text',message);
    return url.href;
  };
  const serviceMessage = s => {
    const name=t(s.name), original=t(s.traditionalName);
    const chosen=name.toLowerCase().includes(original.toLowerCase())?name:`${name} (${original})`;
    return l(`Namaste Sovik Wellness, I would like to book ${chosen}. Please confirm an available time.`,
      `नमस्ते सोविक वेलनेस, मुझे ${chosen} की बुकिंग करनी है। कृपया उपलब्ध समय बताएं।`)
      +' '+feeLabel(s)+' '+money(s.price)+'.';
  };
  const bookingLinks = s => `<div class="care-actions">
    ${callLink('forest',t(s.name))}
    <a class="btn outline" href="${esc(enquiryLink(serviceMessage(s)))}" target="_blank" rel="noopener noreferrer" aria-label="${esc(l('Message on WhatsApp about ','व्हाट्सऐप पर पूछें – ')+t(s.name))}">${icon('chat',18)}${l('WhatsApp','व्हाट्सऐप')}</a>
    </div>`;
  const serviceCard = s => `<article class="care-card" id="${s.id}">
    <div class="care-summary">
      <img src="${img('service-photos/'+s.picture)}" alt="" width="96" height="96" loading="lazy">
      <div><h2>${esc(t(s.name))}</h2><p>${esc(t(s.description))}</p></div>
    </div>
    ${serviceFacts(s)}
    ${bookingLinks(s)}
    ${btn('service',l('Service details','सेवा की जानकारी'),'care-detail',`data-id="${s.id}" aria-label="${esc(l('Service details for ','सेवा की जानकारी – ')+t(s.name))}"`)}
    </article>`;
  const serviceList = (category='',query='') => {
    const q=query.trim().toLocaleLowerCase();
    const matches=services.filter(s=>(!category||s.group===category)&&
      [...s.name,...s.traditionalName,...s.subtitle,...s.keywords,...categories[s.group],...s.description].some(x=>x.toLocaleLowerCase().includes(q)));
    const empty=`<div class="empty"><h2>${l('No services found','कोई सेवा नहीं मिली')}</h2>
      <p>${l('Try another word, or call us for help choosing a service.','दूसरा शब्द लिखें या सेवा चुनने के लिए हमें फ़ोन करें।')}</p>
      <div class="actions">${btn('reset',l('Show all services','सभी सेवाएँ देखें'),'btn outline')}${callLink()}</div></div>`;
    return {count:matches.length,html:matches.length?matches.map(serviceCard).join(''):empty};
  };
  const directory = () => `<section class="care-banner">
    <div class="wrap care-intro">
      <div><h1>${l('Services','सेवाएँ')} <em>${l('& prices','और कीमतें')}</em></h1>
        <p>${l('Choose a service below. If you need help choosing, call our team.','नीचे अपनी पसंद की सेवा देखें। चुनने में मदद चाहिए तो हमें फ़ोन करें।')}</p>
        <a class="help-phone" href="${contact.phoneHref}">${icon('phone',18)} ${contact.phone}</a>
      </div>
    </div></section>
    <section class="wrap care-directory" aria-labelledby="finder-title">
      <div class="finder-heading"><h2 id="finder-title">${l('Find a service','अपनी सेवा खोजें')}</h2>
      ${btn('text-size','<span class="type-symbol" aria-hidden="true">A+</span><span>'+l('Larger text','बड़े अक्षर')+'</span>','type-size','aria-pressed="false"')}</div>
      <div class="care-filters">
        <label class="care-field"><span>${l('Search by name or body part','नाम या शरीर के हिस्से से खोजें')}</span>
          <span class="search-field">${icon('search')}<input type="search" id="catalog-query" placeholder="${l('e.g. head, foot or knee','जैसे सिर, पैर या घुटना')}"></span></label>
        <label class="care-field"><span>${l('Type of service','सेवा का प्रकार')}</span>
          <select id="category"><option value="">${l('All services','सभी सेवाएँ')}</option>${Object.entries(categories).map(([id,n])=>`<option value="${id}">${t(n)}</option>`).join('')}</select></label>
      </div>
      <p class="match-count" id="match-count" role="status">${services.length} ${l('services','सेवाएँ')}</p>
      <div id="service-list" class="care-grid">${serviceList().html}</div>
    </section>`;
  const galleryPhoto = i => img('gallery/gallery-'+String(i+1).padStart(2,'0')+'.webp');
  const galleryHtml = () => `<section class="wrap inner-page"><a class="back-link" href="${home}">${l('Home','मुख्य पृष्ठ')}</a> <span class="crumb">/ ${l('Gallery','गैलरी')}</span><div class="inner-title">${label(l('The gallery','गैलरी'))}<h1>${l('Inside','सोविक की')} <em>${l('Sovik.','झलक।')}</em></h1><p>${l('Moments from our classes, workshops and community gatherings.','हमारी कक्षाओं, कार्यशालाओं और सामुदायिक कार्यक्रमों के कुछ पल।')}</p></div><div class="gallery-grid">${data.gallery.map((caption,i)=>`<button class="gallery-item" type="button" data-action="photo" data-id="${i}"><img src="${galleryPhoto(i)}" alt="" loading="${i<3?'eager':'lazy'}"><span>${t(caption)}</span></button>`).join('')}</div></section>`;
  const pageHtml = () => header()+`<main id="main">${page==='home'?`<section id="top" class="hero" aria-label="${l('Featured practices','चुनिंदा अभ्यास')}">${hero()}</section>`+values()+featured()+approach()+team():page==='therapies'?directory():galleryHtml()}</main>`+footer();
  const title = () => (page==='home'?l('Ayurveda at Home','घर पर आयुर्वेद'):page==='gallery'?l('Practice Gallery','अभ्यास की गैलरी'):l('Services & Prices','सेवाएँ और कीमतें'))+' | Sovik Wellness';
  return { l,t,esc,img,icon,btn,label,hero,teamCards,serviceList,pageHtml,title,money,galleryPhoto,catalog,services,people,categories,serviceFacts,bookingLinks,enquiryLink,serviceMessage,feeLabel,durationText };
}
