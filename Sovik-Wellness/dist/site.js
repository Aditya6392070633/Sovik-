(() => {
const data = {"services":[{"id":"full-body-abhyanga","group":"abhyanga","name":["Full body oil massage","पूरे शरीर की तेल मालिश"],"traditionalName":["Full Body Abhyanga","फुल बॉडी अभ्यंग"],"keywords":[],"subtitle":["Full Body Massage","पूरे शरीर की मालिश"],"description":["A therapist massages your whole body with warm herbal oil.","थेरेपिस्ट गर्म हर्बल तेल से आपके पूरे शरीर की मालिश करते हैं।"],"duration":["45–60 min","45–60 मिनट"],"price":1440,"original":1800,"programme":false,"picture":"abhyanga-massage.webp"},{"id":"potli-massage","group":"abhyanga","name":["Warm herbal pouch massage","गर्म पोटली से मालिश"],"traditionalName":["Potli Massage","पोटली मालिश"],"keywords":[],"subtitle":["Herbal Pouch Therapy","हर्बल पोटली चिकित्सा"],"description":["The therapist gently presses warm cloth pouches filled with herbs against the body.","थेरेपिस्ट जड़ी-बूटियों की गर्म पोटली से शरीर पर हल्का दबाव देते हैं।"],"duration":["45–60 min","45–60 मिनट"],"price":1600,"original":2000,"programme":false,"picture":"potli-massage.webp"},{"id":"back-massage","group":"abhyanga","name":["Back massage","पीठ की मालिश"],"traditionalName":["Back Massage","बैक मालिश"],"keywords":["पीठ","कंधा"],"subtitle":["Prishtha Abhyanga","पृष्ठ अभ्यंग"],"description":["An oil massage for your back and shoulders.","आपकी पीठ और कंधों की तेल से मालिश होती है।"],"duration":["30-45 min","30-45 मिनट"],"price":800,"original":1000,"programme":false,"picture":"head-massage.webp"},{"id":"head-massage","group":"abhyanga","name":["Head massage","सिर की मालिश"],"traditionalName":["Head massage","हेड मसाज"],"keywords":[],"subtitle":["Shiro Abhyanga","शिरो अभ्यंग"],"description":["The therapist gently massages your scalp by hand.","थेरेपिस्ट हल्के हाथों से आपके सिर की मालिश करते हैं।"],"duration":["30–40 min","30–40 मिनट"],"price":960,"original":1200,"programme":false,"picture":"back-massage.webp"},{"id":"foot-massage","group":"abhyanga","name":["Foot massage","पैरों की मालिश"],"traditionalName":["Foot Massage","फुट मसाज"],"keywords":["पांव","पाँव","तलवा","एड़ी"],"subtitle":["Padabhyanga","पादाभ्यंग"],"description":["A gentle oil massage for your feet and soles.","तेल से आपके पैरों और तलवों की हल्की मालिश होती है।"],"duration":["30-45 min","30-45 मिनट"],"price":960,"original":1200,"programme":false,"picture":"foot-massage.webp"},{"id":"chair-massage","group":"abhyanga","name":["Seated massage","कुर्सी पर मालिश"],"traditionalName":["Chair Massage","चेयर मसाज"],"keywords":[],"subtitle":["Quick Stress Release","त्वरित तनाव मुक्ति"],"description":["Sit on a chair while the therapist massages your upper body.","आप कुर्सी पर बैठते हैं और थेरेपिस्ट शरीर के ऊपरी हिस्से की मालिश करते हैं।"],"duration":["30-45 min","30-45 मिनट"],"price":800,"original":1000,"programme":false,"picture":"chair-massage.webp"},{"id":"cupping-therapy","group":"cupping","name":["Cupping therapy","कपिंग थेरेपी"],"traditionalName":["Cupping Therapy","कपिंग थेरेपी"],"keywords":[],"subtitle":["Dry & Wet Cupping","ड्राई और वेट कपिंग"],"description":["The therapist uses special cups on the skin. Call to ask about the options.","थेरेपिस्ट त्वचा पर विशेष कप लगाते हैं। विकल्प जानने के लिए फ़ोन करें।"],"duration":["30–45 min","30–45 मिनट"],"price":1440,"original":1800,"programme":false,"picture":"body-care-massage.webp"},{"id":"janu-basti","group":"basti","name":["Warm oil care for knees","घुटनों पर गर्म तेल की देखभाल"],"traditionalName":["Janu Basti","जानु बस्ती"],"keywords":["घुटना","घुटने","घुटनों"],"subtitle":["Knee Pain Relief","घुटने के दर्द से राहत"],"description":["Warm oil is held around the knee. This service is called Janu Basti.","घुटने के आसपास गर्म तेल रखा जाता है। इसे जानु बस्ती कहते हैं।"],"duration":["30–45 min","30–45 मिनट"],"price":1440,"original":1800,"programme":false,"note":["₹1,200 on a package","पैकेज पर ₹1,200"],"picture":"janu-basti.webp"},{"id":"greeva-basti","group":"basti","name":["Warm oil care for the neck","गर्दन पर गर्म तेल की देखभाल"],"traditionalName":["Greeva Basti","ग्रीवा बस्ती"],"keywords":[],"subtitle":["Cervical Pain Relief","गर्दन के दर्द से राहत"],"description":["Warm oil is held at the back of the neck. This is called Greeva Basti.","गर्दन के पिछले हिस्से पर गर्म तेल रखा जाता है। इसे ग्रीवा बस्ती कहते हैं।"],"duration":["30–45 min","30–45 मिनट"],"price":1440,"original":1800,"programme":false,"note":["₹1,200 on a package","पैकेज पर ₹1,200"],"picture":"greeva-basti.webp"},{"id":"kati-basti","group":"basti","name":["Warm oil care for the lower back","कमर पर गर्म तेल की देखभाल"],"traditionalName":["Kati Basti","कटि बस्ती"],"keywords":[],"subtitle":["Back Pain Relief","पीठ के दर्द से राहत"],"description":["Warm oil is held on the lower back. This is called Kati Basti.","कमर के निचले हिस्से पर गर्म तेल रखा जाता है। इसे कटि बस्ती कहते हैं।"],"duration":["30–45 min","30–45 मिनट"],"price":1440,"original":1800,"programme":false,"note":["₹1,200 on a package","पैकेज पर ₹1,200"],"picture":"kati-basti.webp"},{"id":"hridaya-basti","group":"basti","name":["Chest oil care (Hridaya Basti)","सीने पर तेल की देखभाल (हृदय बस्ती)"],"traditionalName":["Hridaya Basti","हृदय बस्ती"],"keywords":[],"subtitle":["Heart Care Therapy","हृदय देखभाल चिकित्सा"],"description":["The therapist applies warm oil to the chest area.","थेरेपिस्ट सीने के हिस्से पर गर्म तेल लगाते हैं।"],"duration":["30–45 min","30–45 मिनट"],"price":1200,"original":1500,"programme":false,"picture":"hridaya-basti.webp"},{"id":"lungs-basti","group":"basti","name":["Chest oil care (Lungs Basti)","छाती पर तेल की देखभाल (लंग्स बस्ती)"],"traditionalName":["Lungs Basti","फेफड़े बस्ती"],"keywords":[],"subtitle":["Respiratory Care","श्वसन देखभाल"],"description":["A traditional oil session for the chest. Call to ask how the visit works.","छाती के हिस्से पर तेल लगाया जाता है। सत्र के बारे में जानने के लिए फ़ोन करें।"],"duration":["30–45 min","30–45 मिनट"],"price":1200,"original":1500,"programme":false,"picture":"lungs-basti.webp"},{"id":"liver-basti","group":"basti","name":["Upper abdomen oil care","पेट के ऊपरी हिस्से पर तेल की देखभाल"],"traditionalName":["Liver Basti","लिवर बस्ती"],"keywords":[],"subtitle":["Digestive & Liver Care","पाचन और लिवर देखभाल"],"description":["The therapist applies oil to the upper part of the belly.","थेरेपिस्ट पेट के ऊपरी हिस्से पर तेल लगाते हैं।"],"duration":["30–45 min","30–45 मिनट"],"price":1200,"original":1500,"programme":false,"picture":"liver-basti.webp"},{"id":"navel-displacement-care","group":"nabhi","name":["Care around the navel","नाभि के आसपास देखभाल"],"traditionalName":["Navel Displacement Care","नाभि विस्थापन देखभाल"],"keywords":["नाभि","पेट"],"subtitle":["Nabhi Sthan","नाभि स्थान"],"description":["A traditional hands-on session for the area around the belly button.","थेरेपिस्ट नाभि के आसपास के हिस्से की पारंपरिक तरीके से देखभाल करते हैं।"],"duration":["30–45 min","30–45 मिनट"],"price":1200,"original":1500,"programme":false,"picture":"nabhi-basti.webp"},{"id":"jal-neti","group":"shatkarma","name":["Nose rinsing (Jal Neti)","नाक की सफाई (जल नेति)"],"traditionalName":["Jal Neti","जल नेति"],"keywords":[],"subtitle":["Nasal Irrigation","नासिका सिंचन"],"description":["A practitioner guides you through a traditional nose-rinsing session.","विशेषज्ञ आपको नाक की सफाई की पारंपरिक क्रिया में मार्गदर्शन देते हैं।"],"duration":["15-30 min","15-30 मिनट"],"price":960,"original":1200,"programme":false,"picture":"jal-neti.webp"},{"id":"rubber-neti","group":"shatkarma","name":["Nose care (Sutra Neti)","नाक की देखभाल (सूत्र नेति)"],"traditionalName":["Rubber Neti","रबर नेति"],"keywords":[],"subtitle":["Advanced Nasal Cleansing","उन्नत नासिका शुद्धि"],"description":["A practitioner guides this traditional nasal care session. Call to ask what it involves.","यह सत्र विशेषज्ञ की देखरेख में होता है। इसकी जानकारी फ़ोन पर लें।"],"duration":["30 min","30 मिनट"],"price":960,"original":1200,"programme":false,"picture":"rubber-neti.webp"},{"id":"kunjal-kriya","group":"shatkarma","name":["Kunjal Kriya","कुंजल क्रिया"],"traditionalName":["Kunjal Kriya","कुंजल क्रिया"],"keywords":[],"subtitle":["Digestive Detox","पाचन डिटॉक्स"],"description":["A traditional yoga cleansing practice. Speak to the team about the supervised session.","यह योग की पारंपरिक शुद्धि क्रिया है। सत्र की जानकारी टीम से फ़ोन पर लें।"],"duration":["15-30 min","15-30 मिनट"],"price":800,"original":1000,"programme":false,"picture":"kunjal-kriya.webp"},{"id":"netra-shuddhi","group":"shatkarma","name":["Eye care (Netra Shuddhi)","आँखों की देखभाल (नेत्र शुद्धि)"],"traditionalName":["Netra Shuddhi","नेत्र शुद्धि"],"keywords":[],"subtitle":["Eye Wash Therapy","आँख धोने की चिकित्सा"],"description":["A practitioner guides a traditional eye-washing session.","विशेषज्ञ की देखरेख में आँखों की सफाई का पारंपरिक सत्र होता है।"],"duration":["15-30 min","15-30 मिनट"],"price":800,"original":1000,"programme":false,"picture":"netra-shuddhi.webp"},{"id":"pranayama","group":"yoga","name":["Breathing exercises","साँस के व्यायाम"],"traditionalName":["Pranayama","प्राणायाम"],"keywords":["सांस","श्वास","breathwork"],"subtitle":["Breathwork","श्वास अभ्यास"],"description":["Practise breathing exercises at home with a yoga instructor.","योग शिक्षक के साथ घर पर साँस के व्यायाम सीखें।"],"duration":["60 min","60 मिनट"],"price":12000,"original":15000,"programme":true,"note":["24-day programme","24-दिवसीय कार्यक्रम"],"picture":"pranayama-1.webp"},{"id":"therapeutic-yoga","group":"yoga","name":["Gentle yoga","हल्का योग"],"traditionalName":["Therapeutic Yoga","चिकित्सीय योग"],"keywords":[],"subtitle":["Short Yoga Sessions","छोटे योग सत्र"],"description":["A yoga instructor guides you through gentle movements.","योग शिक्षक आपको हल्के आसन कराते हैं।"],"duration":["60 min","60 मिनट"],"price":12000,"original":15000,"programme":true,"note":["24-day programme","24-दिवसीय कार्यक्रम"],"picture":"yoga-therapeutic.webp"},{"id":"chair-yoga","group":"yoga","name":["Yoga on a chair","कुर्सी पर योग"],"traditionalName":["Chair Yoga","चेयर योग"],"keywords":[],"subtitle":["Seated Yoga Session","बैठकर किया जाने वाला योग सत्र"],"description":["Practise seated yoga using a chair for support.","कुर्सी के सहारे बैठकर योग करें।"],"duration":["60 min","60 मिनट"],"price":12000,"original":15000,"programme":true,"note":["24-day programme","24-दिवसीय कार्यक्रम"],"picture":"chair-yoga.webp"},{"id":"online-yoga","group":"yoga","name":["Live online yoga","वीडियो कॉल पर योग"],"traditionalName":["Online Yoga","ऑनलाइन योग"],"keywords":[],"subtitle":["Live Video Sessions","लाइव वीडियो सत्र"],"description":["Join a yoga instructor from home on a live video call.","घर से वीडियो कॉल पर योग शिक्षक के साथ अभ्यास करें।"],"duration":["60 min","60 मिनट"],"price":9000,"original":15000,"programme":true,"note":["24-day programme","24-दिवसीय कार्यक्रम"],"picture":"online-yoga.webp"},{"id":"senior-citizen-care","group":"special-care","name":["Care for seniors","बुज़ुर्गों की देखभाल"],"traditionalName":["Senior Citizen Care","वरिष्ठ नागरिक देखभाल"],"keywords":["बुजुर्ग","बुजुर्गों","elderly"],"subtitle":["Elderly Wellness Support","बुज़ुर्गों के लिए वेलनेस सहायता"],"description":["Gentle massage and movement sessions for older adults at home.","बुज़ुर्गों के लिए घर पर हल्की मालिश और चलने-फिरने का अभ्यास।"],"duration":["60 min","60 मिनट"],"price":12000,"original":15000,"programme":true,"note":["24-day programme","24-दिवसीय कार्यक्रम"],"picture":"senior-citizen-care-1.webp"},{"id":"pregnancy-ladies-care","group":"special-care","name":["Care for women","महिलाओं की देखभाल"],"traditionalName":["Pregnancy & Ladies Care","गर्भावस्था और महिला देखभाल"],"keywords":[],"subtitle":["Prenatal & Women's Wellness","प्रसवपूर्व और महिला वेलनेस"],"description":["Call to discuss care during pregnancy or at other stages of life.","गर्भावस्था या जीवन के दूसरे पड़ावों में देखभाल के लिए टीम से बात करें।"],"duration":["60 min","60 मिनट"],"price":14400,"original":18000,"programme":true,"note":["24-day programme","24-दिवसीय कार्यक्रम"],"picture":"pregnancy-ladies-care.webp"}],"people":[{"id":"sohit-kumar","name":"Sohit Kumar","title":["Founder & Ayurvedic Wellness Lead","संस्थापक और आयुर्वेदिक वेलनेस प्रमुख"],"role":["Founder","संस्थापक"],"picture":"founder.webp","bio":["Sohit leads the home-care practice, with a focus on traditional Ayurvedic techniques and therapist standards.","सोहित पारंपरिक आयुर्वेदिक पद्धतियों और थेरेपिस्ट के मानकों पर ध्यान देते हुए घरेलू देखभाल का नेतृत्व करते हैं।"]},{"id":"vikas-kumar","name":"Vikas Kumar","title":["Co-Founder & Operations Lead","सह-संस्थापक और परिचालन प्रमुख"],"role":["Co-Founder","सह-संस्थापक"],"picture":"cofounder.webp","bio":["Vikas coordinates bookings, home visits and follow-ups, and looks after the day-to-day experience of clients.","विकास बुकिंग, घर पर विज़िट और फ़ॉलो-अप का समन्वय करते हैं और ग्राहकों के अनुभव का ध्यान रखते हैं।"]},{"id":"dr-ananya-gautam","name":"Dr. Ananya Gautam","title":["MD (Ayurveda) – Panchakarma","एमडी (आयुर्वेद) – पंचकर्म"],"role":["Doctor","डॉक्टर"],"picture":"doctor-annya-gautam.webp","bio":["Dr. Gautam specialises in Panchakarma and offers individual Ayurvedic consultations and lifestyle guidance.","डॉ. गौतम पंचकर्म विशेषज्ञ हैं और व्यक्तिगत आयुर्वेदिक परामर्श तथा जीवनशैली मार्गदर्शन देती हैं।"],"fee":["₹1,000 online Consultation Fee","₹1,000 डिजिटल परामर्श शुल्क"]},{"id":"dr-shijin-tp","name":"Dr. Shijin TP","title":["BAMS | Musculoskeletal & Neurological Wellness","बीएएमएस | मस्कुलोस्केलेटल और न्यूरोलॉजिकल वेलनेस"],"role":["Doctor","डॉक्टर"],"picture":"doctor-shijin-tp.webp","bio":["Dr. Shijin’s practice focuses on musculoskeletal and neurological wellness, including movement and joint concerns.","डॉ. शिजिन की रुचि मांसपेशियों, जोड़ों, गतिविधि और तंत्रिका संबंधी वेलनेस में है।"],"fee":["₹1,000 online Consultation Fee","₹1,000 डिजिटल परामर्श शुल्क"]},{"id":"dr-payal-sharma","name":"Dr. Payal Sharma","title":["BAMS, MS (Ayurveda) — Gynecology & Obstetrics","बीएएमएस, एमएस (आयुर्वेद) — स्त्री रोग एवं प्रसूति"],"role":["Doctor","डॉक्टर"],"picture":"doctor-payal-sharma.webp","bio":["Dr. Sharma specialises in women’s health, reproductive wellness and Ayurvedic care across different stages of life.","डॉ. शर्मा महिला स्वास्थ्य, प्रजनन वेलनेस और जीवन के विभिन्न चरणों की आयुर्वेदिक देखभाल में विशेषज्ञ हैं।"],"fee":["₹1,000 online Consultation Fee","₹1,000 डिजिटल परामर्श शुल्क"]}],"contact":{"phone":"+91 96676 57227","phoneHref":"tel:+919667657227","whatsappHref":"https://wa.me/919667657227?text=Namaste%20Sovik%20Wellness%2C%20I'd%20like%20to%20book%20a%20home%20session.","address":"House No. 149 2nd Floor, Vasundhara Sector 3, Ghaziabad, 201012","facebookUrl":"https://www.facebook.com/share/1Q1iqH2AFh/","instagramUrl":"https://www.instagram.com/sovikwellness?igsi=Z2FyNGg4OHg5YnM5&utm_source=ig_contact_invite"},"categories":{"abhyanga":["Oil massage","तेल मालिश"],"cupping":["Cupping","कपिंग"],"basti":["Warm oil care (Basti)","गर्म तेल की देखभाल (बस्ती)"],"nabhi":["Navel care","नाभि देखभाल"],"shatkarma":["Cleansing practices","योग की शुद्धि क्रियाएँ"],"yoga":["Yoga & breathing","योग और साँस के व्यायाम"],"special-care":["Care for seniors and women","बुज़ुर्गों और महिलाओं की देखभाल"]},"gallery":[["Group yoga practice","समूह योग अभ्यास"],["Inside a yoga session","योग सत्र की झलक"],["The Sovik team together","सोविक टीम एक साथ"],["Guided movement","निर्देशित योग अभ्यास"],["A moment after class","कक्षा के बाद का एक पल"],["Time outdoors","प्रकृति के बीच"],["Seated group practice","समूह में बैठकर योग"],["A community gathering","सामुदायिक कार्यक्रम"],["At the wellness workshop","वेलनेस कार्यशाला में"],["The team at Sovik","सोविक की टीम"],["Meet the workshop team","कार्यशाला की टीम"],["A group event","समूह कार्यक्रम"],["In the mountains","पहाड़ों में"],["After the workshop","कार्यशाला के बाद"],["Sharing the practice","अभ्यास साझा करते हुए"]]};
function makeView(data, base, page, language) {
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

})();