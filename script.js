/* ROOMZY — Room Rent & PG Services (Govindgarh & Rewa, MP) | Upgraded Dynamic Engine (v2)
   Features: JSON Fallback + Firestore Priority Lock, safeUrl Auto-Fix, 24x7 Hybrid Status,
   2-Column Venture Portals, Connect with AKS EMPIRE Circular Icons, Draggable Ask Aksa AI */
(function () {
  'use strict';

  var CMS_STORAGE_KEY = 'roomzy_cms_data_v1';
  var SHORTLIST_KEY = 'roomzy_shortlist_v1';
  var DEFAULT_CMS = {"updatedAt": 0, "brand": {"name": "ROOMZY", "subtitle": "ROOM RENT • PG SERVICES", "logo": "", "parentUnit": "AKS HOME CONNECT", "parentVenture": "An AKS EMPIRE Venture", "heroBadge": "AKS HOME CONNECT • Govindgarh & Rewa (M.P.)", "heroTitleLine1": "Verified Rooms & PGs,", "heroTitleHighlight": "Hassle-Free Living.", "heroSubtext": "Safe, clean, and budget-friendly single rooms, boys & girls PGs, and 1 BHK flats exclusively in Govindgarh & Rewa (M.P.) — curated for students and working professionals with zero hidden hassle.", "heroTitleHi1": "सत्यापित रूम और पीजी,", "heroTitleHiHighlight": "आरामदायक और सुरक्षित निवास।", "heroSubtextHi": "गोविंदगढ़ और रीवा (म.प्र.) में छात्रों और वर्किंग प्रोफेशनल्स के लिए सुरक्षित, साफ-सुथरे सिंगल रूम, बॉयज व गर्ल्स पीजी और 1 BHK फ्लैट्स — बिना किसी छुपे चार्ज के।", "openHour": 10, "closeHour": 18, "hoursLabel": "10:00 AM – 6:00 PM", "metrics": [{"value": "100%", "label": "Verified Owners & Rooms", "accent": "white"}, {"value": "Zero", "label": "Hidden Charges", "accent": "teal"}, {"value": "Same-Day", "label": "Free Property Visit", "accent": "gold"}, {"value": "Govindgarh", "label": "& Rewa Local Focus", "accent": "white"}]}, "menu": [{"label": "Rooms & PGs", "href": "#listings", "visible": true}, {"label": "Facilities", "href": "#facilities", "visible": true}, {"label": "Calculator", "href": "#calculator", "visible": true}, {"label": "Checklist", "href": "#checklist", "visible": true}, {"label": "How It Works", "href": "#how-it-works", "visible": true}, {"label": "Contact", "href": "#contact", "visible": true}], "rates": {"tiffinMonthly": 2200, "utilityMonthly": 400, "wifiMonthly": 300, "minRentSlider": 2000, "maxRentSlider": 10000, "defaultRentSlider": 4500, "categories": ["Single Room", "Boys PG", "Girls PG", "1 BHK / Flat", "Shared Room"], "mustHaveAmenities": ["Wi-Fi", "Meals", "AC", "Power Backup", "CCTV"], "landmarks": ["Main Market", "College Road", "Bus Stand", "Civil Lines", "Fort Road", "New Colony"]}, "properties": [{"id": 1, "title": "Sunrise Furnished Single Room", "category": "Single Room", "landmark": "Main Market", "location": "Near Main Market, Govindgarh, Rewa", "price": 3200, "depositAmount": 3200, "deposit": "₹3,200 (1 Month)", "idealFor": "Students & Working Pros", "genderTag": "All Welcome", "availability": "Available Now", "amenities": ["Attached Bath", "Bed & Study Table", "RO Water", "24x7 Water"], "description": "Bright, well-ventilated furnished single room with separate electricity sub-meter, study desk, and peaceful neighborhood.", "photos": [{"url": "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=800&q=80", "label": "Bedroom View"}, {"url": "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80", "label": "Clean Attached Bath"}, {"url": "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=800&q=80", "label": "Study & Sunlight"}, {"url": "", "label": "Extra View"}]}, {"id": 2, "title": "AKS Scholars Boys PG", "category": "Boys PG", "landmark": "College Road", "location": "College Road, Govindgarh, Rewa", "price": 4500, "depositAmount": 2000, "deposit": "₹2,000", "idealFor": "Male Students", "genderTag": "Boys Only", "availability": "Only 2 Beds Left", "amenities": ["Home-Style Meals", "High-Speed Wi-Fi", "Power Backup", "CCTV Security"], "description": "Clean twin-sharing PG for college and competitive exam students with freshly cooked meals, study environment, and CCTV.", "photos": [{"url": "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=800&q=80", "label": "Twin Sharing Room"}, {"url": "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=800&q=80", "label": "Study Area"}, {"url": "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=800&q=80", "label": "Washroom & Hygiene"}, {"url": "", "label": "Extra View"}]}, {"id": 3, "title": "Shanti Safe Girls PG", "category": "Girls PG", "landmark": "Civil Lines", "location": "Civil Lines Road, Govindgarh, Rewa", "price": 4800, "depositAmount": 2500, "deposit": "₹2,500", "idealFor": "Female Students & Working Women", "genderTag": "Girls Only", "availability": "Only 1 Bed Left", "amenities": ["Female Warden", "CCTV & Biometric", "Meals Included", "Wi-Fi & RO"], "description": "Secure, family-managed girls PG with hygienic dining, spacious airy rooms, inverter backup, and round-the-clock security.", "photos": [{"url": "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=800&q=80", "label": "Airy PG Room"}, {"url": "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=800&q=80", "label": "Hygienic Dining"}, {"url": "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=800&q=80", "label": "Secure Premises"}, {"url": "", "label": "Extra View"}]}, {"id": 4, "title": "Lakeview Independent 1 BHK Flat", "category": "1 BHK / Flat", "landmark": "Fort Road", "location": "Near Govindgarh Fort Road, Rewa", "price": 6500, "depositAmount": 6500, "deposit": "₹6,500 (1 Month)", "idealFor": "Working Professionals / Small Family", "genderTag": "Family / Pro", "availability": "Available Now", "amenities": ["Modular Kitchen", "Balcony", "Two-Wheeler Parking", "Separate Meter"], "description": "Spacious independent 1 BHK with hall, bedroom, kitchen, and private balcony. Great ventilation and easy transport access.", "photos": [{"url": "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80", "label": "Living Hall"}, {"url": "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=800&q=80", "label": "Kitchen Space"}, {"url": "https://images.unsplash.com/photo-1560185127-6ed189bf02f4?auto=format&fit=crop&w=800&q=80", "label": "Bedroom & Balcony"}, {"url": "", "label": "Extra View"}]}, {"id": 5, "title": "Budget Twin Shared Room", "category": "Shared Room", "landmark": "Bus Stand", "location": "Bus Stand Area, Govindgarh, Rewa", "price": 2400, "depositAmount": 1500, "deposit": "₹1,500", "idealFor": "Students on Budget", "genderTag": "Boys Only", "availability": "Available Now", "amenities": ["2 Single Beds", "Ceiling Fan & Cooler Point", "RO Water", "Bike Parking"], "description": "Affordable shared accommodation just 3 minutes from main bus stand. Clean washrooms and supportive landlord.", "photos": [{"url": "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=800&q=80", "label": "Twin Beds Setup"}, {"url": "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80", "label": "Clean Washroom"}, {"url": "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80", "label": "Ventilation & Window"}, {"url": "", "label": "Extra View"}]}, {"id": 6, "title": "Executive AC Single Studio", "category": "Single Room", "landmark": "New Colony", "location": "New Colony, Govindgarh, Rewa", "price": 5500, "depositAmount": 5500, "deposit": "₹5,500", "idealFor": "Working Professionals", "genderTag": "Working Pros", "availability": "Filling Fast", "amenities": ["AC & Wardrobe", "High-Speed Wi-Fi", "Power Backup", "Attached Kitchenette"], "description": "Modern executive studio room designed for bankers, teachers, and professionals seeking quiet comfort and privacy.", "photos": [{"url": "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=80", "label": "AC Studio Room"}, {"url": "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=800&q=80", "label": "Wardrobe & Desk"}, {"url": "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=800&q=80", "label": "Modern Bath"}, {"url": "", "label": "Extra View"}]}], "facilities": [{"title": "100% Verified Listings", "description": "We inspect every room, bathroom, water supply, and security lock in Govindgarh & Rewa before listing.", "color": "navy", "icon": "shield"}, {"title": "Wi-Fi & Power Backup", "description": "Study-ready rooms with high-speed internet options, inverter backup, and RO drinking water.", "color": "teal", "icon": "wifi"}, {"title": "Transparent Monthly Rent", "description": "Clear monthly rent, security deposit, and electricity meter terms upfront with no surprises.", "color": "gold", "icon": "rupee"}], "steps": [{"num": "01", "title": "Shortlist Your Room", "description": "Browse verified rooms & PGs in Govindgarh & Rewa by budget, category, and facilities.", "color": "navy"}, {"num": "02", "title": "Book a Free Visit", "description": "Tap WhatsApp to schedule a same-day guided visit with our local Govindgarh & Rewa team.", "color": "teal"}, {"num": "03", "title": "Verify & Shift Easily", "description": "Complete quick ID verification, sign simple terms, and move into your new space.", "color": "gold"}], "ownerBanner": {"badge": "AKS HOME CONNECT • Property Partners", "title": "Have a Vacant Room, PG, or Flat in Govindgarh or Rewa?", "description": "List your property with ROOMZY and get verified student & working professional tenants quickly without hassle.", "btnText": "List Your Property Free"}, "checklist": [{"num": "01", "title": "Valid Govt. ID Proof", "description": "Original & 1 photocopy of valid Government Photo ID for tenant verification.", "color": "navy"}, {"num": "02", "title": "College / Office ID", "description": "Student Admission Slip / College ID or Job Offer / Office ID card for priority PG allocation.", "color": "teal"}, {"num": "03", "title": "2 Passport Photos", "description": "Recent passport-size photographs along with an emergency parent or guardian contact number.", "color": "gold"}, {"num": "04", "title": "Roomzy Verification", "description": "Our local Govindgarh & Rewa team assists with transparent rent terms, meter reading check, and verification.", "color": "emerald"}], "faqs": [{"q": "Where does ROOMZY provide room & PG services?", "a": "ROOMZY currently serves Govindgarh and Rewa (Madhya Pradesh) exclusively — covering College Road, Main Market, Bus Stand, Civil Lines, Fort Road, New Colony, and nearby Rewa localities."}, {"q": "What documents are required to shift into a Room or PG?", "a": "You only need a valid Government Photo ID, 2 passport-size photos, and a Student College ID or Job ID (if applicable) for quick police & owner verification."}, {"q": "Is the property visit really free?", "a": "Yes! Scheduling a guided visit with our Govindgarh & Rewa team is completely free. You can inspect the room, water supply, and neighborhood before making any payment."}, {"q": "How is the security deposit handled?", "a": "Security deposits are transparently stated on every listing (typically ₹1,500 to 1 month's rent) and are refundable at move-out after standard notice and electricity settlement."}, {"q": "Are Girls PGs safe for outstation students?", "a": "All Girls PG listings under AKS HOME CONNECT are family-managed or have dedicated female wardens, CCTV surveillance, and strict visitor guidelines for complete peace of mind."}], "units": [{"name": "AKS EMPIRE", "subtitle": "Main Parent Hub", "icon": "empire", "link": "https://aksempires.github.io/Aks/"}, {"name": "SOLVIA", "subtitle": "Online & Finance", "icon": "solvia", "link": "https://aksempires.github.io/Solvia/"}, {"name": "KREON", "subtitle": "Web & Mobile Tech", "icon": "kreon", "link": "https://aksempires.github.io/Kreon/"}, {"name": "ARTHAM", "subtitle": "Insurance & Loans", "icon": "artham", "link": "https://aksempires.github.io/Artham/"}, {"name": "SAFAR", "subtitle": "Travel & Cabs", "icon": "safar", "link": "https://aksempires.github.io/Safar/"}, {"name": "HOMECRAFT", "subtitle": "Home & Interiors", "icon": "homecraft", "link": "https://aksempires.github.io/Homecraft/"}], "contact": {"whatsapp": "917804872610", "phoneDisplay": "+91 78048 72610", "email": "empiresaks@gmail.com", "location": "Govindgarh & Rewa, Madhya Pradesh", "mapUrl": "https://maps.google.com/?q=Govindgarh,Rewa,Madhya+Pradesh", "hoursNote": "24×7 Online • Visits & Calls: 10:00 AM – 6:00 PM (Mon–Sat, Sunday Off)", "domainText": "aksempire.com", "domainUrl": "https://aksempires.github.io/Aks/", "footerAbout": "AKS HOME CONNECT | An AKS EMPIRE Venture. Your trusted destination in Govindgarh & Rewa (M.P.) for verified single rooms, boys & girls PGs, and budget-friendly 1 BHK flats.", "footerCopyright": "© 2026 ROOMZY — AKS HOME CONNECT | An AKS EMPIRE Venture. All Rights Reserved.", "socialTitle": "CONNECT WITH AKS EMPIRE", "socials": {"instagram": "https://www.instagram.com/aks_empires?gwpx=MWc4aGs0NW8wc2VoYg==", "facebook": "https://www.facebook.com/share/1FHucmRz3Z/", "youtube": "https://www.youtube.com/channel/UC1mTWSUuj5QJGnz1FOPQQjw", "telegram": "https://t.me/aks_empires", "x": ""}}, "assistant": {"enabled": true, "name": "Ask Aksa", "subtitle": "AKS EMPIRE • Roomzy Stay Assistant", "greetingEn": "Namaste! I'm Aksa from AKS EMPIRE. Looking for a verified Single Room, Boys/Girls PG, or 1 BHK Flat in Govindgarh or Rewa?", "greetingHi": "नमस्ते! मैं अक्सा (AKS EMPIRE) हूँ। क्या आप गोविंदगढ़ या रीवा में सत्यापित सिंगल रूम, बॉयज/गर्ल्स पीजी या 1 BHK फ्लैट खोज रहे हैं?"}};

  var ROOMZY_SVG = '<svg class="w-full h-full" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">'
    + '<path d="M8 28L32 8L56 28" stroke="#0F294A" stroke-width="5.2" stroke-linecap="square" stroke-linejoin="miter"/>'
    + '<path d="M16 24V54H26" stroke="#0F294A" stroke-width="4.8" stroke-linecap="square"/>'
    + '<path d="M32 16L25 22H39L32 16Z" fill="#D97706"/>'
    + '<path d="M26 28H42V40C42 40 36 42 36 42L46 54H39L31 44V54H26V28Z" fill="#0D9488"/>'
    + '<path d="M40 24C46 24 49 28 49 33C49 37.5 46 40.5 41.5 41.8L50 54H43.5L36 43" stroke="#0F294A" stroke-width="4.4" stroke-linecap="square"/>'
    + '</svg>';

  var cms = JSON.parse(JSON.stringify(DEFAULT_CMS));
  var selectedCategory = 'All';
  var selectedLandmark = 'All';
  var showShortlistOnly = false;
  var activeModalProperty = null;
  var modalPhotoIndex = 0;
  var touchStartX = 0;
  var roommateSplit = 1;
  var currentLang = 'en';
  var selectedAmenities = new Set();
  var cardIntervals = [];
  var firestoreLocked = false;

  function loadShortlist() {
    try {
      var raw = localStorage.getItem(SHORTLIST_KEY);
      var arr = raw ? JSON.parse(raw) : [];
      return new Set(Array.isArray(arr) ? arr.map(String) : []);
    } catch (e) { return new Set(); }
  }
  var shortlistedIds = loadShortlist();
  function persistShortlist() {
    try { localStorage.setItem(SHORTLIST_KEY, JSON.stringify(Array.from(shortlistedIds))); } catch (e) {}
  }

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  /* Auto-fixes bare domains and blocks protocol-relative // */
  function safeUrl(u) {
    var s = String(u || '').trim();
    if (!s || s.indexOf('//') === 0) return '#';
    if (/^(https?:\/\/|mailto:|tel:|#|\/|\.|assets\/|data:image\/)/i.test(s)) return s;
    if (/^(www\.)?[a-z0-9-]+(\.[a-z0-9-]+)+([\/?#].*)?$/i.test(s)) return 'https://' + s;
    return '#';
  }

  function getWaNum() {
    var raw = String((cms.contact && cms.contact.whatsapp) || '917804872610').replace(/\D/g, '');
    if (raw === '919630115035' || raw === '9630115035') raw = '917804872610';
    if (raw.length === 10) raw = '91' + raw;
    return raw || '917804872610';
  }

  function getEmail() {
    var em = String((cms.contact && cms.contact.email) || 'empiresaks@gmail.com').trim();
    if (!em || /^contact@aksempire\.com$/i.test(em)) return 'empiresaks@gmail.com';
    return em;
  }

  function getParentHubUrl() {
    var u = (cms.contact && cms.contact.domainUrl) ? String(cms.contact.domainUrl).trim() : '';
    if (!u || /^https?:\/\/(www\.)?aksempire\.com\/?$/i.test(u)) {
      return 'https://aksempires.github.io/Aks/';
    }
    return safeUrl(u);
  }

  function hasFirebase() {
    var cfg = window.ROOMZY_FIREBASE_CONFIG;
    return !!(cfg && cfg.apiKey && cfg.projectId && typeof firebase !== 'undefined');
  }

  function mergeCms(inc) {
    var base = JSON.parse(JSON.stringify(DEFAULT_CMS));
    if (!inc || typeof inc !== 'object') return base;
    Object.keys(base).forEach(function (k) {
      if (inc[k] !== undefined) {
        if (Array.isArray(base[k])) {
          base[k] = Array.isArray(inc[k]) ? inc[k] : base[k];
        } else if (base[k] && typeof base[k] === 'object') {
          base[k] = Object.assign({}, base[k], inc[k]);
          if (k === 'contact') {
            var mergedSocials = Object.assign({}, DEFAULT_CMS.contact.socials);
            var incSoc = (inc.contact && inc.contact.socials) || {};
            Object.keys(incSoc).forEach(function (sk) {
              if (String(incSoc[sk] || '').trim()) mergedSocials[sk] = String(incSoc[sk]).trim();
            });
            base.contact.socials = mergedSocials;
            if (!String(base.contact.whatsapp || '').trim() || /9630115035/.test(String(base.contact.whatsapp))) {
              base.contact.whatsapp = DEFAULT_CMS.contact.whatsapp;
            }
          }
        } else {
          base[k] = inc[k];
        }
      }
    });
    return base;
  }

  var toastTimer = null;
  function showToast(msg) {
    var box = document.getElementById('toastBox');
    if (!box) return;
    box.textContent = msg;
    box.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { box.classList.add('hidden'); }, 2800);
  }

  window.__roomzyLogoErr = function (img) {
    if (img && img.parentElement) img.parentElement.innerHTML = ROOMZY_SVG;
  };

  function renderLogoHtml() {
    var logo = (cms.brand && cms.brand.logo || '').trim();
    if (logo) {
      return '<img src="' + esc(safeUrl(logo)) + '" alt="ROOMZY Logo" class="w-full h-full object-contain" onerror="window.__roomzyLogoErr(this)" />';
    }
    return ROOMZY_SVG;
  }

  function ventureIconSvg(key) {
    var k = String(key || '').toLowerCase();
    if (k.indexOf('safar') !== -1) {
      return '<svg class="h-3.5 w-3.5 text-tealbrand-light shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l1.5-4.5A2 2 0 018.4 7h7.2a2 2 0 011.9 1.5L19 13m-14 0v5h2v-2h10v2h2v-5m-14 0h14M7.5 16h.01M16.5 16h.01"/></svg>';
    }
    if (k.indexOf('home') !== -1) {
      return '<svg class="h-3.5 w-3.5 text-tealbrand-light shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M3 12l9-8 9 8M5 10v10h14V10"/></svg>';
    }
    if (k.indexOf('kreon') !== -1) {
      return '<svg class="h-3.5 w-3.5 text-tealbrand-light shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>';
    }
    if (k.indexOf('artham') !== -1) {
      return '<svg class="h-3.5 w-3.5 text-tealbrand-light shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 8c-2 0-3 1-3 2s1 2 3 2 3 1 3 2-1 2-3 2m0-10v2m0 8v2m8-6a8 8 0 11-16 0 8 8 0 0116 0z"/></svg>';
    }
    if (k.indexOf('solvia') !== -1) {
      return '<svg class="h-3.5 w-3.5 text-tealbrand-light shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M3 10h18M5 6h14a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2z"/></svg>';
    }
    return '<svg class="h-3.5 w-3.5 text-tealbrand-light shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z"/></svg>';
  }

  function socialSvg(key) {
    if (key === 'instagram') {
      return '<svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.9"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>';
    }
    if (key === 'facebook') {
      return '<svg class="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z"/></svg>';
    }
    if (key === 'youtube') {
      return '<svg class="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M23.5 6.2a3 3 0 00-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 00.5 6.2 31.4 31.4 0 000 12a31.4 31.4 0 00.5 5.8 3 3 0 002.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 002.1-2.1A31.4 31.4 0 0024 12a31.4 31.4 0 00-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z"/></svg>';
    }
    if (key === 'telegram') {
      return '<svg class="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M21.9 3.6L2.4 11.1c-1.3.5-1.3 1.3-.2 1.6l5 1.6 11.6-7.3c.5-.3 1-.1.6.2L10 15.7l-.4 5.2c.6 0 .8-.3 1.1-.6l2.6-2.5 5.4 4c1 .6 1.7.3 2-.9l3.5-16.5c.4-1.5-.6-2.1-1.6-1.7z"/></svg>';
    }
    return '<svg class="h-4 w-4" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>';
  }

  function parseUnitCard(u) {
    var rawName = String(u.name || '').trim();
    var sub = String(u.subtitle || u.division || '').trim();
    if (!sub && rawName.indexOf('•') !== -1) {
      var parts = rawName.split('•');
      rawName = parts[0].trim();
      sub = parts.slice(1).join('•').trim();
    }
    return {
      title: rawName || 'AKS EMPIRE',
      subtitle: sub || 'AKS EMPIRE Venture',
      icon: u.icon || rawName,
      link: safeUrl(u.link)
    };
  }

  function renderEmpireSocialBar() {
    var c = cms.contact || {};
    var socials = (c.socials && typeof c.socials === 'object') ? c.socials : {};
    var headingEl = document.getElementById('footerSocialHeading');
    var barEl = document.getElementById('footerEmpireSocials');
    if (headingEl) headingEl.textContent = c.socialTitle || 'CONNECT WITH AKS EMPIRE';
    if (!barEl) return;

    var socialMeta = [
      { key: 'instagram', label: 'AKS EMPIRE Instagram' },
      { key: 'facebook', label: 'AKS EMPIRE Facebook' },
      { key: 'youtube', label: 'AKS EMPIRE YouTube' },
      { key: 'telegram', label: 'AKS EMPIRE Telegram' },
      { key: 'x', label: 'AKS EMPIRE X' }
    ];

    var links = [];
    socialMeta.forEach(function (sm) {
      var val = String(socials[sm.key] || DEFAULT_CMS.contact.socials[sm.key] || '').trim();
      if (val) links.push({ key: sm.key, label: sm.label, url: safeUrl(val) });
    });

    barEl.innerHTML = links.map(function (it) {
      return '<a href="' + esc(it.url) + '" target="_blank" rel="noopener noreferrer" aria-label="' + esc(it.label) + '" title="' + esc(it.label) + '" class="empire-social-circle">'
        + socialSvg(it.key) + '</a>';
    }).join('');
  }

  function getValidPhotos(item) {
    var arr = Array.isArray(item.photos) ? item.photos : [];
    var valid = arr.filter(function (p) { return p && p.url && String(p.url).trim(); });
    if (!valid.length && item.image) valid = [{ url: item.image, label: 'Room View' }];
    if (!valid.length) valid = [{ url: 'https://placehold.co/800x500/0F294A/FFFFFF?text=' + encodeURIComponent(item.category || 'ROOMZY'), label: 'Room View' }];
    return valid;
  }

  function stopCardIntervals() {
    cardIntervals.forEach(function (iv) { clearInterval(iv); });
    cardIntervals = [];
  }

  function startCardPhotoSliders() {
    stopCardIntervals();
    document.querySelectorAll('[data-card-gallery]').forEach(function (wrap, gIdx) {
      var slides = wrap.querySelectorAll('.card-photo-slide');
      if (slides.length < 2) return;
      var dots = wrap.querySelectorAll('.card-photo-dot');
      var cur = 0;
      var iv = setInterval(function () {
        slides[cur].classList.remove('is-active');
        if (dots[cur]) dots[cur].classList.remove('is-active');
        cur = (cur + 1) % slides.length;
        slides[cur].classList.add('is-active');
        if (dots[cur]) dots[cur].classList.add('is-active');
      }, 3200 + (gIdx % 3) * 500);
      cardIntervals.push(iv);
    });
  }

  /* =========================================================================
     24x7 HYBRID IST STATUS (Single Unified Updater — No Fighting Observers!)
     ========================================================================= */
  function getISTNow() {
    var now = new Date();
    try {
      var parts = new Intl.DateTimeFormat('en-US', {
        timeZone: 'Asia/Kolkata',
        weekday: 'short',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      }).formatToParts(now);
      var map = {};
      parts.forEach(function (p) { map[p.type] = p.value; });
      return { day: map.weekday, hour: parseInt(map.hour, 10) % 24 };
    } catch (e) {
      var ist = new Date(now.getTime() + (now.getTimezoneOffset() + 330) * 60000);
      var days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
      return { day: days[ist.getDay()], hour: ist.getHours() };
    }
  }

  function updateOpenStatus() {
    var b = cms.brand || {};
    var openH = Number(b.openHour != null ? b.openHour : 10);
    var closeH = Number(b.closeHour != null ? b.closeHour : 18);
    var t = getISTNow();
    var isVisitOpen = (t.day !== 'Sun' && t.hour >= openH && t.hour < closeH);
    var pill = document.getElementById('openStatusPill');
    var dot = document.getElementById('openStatusDot');
    var text = document.getElementById('openStatusText');
    if (!pill || !dot || !text) return;

    if (isVisitOpen) {
      pill.className = 'inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs sm:text-sm font-semibold';
      dot.className = 'w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse flex-shrink-0';
      text.textContent = currentLang === 'hi'
        ? '24×7 ऑनलाइन बुकिंग • विज़िट व कॉल चालू (10 AM – 6 PM)'
        : '24×7 Online Booking • Visits & Calls Open (10 AM – 6 PM)';
    } else {
      pill.className = 'inline-flex items-center gap-2 px-4 py-2 rounded-full bg-teal-50 border border-teal-200 text-teal-900 text-xs sm:text-sm font-semibold';
      dot.className = 'w-2.5 h-2.5 rounded-full bg-tealbrand animate-pulse flex-shrink-0';
      text.textContent = currentLang === 'hi'
        ? '24×7 ऑनलाइन पूछताछ • विज़िट व कॉल: 10 AM – 6 PM (सोम–शनि)'
        : '24×7 Online Enquiry • Visits & Calls: 10 AM – 6 PM (Mon–Sat)';
    }
  }

  function applyLanguage() {
    var b = cms.brand || {};
    var btn = document.getElementById('langToggleBtn');
    var shareText = document.getElementById('shareBtnText');
    var heroHeading = document.getElementById('heroHeading');
    var heroSubtext = document.getElementById('heroSubtext');
    var listingsHeading = document.getElementById('listingsHeading');

    document.documentElement.lang = currentLang;
    if (currentLang === 'hi') {
      if (btn) btn.innerHTML = '<span>English</span>';
      if (shareText) shareText.textContent = 'रूमज़ी शेयर करें';
      if (heroHeading) heroHeading.innerHTML = esc(b.heroTitleHi1 || 'सत्यापित रूम और पीजी,') + '<br /><span class="text-tealbrand-light">' + esc(b.heroTitleHiHighlight || 'आरामदायक और सुरक्षित निवास।') + '</span>';
      if (heroSubtext) heroSubtext.textContent = b.heroSubtextHi || '';
      if (listingsHeading) listingsHeading.textContent = 'उपलब्ध रूम और पीजी (गोविंदगढ़ व रीवा)';
    } else {
      if (btn) btn.innerHTML = '<span>हिन्दी</span>';
      if (shareText) shareText.textContent = 'Share ' + (b.name || 'Roomzy');
      if (heroHeading) heroHeading.innerHTML = esc(b.heroTitleLine1 || 'Verified Rooms & PGs,') + '<br /><span class="text-tealbrand-light">' + esc(b.heroTitleHighlight || 'Hassle-Free Living.') + '</span>';
      if (heroSubtext) heroSubtext.textContent = b.heroSubtext || '';
      if (listingsHeading) listingsHeading.textContent = 'Available Rooms & PGs';
    }
    updateOpenStatus();
    renderAssistant();
  }

  /* =========================================================================
     RENDER ENTIRE DYNAMIC WEBSITE FROM CMS
     ========================================================================= */
  function facilityIconSvg(name) {
    if (name === 'wifi') return '<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.14 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0"/></svg>';
    if (name === 'rupee') return '<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>';
    return '<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>';
  }

  function colorBgClass(c) {
    if (c === 'teal') return 'bg-tealbrand';
    if (c === 'gold') return 'bg-goldbrand';
    if (c === 'emerald') return 'bg-emerald-600';
    return 'bg-navy';
  }

  function renderAllStaticSections() {
    var b = cms.brand || {};
    var c = cms.contact || {};
    var r = cms.rates || {};
    var waNum = getWaNum();
    var email = getEmail();
    var hubUrl = getParentHubUrl();
    var domTxt = c.domainText || 'aksempire.com';
    var waBase = 'https://wa.me/' + waNum + '?text=' + encodeURIComponent('Hello ' + (b.name || 'Roomzy') + ' Team, I would like to enquire about Rooms / PGs in Govindgarh or Rewa.');

    /* Brand & Top Bar */
    document.getElementById('topParentUnit').textContent = b.parentUnit || 'AKS HOME CONNECT';
    document.getElementById('topParentVenture').textContent = b.parentVenture || 'An AKS EMPIRE Venture';
    document.getElementById('topWaLink').href = waBase;
    document.getElementById('topPhoneDisplay').textContent = c.phoneDisplay || '+91 78048 72610';

    var logoHtml = renderLogoHtml();
    document.getElementById('headerLogoSlot').innerHTML = logoHtml;
    document.getElementById('showcaseLogoSlot').innerHTML = logoHtml;
    var fLogo = document.getElementById('footerLogoSlot');
    if (fLogo) fLogo.innerHTML = logoHtml;

    document.getElementById('headerBrandName').textContent = b.name || 'ROOMZY';
    document.getElementById('headerBrandSub').textContent = b.subtitle || 'ROOM RENT • PG SERVICES';
    document.getElementById('showcaseBrandName').textContent = b.name || 'ROOMZY';
    document.getElementById('showcaseBrandSub').textContent = b.subtitle || 'ROOM RENT • PG SERVICES';
    document.getElementById('showcaseLocationPill').href = safeUrl(c.mapUrl || 'https://maps.google.com/?q=Govindgarh,Rewa,Madhya+Pradesh');
    document.getElementById('showcaseLocationText').textContent = 'Service Area: ' + (c.location || 'Govindgarh & Rewa, Madhya Pradesh');
    document.getElementById('heroBadge').textContent = b.heroBadge || 'AKS HOME CONNECT • Govindgarh & Rewa (M.P.)';

    /* Dynamic Navigation Menu */
    var visMenu = (cms.menu || []).filter(function (m) { return m.visible !== false && m.label; });
    document.getElementById('desktopNav').innerHTML = visMenu.map(function (m) {
      var ext = /^https?:\/\//i.test(safeUrl(m.href)) ? ' target="_blank" rel="noopener noreferrer"' : '';
      return '<a href="' + esc(safeUrl(m.href)) + '"' + ext + ' class="hover:text-navy transition-colors">' + esc(m.label) + '</a>';
    }).join('');
    document.getElementById('mobileNavLinks').innerHTML = visMenu.map(function (m) {
      var ext = /^https?:\/\//i.test(safeUrl(m.href)) ? ' target="_blank" rel="noopener noreferrer"' : '';
      return '<a href="' + esc(safeUrl(m.href)) + '"' + ext + ' class="mob-nav-item block px-3 py-2.5 rounded-xl text-sm font-semibold text-navy hover:bg-slate-50">' + esc(m.label) + '</a>';
    }).join('');
    document.getElementById('footerQuickLinks').innerHTML = visMenu.map(function (m) {
      return '<li><a href="' + esc(safeUrl(m.href)) + '" class="hover:text-tealbrand-light transition-colors">' + esc(m.label) + '</a></li>';
    }).join('');
    document.getElementById('mobileWaLink').href = waBase;
    document.getElementById('mobileWaLink').textContent = 'WhatsApp ' + (c.phoneDisplay || '+91 78048 72610');

    /* Hero Trust Metrics */
    document.getElementById('heroMetrics').innerHTML = (b.metrics || []).map(function (mt) {
      var valCls = mt.accent === 'teal' ? 'text-tealbrand-light' : (mt.accent === 'gold' ? 'text-goldbrand-light' : 'text-white');
      return '<div><p class="font-heading font-extrabold text-xl sm:text-2xl ' + valCls + '">' + esc(mt.value) + '</p>'
        + '<p class="text-xs text-slate-300 mt-0.5">' + esc(mt.label) + '</p></div>';
    }).join('');

    /* Dynamic Categories */
    var cats = Array.isArray(r.categories) && r.categories.length ? r.categories : ['Single Room', 'Boys PG', 'Girls PG', '1 BHK / Flat', 'Shared Room'];
    document.getElementById('categorySelect').innerHTML = '<option value="All">All Categories</option>'
      + cats.map(function (ct) { return '<option value="' + esc(ct) + '">' + esc(ct) + '</option>'; }).join('');
    document.getElementById('reqType').innerHTML = cats.map(function (ct) { return '<option>' + esc(ct) + '</option>'; }).join('');
    document.getElementById('ownerType').innerHTML = cats.map(function (ct) { return '<option>' + esc(ct) + '</option>'; }).join('');

    renderFilterControls();

    /* Calculator Bounds & Rates */
    var slider = document.getElementById('calcRentSlider');
    var minR = Number(r.minRentSlider) || 2000;
    var maxR = Number(r.maxRentSlider) || 10000;
    var defR = Number(r.defaultRentSlider) || 4500;
    slider.min = minR; slider.max = maxR; slider.value = Math.min(maxR, Math.max(minR, defR));
    document.getElementById('calcMinLabel').textContent = '₹' + minR.toLocaleString('en-IN');
    document.getElementById('calcMidLabel').textContent = '₹' + Math.round((minR + maxR) / 2).toLocaleString('en-IN');
    document.getElementById('calcMaxLabel').textContent = '₹' + maxR.toLocaleString('en-IN');
    document.getElementById('calcMealsLabel').textContent = 'Tiffin / Mess Meals (+₹' + (Number(r.tiffinMonthly) || 2200).toLocaleString('en-IN') + ')';
    document.getElementById('calcUtilityLabel').textContent = 'Electricity & Wi-Fi Est. (+₹' + (Number(r.utilityMonthly) || 400).toLocaleString('en-IN') + ')';
    document.getElementById('modalWifiLabel').textContent = 'Add Wi-Fi (+₹' + (Number(r.wifiMonthly) || 300).toLocaleString('en-IN') + ')';
    document.getElementById('modalTiffinLabel').textContent = 'Add Tiffin / Mess (+₹' + (Number(r.tiffinMonthly) || 2200).toLocaleString('en-IN') + ')';
    updateBudgetCalculator();

    /* Facilities */
    document.getElementById('facilitiesGrid').innerHTML = (cms.facilities || []).map(function (f) {
      return '<div class="p-6 rounded-2xl bg-ice border border-slate-200/80 hover:border-tealbrand transition-all">'
        + '<div class="w-11 h-11 rounded-xl ' + colorBgClass(f.color) + ' text-white flex items-center justify-center mb-4">' + facilityIconSvg(f.icon) + '</div>'
        + '<h3 class="font-heading font-bold text-base text-navy">' + esc(f.title) + '</h3>'
        + '<p class="text-sm text-slate-600 mt-1.5">' + esc(f.description) + '</p></div>';
    }).join('');

    /* Steps & Owner Banner */
    document.getElementById('stepsGrid').innerHTML = (cms.steps || []).map(function (st, idx) {
      return '<div class="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm relative">'
        + '<span class="inline-flex items-center justify-center w-9 h-9 rounded-xl ' + colorBgClass(st.color) + ' text-white font-heading font-bold text-sm mb-4">' + esc(st.num || ('0' + (idx + 1))) + '</span>'
        + '<h3 class="font-heading font-bold text-base text-navy">' + esc(st.title) + '</h3>'
        + '<p class="text-sm text-slate-600 mt-1.5">' + esc(st.description) + '</p></div>';
    }).join('');

    var ob = cms.ownerBanner || {};
    document.getElementById('ownerBannerBadge').textContent = ob.badge || 'AKS HOME CONNECT • Property Partners';
    document.getElementById('ownerBannerTitle').textContent = ob.title || 'Have a Vacant Room, PG, or Flat in Govindgarh or Rewa?';
    document.getElementById('ownerBannerDesc').textContent = ob.description || '';
    document.getElementById('ownerBannerBtnTxt').textContent = ob.btnText || 'List Your Property Free';

    /* Shifting Checklist */
    document.getElementById('checklistGrid').innerHTML = (cms.checklist || []).map(function (ch, idx) {
      return '<div class="p-5 rounded-2xl bg-ice border border-slate-200/80 flex flex-col gap-2">'
        + '<span class="w-9 h-9 rounded-xl ' + colorBgClass(ch.color) + ' text-white font-heading font-bold text-xs flex items-center justify-center">' + esc(ch.num || ('0' + (idx + 1))) + '</span>'
        + '<h3 class="font-heading font-bold text-sm sm:text-base text-navy">' + esc(ch.title) + '</h3>'
        + '<p class="text-xs sm:text-sm text-slate-600">' + esc(ch.description) + '</p></div>';
    }).join('');

    /* FAQs */
    document.getElementById('faqList').innerHTML = (cms.faqs || []).map(function (fq) {
      return '<div class="bg-white rounded-2xl border border-slate-200/80 overflow-hidden">'
        + '<button type="button" class="faq-btn w-full px-5 py-4 text-left flex items-center justify-between gap-4 font-heading font-bold text-sm sm:text-base text-navy">'
        + '<span>' + esc(fq.q) + '</span>'
        + '<span class="faq-icon text-tealbrand text-xl font-bold leading-none transition-transform">+</span></button>'
        + '<div class="faq-answer hidden px-5 pb-4 text-sm text-slate-600 leading-relaxed">' + esc(fq.a) + '</div></div>';
    }).join('');

    /* Contact & Footer */
    document.getElementById('contactWaCard').href = waBase;
    document.getElementById('contactPhoneText').textContent = c.phoneDisplay || '+91 78048 72610';
    var hNote = c.hoursNote || '24×7 Online • Visits & Calls: 10:00 AM – 6:00 PM (Mon–Sat, Sunday Off)';
    if (/Mon\s*[–-]\s*Sun/i.test(hNote)) hNote = '24×7 Online • Visits & Calls: 10:00 AM – 6:00 PM (Mon–Sat, Sunday Off)';
    document.getElementById('contactHoursNote').textContent = hNote;
    document.getElementById('contactLocText').textContent = c.location || 'Govindgarh & Rewa, Madhya Pradesh';
    document.getElementById('contactUnitSub').textContent = (b.parentUnit || 'AKS HOME CONNECT') + ' | ' + (b.parentVenture || 'An AKS EMPIRE Venture');
    var cEmail = document.getElementById('contactEmailLink');
    if (cEmail) { cEmail.href = 'mailto:' + email; cEmail.textContent = email; }
    document.getElementById('contactMapCard').href = hubUrl;
    document.getElementById('contactMapCard').textContent = domTxt;

    document.getElementById('footerBrandName').textContent = b.name || 'ROOMZY';
    document.getElementById('footerBrandSub').textContent = b.subtitle || 'ROOM RENT • PG SERVICES';
    document.getElementById('footerParentLine').textContent = (b.parentUnit || 'AKS HOME CONNECT') + ' • ' + (b.parentVenture || 'An AKS EMPIRE Venture');
    document.getElementById('footerAbout').textContent = c.footerAbout || '';
    document.getElementById('footerLoc').textContent = c.location || 'Govindgarh & Rewa, Madhya Pradesh';
    document.getElementById('footerPhoneLink').href = waBase;
    document.getElementById('footerPhoneLabel').textContent = 'Enquiry & WhatsApp: ' + (c.phoneDisplay || '+91 78048 72610');
    var fEmail = document.getElementById('footerEmailLink');
    if (fEmail) { fEmail.href = 'mailto:' + email; fEmail.textContent = email; }
    document.getElementById('footerDomainLink').href = hubUrl;
    document.getElementById('footerDomainLink').textContent = domTxt;
    document.getElementById('footerCopyright').textContent = c.footerCopyright || ('© ' + new Date().getFullYear() + ' ROOMZY — AKS HOME CONNECT | An AKS EMPIRE Venture. All Rights Reserved.');
    document.getElementById('footerBottomLink').href = hubUrl;
    document.getElementById('footerBottomRight').textContent = 'Govindgarh & Rewa, Madhya Pradesh | ' + domTxt;

    /* Clean 2-Column Venture Portals Cards */
    var units = (cms.units && cms.units.length) ? cms.units : DEFAULT_CMS.units;
    var hasEmpireHub = units.some(function (u) { return /aks\s*empire/i.test(String(u.name || '')); });
    var displayUnits = hasEmpireHub ? units : [DEFAULT_CMS.units[0]].concat(units);

    document.getElementById('footerUnitsList').innerHTML = displayUnits.map(function (u) {
      var card = parseUnitCard(u);
      return '<a href="' + esc(card.link) + '" target="_blank" rel="noopener noreferrer" class="venture-portal-card">'
        + '<div class="venture-card-top">'
        + ventureIconSvg(card.icon)
        + '<span class="font-heading text-xs font-extrabold text-white tracking-wide truncate">' + esc(card.title) + '</span>'
        + '</div>'
        + '<div class="venture-card-bottom">'
        + '<span class="text-[11px] font-medium text-slate-300 truncate">' + esc(card.subtitle) + '</span>'
        + '<span class="venture-card-arrow" aria-hidden="true">→</span>'
        + '</div>'
        + '</a>';
    }).join('');

    renderEmpireSocialBar();
    applyLanguage();
    updateShortlistUI();
    renderListings();
  }

  /* =========================================================================
     DYNAMIC FILTER PILLS (CATEGORIES, AMENITIES, LANDMARKS)
     ========================================================================= */
  function renderFilterControls() {
    var r = cms.rates || {};
    var cats = ['All'].concat(Array.isArray(r.categories) ? r.categories : []);
    var catWrap = document.getElementById('categoryPillsWrap');
    catWrap.innerHTML = cats.map(function (ct) {
      var act = ct === selectedCategory;
      return '<button type="button" data-cat="' + esc(ct) + '" class="cat-pill px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold '
        + (act ? 'bg-navy text-white shadow-sm' : 'bg-white text-slate-600 border border-slate-200 hover:border-navy')
        + ' transition-all">' + esc(ct) + '</button>';
    }).join('') + '<button id="shortlistFilterBtn" type="button" class="ml-auto inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-white text-navy border border-slate-200 hover:border-goldbrand transition-all">'
      + '<svg class="w-4 h-4 text-goldbrand" fill="currentColor" viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>'
      + '<span id="shortlistFilterText">Saved Only</span></button>';

    var amList = Array.isArray(r.mustHaveAmenities) ? r.mustHaveAmenities : ['Wi-Fi', 'Meals', 'AC', 'Power Backup', 'CCTV'];
    document.getElementById('amenityChipsWrap').innerHTML = '<span class="text-xs font-bold uppercase tracking-wider text-slate-400 mr-1">Must-Have:</span>'
      + amList.map(function (am) {
        var act = selectedAmenities.has(am);
        return '<button type="button" data-amenity="' + esc(am) + '" class="amenity-chip px-3 py-1.5 rounded-full text-xs '
          + (act ? 'font-bold bg-tealbrand text-white border border-tealbrand shadow-sm' : 'font-semibold bg-white text-slate-600 border border-slate-200 hover:border-tealbrand')
          + ' transition-all">+ ' + esc(am) + '</button>';
      }).join('');

    var lmSet = {};
    (Array.isArray(r.landmarks) ? r.landmarks : []).forEach(function (l) { if (l) lmSet[l] = true; });
    (cms.properties || []).forEach(function (p) { if (p.landmark) lmSet[p.landmark] = true; });
    var lms = ['All'].concat(Object.keys(lmSet));
    document.getElementById('landmarkChipsWrap').innerHTML = '<span class="text-xs font-bold uppercase tracking-wider text-slate-400 mr-1">Near Area:</span>'
      + lms.map(function (lm) {
        var act = lm === selectedLandmark;
        return '<button type="button" data-landmark="' + esc(lm) + '" class="landmark-chip px-3 py-1.5 rounded-full text-xs '
          + (act ? 'font-bold bg-navy text-white border border-navy shadow-sm' : 'font-semibold bg-white text-slate-600 border border-slate-200 hover:border-navy')
          + ' transition-all">' + (lm === 'All' ? 'All Areas' : esc(lm)) + '</button>';
      }).join('');
  }

  function updateShortlistUI() {
    var count = shortlistedIds.size;
    var dc = document.getElementById('shortlistCount');
    var mc = document.getElementById('shortlistCountMobile');
    var bc = document.getElementById('shortlistBarCount');
    var bar = document.getElementById('shortlistActionBar');
    var fb = document.getElementById('shortlistFilterBtn');
    var ft = document.getElementById('shortlistFilterText');

    if (dc) dc.textContent = count;
    if (mc) mc.textContent = count;
    if (bc) bc.textContent = count;
    if (bar) bar.classList.toggle('hidden', count === 0);
    if (fb && ft) {
      if (showShortlistOnly) {
        fb.className = 'ml-auto inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-goldbrand text-white border border-goldbrand transition-all shadow-sm';
        ft.textContent = 'Saved Only (' + count + ')';
      } else {
        fb.className = 'ml-auto inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-white text-navy border border-slate-200 hover:border-goldbrand transition-all';
        ft.textContent = 'Saved Only';
      }
    }
  }

  /* =========================================================================
     RENDER PROPERTY CARDS (WITH AUTO-SLIDING MULTI-PHOTO PREVIEWS)
     ========================================================================= */
  function renderListings() {
    var grid = document.getElementById('listingsGrid');
    var emptyState = document.getElementById('emptyState');
    var summary = document.getElementById('resultsSummary');
    if (!grid) return;

    var props = cms.properties || [];
    var query = (document.getElementById('searchInput').value || '').trim().toLowerCase();
    var maxBudget = parseInt(document.getElementById('budgetSelect').value || '99999', 10);
    var sortBy = document.getElementById('sortSelect').value || 'default';

    var filtered = props.filter(function (item) {
      var ams = Array.isArray(item.amenities) ? item.amenities : [];
      var mCat = selectedCategory === 'All' || item.category === selectedCategory;
      var mLm = selectedLandmark === 'All' || item.landmark === selectedLandmark || (item.location || '').toLowerCase().indexOf(selectedLandmark.toLowerCase()) !== -1;
      var mBud = Number(item.price) <= maxBudget;
      var mSh = !showShortlistOnly || shortlistedIds.has(String(item.id));
      var mAm = Array.from(selectedAmenities).every(function (req) {
        return ams.some(function (a) { return a.toLowerCase().indexOf(req.toLowerCase()) !== -1; });
      });
      var mQ = !query || (item.title || '').toLowerCase().indexOf(query) !== -1
        || (item.location || '').toLowerCase().indexOf(query) !== -1
        || (item.category || '').toLowerCase().indexOf(query) !== -1
        || ams.some(function (a) { return a.toLowerCase().indexOf(query) !== -1; });
      return mCat && mLm && mBud && mSh && mAm && mQ;
    });

    if (sortBy === 'price-asc') filtered = filtered.slice().sort(function (a, b) { return Number(a.price) - Number(b.price); });
    else if (sortBy === 'price-desc') filtered = filtered.slice().sort(function (a, b) { return Number(b.price) - Number(a.price); });

    if (summary) summary.textContent = 'Showing ' + filtered.length + ' of ' + props.length + ' verified stays';

    if (!filtered.length) {
      grid.innerHTML = '';
      if (emptyState) emptyState.classList.remove('hidden');
      stopCardIntervals();
      return;
    }
    if (emptyState) emptyState.classList.add('hidden');

    var waNum = getWaNum();
    grid.innerHTML = filtered.map(function (item) {
      var isSaved = shortlistedIds.has(String(item.id));
      var photos = getValidPhotos(item);
      var fallbackImg = 'https://placehold.co/800x500/0F294A/FFFFFF?text=' + encodeURIComponent(item.category || 'ROOMZY');
      var waMsg = encodeURIComponent('Hello Roomzy Team, I want to book a visit for "' + item.title + '" (' + item.category + ', ₹' + item.price + '/month) in ' + item.location + '.');
      var isUrgent = item.availability !== 'Available Now';
      var ams = Array.isArray(item.amenities) ? item.amenities : [];

      var slidesHtml = photos.map(function (ph, idx) {
        return '<img src="' + esc(safeUrl(ph.url)) + '" alt="' + esc(item.title) + '" class="card-photo-slide' + (idx === 0 ? ' is-active' : '') + '" onerror="this.onerror=null;this.src=\'' + fallbackImg + '\';" loading="lazy" />';
      }).join('');
      var dotsHtml = photos.length > 1
        ? '<div class="card-photo-dots">' + photos.map(function (_, idx) { return '<span class="card-photo-dot' + (idx === 0 ? ' is-active' : '') + '"></span>'; }).join('') + '</div>'
        : '';

      return '<article class="bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-sm hover:shadow-md hover:border-tealbrand/60 transition-all flex flex-col">'
        + '<div class="card-photo-wrap h-48 bg-slate-200 cursor-pointer" data-open-prop="' + esc(item.id) + '" data-card-gallery="1">'
        + slidesHtml + dotsHtml
        + '<div class="absolute top-3 left-3 z-10 flex flex-wrap gap-1.5 pr-12">'
        + '<span class="px-2.5 py-1 rounded-full bg-navy/90 text-white text-[11px] font-bold tracking-wide">' + esc(item.category) + '</span>'
        + '<span class="px-2.5 py-1 rounded-full ' + (isUrgent ? 'bg-goldbrand text-white' : 'bg-emerald-600/95 text-white') + ' text-[10px] font-bold">' + esc(item.availability || 'Available Now') + '</span>'
        + (item.genderTag ? '<span class="px-2.5 py-1 rounded-full bg-white/95 text-navy text-[10px] font-bold shadow-sm">' + esc(item.genderTag) + '</span>' : '')
        + '</div>'
        + '<span class="absolute bottom-2.5 right-2.5 z-10 px-2 py-0.5 rounded-md bg-black/60 text-white text-[10px] font-semibold backdrop-blur-sm">' + photos.length + ' Photos</span>'
        + '<button type="button" data-save-prop="' + esc(item.id) + '" aria-label="Save property" class="absolute top-3 right-3 z-10 w-9 h-9 rounded-full ' + (isSaved ? 'bg-goldbrand text-white' : 'bg-white/95 text-slate-500 hover:text-goldbrand') + ' shadow flex items-center justify-center transition-colors">'
        + '<svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg></button>'
        + '</div>'

        + '<div class="p-5 flex-1 flex flex-col justify-between gap-4">'
        + '<div><div class="flex items-start justify-between gap-2">'
        + '<h3 data-open-prop="' + esc(item.id) + '" class="font-heading font-bold text-base text-navy hover:text-tealbrand cursor-pointer leading-snug">' + esc(item.title) + '</h3>'
        + '<div class="text-right flex-shrink-0"><p class="font-heading font-extrabold text-lg text-tealbrand">₹' + Number(item.price).toLocaleString('en-IN') + '</p><p class="text-[10px] text-slate-400 font-medium">/month</p></div>'
        + '</div>'
        + '<p class="mt-1.5 text-xs text-slate-500 flex items-center gap-1.5">'
        + '<svg class="w-3.5 h-3.5 text-goldbrand flex-shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path stroke-linecap="round" stroke-linejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>'
        + '<span>' + esc(item.location) + '</span></p>'
        + '<div class="mt-3 flex flex-wrap gap-1.5">'
        + ams.slice(0, 3).map(function (a) { return '<span class="px-2.5 py-1 rounded-lg bg-ice border border-slate-200/80 text-[11px] font-semibold text-slate-600">' + esc(a) + '</span>'; }).join('')
        + (ams.length > 3 ? '<span class="px-2 py-1 rounded-lg bg-slate-100 text-[11px] font-semibold text-slate-500">+' + (ams.length - 3) + ' more</span>' : '')
        + '</div></div>'

        + '<div class="pt-3 border-t border-slate-100 flex items-center gap-2">'
        + '<button type="button" data-open-prop="' + esc(item.id) + '" class="flex-1 py-2.5 px-3 rounded-xl bg-ice hover:bg-slate-100 border border-slate-200 text-navy font-bold text-xs transition-colors">View Details &amp; Cost</button>'
        + '<a href="https://wa.me/' + waNum + '?text=' + waMsg + '" target="_blank" rel="noopener noreferrer" class="flex-1 text-center py-2.5 px-3 rounded-xl bg-tealbrand hover:bg-tealbrand-dark text-white font-bold text-xs shadow-sm transition-colors">WhatsApp Visit</a>'
        + '</div></div></article>';
    }).join('');

    startCardPhotoSliders();
  }

  /* =========================================================================
     CALCULATOR & MODALS
     ========================================================================= */
  function updateBudgetCalculator() {
    var r = cms.rates || {};
    var tiffinRate = Number(r.tiffinMonthly) || 2200;
    var utilRate = Number(r.utilityMonthly) || 400;
    var rent = parseInt(document.getElementById('calcRentSlider').value || '4500', 10);
    var incMeals = document.getElementById('calcMealsCheck').checked;
    var incUtil = document.getElementById('calcUtilityCheck').checked;

    var rentShare = Math.round(rent / roommateSplit);
    var addons = (incMeals ? tiffinRate : 0) + (incUtil ? utilRate : 0);
    var perPerson = rentShare + addons;
    var moveIn = perPerson + rentShare;

    document.getElementById('calcRentLabel').textContent = '₹' + rent.toLocaleString('en-IN') + ' / month';
    document.getElementById('calcPerPersonTotal').textContent = '₹' + perPerson.toLocaleString('en-IN');
    document.getElementById('calcRentShare').textContent = '₹' + rentShare.toLocaleString('en-IN');
    document.getElementById('calcAddonsCost').textContent = '₹' + addons.toLocaleString('en-IN');
    document.getElementById('calcMoveInCost').textContent = '₹' + moveIn.toLocaleString('en-IN');
  }

  function renderModalPhoto() {
    if (!activeModalProperty) return;
    var gallery = getValidPhotos(activeModalProperty);
    var cur = gallery[modalPhotoIndex % gallery.length];
    var fb = 'https://placehold.co/800x500/0F294A/FFFFFF?text=' + encodeURIComponent(activeModalProperty.category || 'ROOMZY');
    var imgEl = document.getElementById('modalImg');
    imgEl.src = safeUrl(cur.url);
    imgEl.onerror = function () { this.onerror = null; this.src = fb; };
    document.getElementById('modalPhotoLabel').textContent = (cur.label || 'Room View') + ' (' + (modalPhotoIndex + 1) + '/' + gallery.length + ')';
    document.getElementById('modalPhotoDots').innerHTML = gallery.map(function (_, idx) {
      return '<button type="button" data-dot-idx="' + idx + '" aria-label="Photo ' + (idx + 1) + '" class="h-2 rounded-full transition-all ' + (idx === modalPhotoIndex ? 'w-5 bg-white' : 'w-2 bg-white/50 hover:bg-white/80') + '"></button>';
    }).join('');
  }

  function changeModalPhoto(delta) {
    if (!activeModalProperty) return;
    var len = getValidPhotos(activeModalProperty).length;
    modalPhotoIndex = (modalPhotoIndex + delta + len) % len;
    renderModalPhoto();
  }

  function updateModalMoveInCost() {
    if (!activeModalProperty) return;
    var r = cms.rates || {};
    var rent = Number(activeModalProperty.price) || 0;
    var dep = activeModalProperty.depositAmount != null ? Number(activeModalProperty.depositAmount) : rent;
    var wifi = document.getElementById('modalWifiOpt').checked ? (Number(r.wifiMonthly) || 300) : 0;
    var tiffin = document.getElementById('modalTiffinOpt').checked ? (Number(r.tiffinMonthly) || 2200) : 0;
    var addons = wifi + tiffin;
    var total = rent + dep + addons;

    document.getElementById('calcModalRent').textContent = '₹' + rent.toLocaleString('en-IN');
    document.getElementById('calcModalDeposit').textContent = '₹' + dep.toLocaleString('en-IN');
    document.getElementById('calcModalAddons').textContent = '₹' + addons.toLocaleString('en-IN');
    document.getElementById('calcModalTotal').textContent = '₹' + total.toLocaleString('en-IN');
    document.getElementById('calcModalAddonsRow').classList.toggle('hidden', addons === 0);
    updateModalWhatsAppLink();
  }

  function updateModalWhatsAppLink() {
    if (!activeModalProperty) return;
    var dVal = document.getElementById('modalVisitDate').value || 'Today';
    var sVal = document.getElementById('modalVisitSlot').value || 'Morning (10:00 AM - 1:00 PM)';
    var addons = [];
    if (document.getElementById('modalWifiOpt').checked) addons.push('Wi-Fi');
    if (document.getElementById('modalTiffinOpt').checked) addons.push('Tiffin/Mess');
    var waMsg = encodeURIComponent(
      'Hello Roomzy Team, I want to book a free visit for "' + activeModalProperty.title + '" (' + activeModalProperty.category + ', ₹' + activeModalProperty.price + '/month) in ' + activeModalProperty.location + '.\nPreferred Visit: ' + dVal + ' | ' + sVal + (addons.length ? ('\nOptional Add-ons: ' + addons.join(', ')) : '')
    );
    document.getElementById('modalWhatsappBtn').href = 'https://wa.me/' + getWaNum() + '?text=' + waMsg;
  }

  function openPropertyModal(id) {
    var item = (cms.properties || []).find(function (p) { return String(p.id) === String(id); });
    if (!item) return;
    activeModalProperty = item;
    modalPhotoIndex = 0;
    renderModalPhoto();

    document.getElementById('modalBadge').textContent = item.category + ' • ' + (item.availability || 'Available Now');
    document.getElementById('modalTitle').textContent = item.title;
    document.getElementById('modalLocation').textContent = item.location;
    document.getElementById('modalPrice').textContent = '₹' + Number(item.price).toLocaleString('en-IN');
    document.getElementById('modalDesc').textContent = item.description || '';
    document.getElementById('modalDeposit').textContent = item.deposit || ('₹' + Number(item.depositAmount || item.price).toLocaleString('en-IN'));
    document.getElementById('modalIdeal').textContent = item.idealFor || 'Students & Working Pros';
    document.getElementById('modalAmenities').innerHTML = (item.amenities || []).map(function (a) {
      return '<span class="px-3 py-1 rounded-lg bg-ice border border-slate-200 text-xs font-semibold text-navy">' + esc(a) + '</span>';
    }).join('');

    document.getElementById('modalWifiOpt').checked = false;
    document.getElementById('modalTiffinOpt').checked = false;
    var dateInp = document.getElementById('modalVisitDate');
    if (!dateInp.value) {
      var today = new Date().toISOString().split('T')[0];
      dateInp.min = today; dateInp.value = today;
    }
    updateModalMoveInCost();
    document.getElementById('propertyModal').classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  function closePropertyModal() {
    document.getElementById('propertyModal').classList.add('hidden');
    document.body.style.overflow = '';
  }

  function openOwnerModal() {
    document.getElementById('ownerModal').classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  function closeOwnerModal() {
    document.getElementById('ownerModal').classList.add('hidden');
    document.body.style.overflow = '';
  }

  function shareText(title, text) {
    if (navigator.share) { navigator.share({ title: title, text: text, url: window.location.href }).catch(function () {}); return; }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { showToast('Copied to clipboard!'); }).catch(function () {});
      return;
    }
    var ta = document.createElement('textarea');
    ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); showToast('Copied to clipboard!'); } catch (e) {}
    document.body.removeChild(ta);
  }

  /* =========================================================================
     DRAGGABLE "ASK AKSA" AI ASSISTANT (Roomzy Stay Assistant — Govindgarh & Rewa)
     ========================================================================= */
  function appendAiMsg(htmlText, isUser) {
    var box = document.getElementById('askAksaMessages');
    if (!box) return;
    var div = document.createElement('div');
    div.className = isUser ? 'ai-msg-user' : 'ai-msg-bot';
    if (isUser) div.textContent = htmlText;
    else div.innerHTML = htmlText;
    box.appendChild(div);
    box.scrollTop = box.scrollHeight;
  }

  function buildAiReply(query) {
    var q = String(query || '').toLowerCase();
    var hi = currentLang === 'hi';
    var waUrl = 'https://wa.me/' + getWaNum() + '?text=' + encodeURIComponent('Hello ROOMZY (AKS Home Connect)! I asked Aksa and need help with: ' + query);

    if (q.indexOf('girl') !== -1 || q.indexOf('female') !== -1 || q.indexOf('गर्ल्स') !== -1) {
      return (hi
        ? 'गोविंदगढ़ और रीवा में हमारे पास परिवार-प्रबंधित <strong>Safe Girls PGs</strong> (CCTV, फीमेल वार्डन, भोजन व RO पानी सहित) उपलब्ध हैं।'
        : 'We offer verified, family-managed <strong>Safe Girls PGs</strong> in Govindgarh &amp; Rewa with female warden, CCTV, meals &amp; RO water.')
        + '<div class="mt-2 flex flex-wrap gap-1.5">'
        + '<button type="button" data-ai-cat="Girls PG" class="ai-chip-btn">' + (hi ? 'Girls PG देखें' : 'Show Girls PGs') + '</button>'
        + '<a href="' + esc(waUrl) + '" target="_blank" rel="noopener noreferrer" class="ai-chip-btn">Book Free Visit →</a></div>';
    }
    if (q.indexOf('boy') !== -1 || q.indexOf('pg') !== -1 || q.indexOf('hostel') !== -1 || q.indexOf('room') !== -1 || q.indexOf('flat') !== -1 || q.indexOf('रूम') !== -1 || q.indexOf('पीजी') !== -1) {
      return (hi
        ? 'गोविंदगढ़ और रीवा में ₹2,400/माह से <strong>Shared Rooms, Single Rooms, Boys/Girls PG और 1 BHK Flats</strong> उपलब्ध हैं — फ्री गाइडेड विज़िट के साथ।'
        : 'Verified <strong>Shared Rooms, Single Rooms, Boys/Girls PGs &amp; 1 BHK Flats</strong> in Govindgarh &amp; Rewa starting ₹2,400/month with free visits!')
        + '<div class="mt-2 flex flex-wrap gap-1.5">'
        + '<button type="button" data-ai-jump="#listings" class="ai-chip-btn">' + (hi ? 'उपलब्ध रूम देखें' : 'Browse Rooms & PGs') + '</button>'
        + '<a href="' + esc(waUrl) + '" target="_blank" rel="noopener noreferrer" class="ai-chip-btn">WhatsApp Visit →</a></div>';
    }
    if (q.indexOf('list') !== -1 || q.indexOf('owner') !== -1 || q.indexOf('landlord') !== -1 || q.indexOf('rent out') !== -1 || q.indexOf('मकान') !== -1 || q.indexOf('किराए') !== -1) {
      return (hi
        ? 'अगर आपका गोविंदगढ़ या रीवा में खाली रूम, PG या फ्लैट है तो आप <strong>बिल्कुल फ्री</strong> में ROOMZY पर लिस्ट कर सकते हैं!'
        : 'Have a vacant Room, PG, or Flat in Govindgarh or Rewa? List it on ROOMZY <strong>100% Free</strong> and get verified tenants!')
        + '<div class="mt-2"><button type="button" data-ai-owner="1" class="ai-chip-btn">' + (hi ? 'प्रॉपर्टी फ्री लिस्ट करें →' : 'List Property Free →') + '</button></div>';
    }
    if (q.indexOf('calc') !== -1 || q.indexOf('split') !== -1 || q.indexOf('budget') !== -1 || q.indexOf('rent') !== -1 || q.indexOf('deposit') !== -1 || q.indexOf('किराया') !== -1) {
      return (hi
        ? 'हमारा <strong>Rent &amp; Roommate Split Calculator</strong> इस्तेमाल करके प्रति व्यक्ति मासिक खर्च और 1st Month Move-In लागत तुरंत जानें।'
        : 'Use our <strong>Rent &amp; Roommate Split Calculator</strong> to estimate your per-person rent, meals/Wi-Fi add-ons &amp; move-in cost.')
        + '<div class="mt-2"><button type="button" data-ai-jump="#calculator" class="ai-chip-btn">' + (hi ? 'रेंट कैलकुलेटर खोलें →' : 'Open Rent Calculator →') + '</button></div>';
    }
    if (q.indexOf('area') !== -1 || q.indexOf('where') !== -1 || q.indexOf('location') !== -1 || q.indexOf('contact') !== -1 || q.indexOf('whatsapp') !== -1 || q.indexOf('call') !== -1 || q.indexOf('कहाँ') !== -1) {
      return (hi
        ? 'ROOMZY की सेवाएं अभी <strong>गोविंदगढ़ और रीवा (मध्य प्रदेश)</strong> में उपलब्ध हैं।<br>'
        : 'ROOMZY currently serves <strong>Govindgarh &amp; Rewa (Madhya Pradesh)</strong> exclusively.<br>')
        + '📞 WhatsApp/Call: <strong>' + esc((cms.contact && cms.contact.phoneDisplay) || '+91 78048 72610') + '</strong> (Visits: 10 AM – 6 PM Mon–Sat)<br>'
        + '✉️ Email: <strong>' + esc(getEmail()) + '</strong>'
        + '<div class="mt-2"><a href="' + esc(waUrl) + '" target="_blank" rel="noopener noreferrer" class="ai-chip-btn">1-Tap WhatsApp →</a></div>';
    }
    return (hi
      ? 'मैं गोविंदगढ़ और रीवा में <strong>सिंगल रूम, Boys/Girls PG, रेंट कैलकुलेटर</strong> या <strong>प्रॉपर्टी लिस्टिंग</strong> में मदद कर सकती हूँ:'
      : 'I can help you find <strong>Verified Rooms &amp; PGs in Govindgarh &amp; Rewa</strong>, calculate rent splits, or list your property:')
      + '<div class="mt-2 flex flex-wrap gap-1.5">'
      + '<button type="button" data-ai-jump="#listings" class="ai-chip-btn">' + (hi ? 'रूम देखें' : 'Browse Rooms') + '</button>'
      + '<a href="' + esc(waUrl) + '" target="_blank" rel="noopener noreferrer" class="ai-chip-btn">1-Tap WhatsApp →</a></div>';
  }

  function renderAssistant() {
    var a = cms.assistant || {};
    var fab = document.getElementById('askAksaFab');
    var panel = document.getElementById('askAksaPanel');
    if (!fab || !panel) return;

    if (a.enabled === false) {
      fab.style.display = 'none';
      panel.classList.remove('open');
      return;
    }
    fab.style.display = 'inline-flex';

    var name = a.name || 'Ask Aksa';
    document.getElementById('askAksaFabName').textContent = name;
    document.getElementById('askAksaTitle').textContent = name;
    document.getElementById('askAksaSub').textContent = a.subtitle || 'AKS EMPIRE • Roomzy Stay Assistant';

    var box = document.getElementById('askAksaMessages');
    var greet = currentLang === 'hi'
      ? (a.greetingHi || DEFAULT_CMS.assistant.greetingHi)
      : (a.greetingEn || DEFAULT_CMS.assistant.greetingEn);
    box.innerHTML = '<div class="ai-msg-bot">' + esc(greet) + '</div>';

    var inpEl = document.getElementById('askAksaInput');
    if (inpEl) {
      inpEl.placeholder = currentLang === 'hi'
        ? 'गोविंदगढ़/रीवा में रूम, PG या किराए के बारे में पूछें...'
        : 'Ask about rooms, Boys/Girls PG, rent...';
    }

    var chips = currentLang === 'hi'
      ? [
          { label: 'रूम और PG खोजें', q: 'Rooms & PG' },
          { label: 'रेंट कैलकुलेटर', q: 'Rent Calculator' },
          { label: 'रूम लिस्ट करें (फ्री)', q: 'List Property' },
          { label: '1-टैप WhatsApp', wa: true }
        ]
      : [
          { label: 'Find Rooms & PGs', q: 'Rooms & PG' },
          { label: 'Rent Calculator', q: 'Rent Calculator' },
          { label: 'List Property Free', q: 'List Property' },
          { label: '1-Tap WhatsApp', wa: true }
        ];

    var waDirect = 'https://wa.me/' + getWaNum() + '?text=' + encodeURIComponent('Hello ROOMZY (AKS Home Connect)! I am looking for a Room / PG in Govindgarh or Rewa.');
    document.getElementById('askAksaChips').innerHTML = chips.map(function (ch) {
      if (ch.wa) {
        return '<a href="' + esc(waDirect) + '" target="_blank" rel="noopener noreferrer" class="ai-chip-btn" style="border-color:rgba(34,197,94,0.5);background:rgba(34,197,94,0.16);color:#86efac;">' + esc(ch.label) + '</a>';
      }
      return '<button type="button" class="ai-chip-btn" data-ai-prompt="' + esc(ch.q) + '">' + esc(ch.label) + '</button>';
    }).join('');
  }

  function initDraggableAssistant() {
    var fab = document.getElementById('askAksaFab');
    var panel = document.getElementById('askAksaPanel');
    var closeBtn = document.getElementById('askAksaClose');
    var input = document.getElementById('askAksaInput');
    var sendBtn = document.getElementById('askAksaSend');
    if (!fab || !panel) return;

    var dragging = false, moved = false, activePointerId = null;
    var startX = 0, startY = 0, origLeft = 0, origTop = 0;

    function clampFabToViewport() {
      if (fab.style.left === '' || fab.style.top === '') return;
      var maxX = Math.max(8, window.innerWidth - fab.offsetWidth - 8);
      var maxY = Math.max(8, window.innerHeight - fab.offsetHeight - 8);
      var curX = parseFloat(fab.style.left) || 8;
      var curY = parseFloat(fab.style.top) || 8;
      fab.style.left = Math.max(8, Math.min(maxX, curX)) + 'px';
      fab.style.top = Math.max(8, Math.min(maxY, curY)) + 'px';
    }

    function beginDrag(cx, cy) {
      var rect = fab.getBoundingClientRect();
      dragging = true;
      moved = false;
      startX = cx;
      startY = cy;
      origLeft = rect.left;
      origTop = rect.top;
    }

    function moveDrag(cx, cy) {
      if (!dragging) return;
      var dx = cx - startX;
      var dy = cy - startY;
      if (!moved && Math.sqrt(dx * dx + dy * dy) > 6) {
        moved = true;
        fab.classList.add('is-dragging');
        fab.style.right = 'auto';
        fab.style.bottom = 'auto';
      }
      if (!moved) return;
      var maxX = Math.max(8, window.innerWidth - fab.offsetWidth - 8);
      var maxY = Math.max(8, window.innerHeight - fab.offsetHeight - 8);
      fab.style.left = Math.max(8, Math.min(maxX, origLeft + dx)) + 'px';
      fab.style.top = Math.max(8, Math.min(maxY, origTop + dy)) + 'px';
    }

    function endDrag() {
      if (!dragging) return;
      dragging = false;
      activePointerId = null;
      fab.classList.remove('is-dragging');
      if (!moved) panel.classList.toggle('open');
    }

    if (window.PointerEvent) {
      fab.addEventListener('pointerdown', function (e) {
        if (e.button !== undefined && e.button !== 0) return;
        activePointerId = e.pointerId;
        try { fab.setPointerCapture(e.pointerId); } catch (err) {}
        beginDrag(e.clientX, e.clientY);
      });
      fab.addEventListener('pointermove', function (e) {
        if (!dragging || (activePointerId !== null && e.pointerId !== activePointerId)) return;
        moveDrag(e.clientX, e.clientY);
      });
      fab.addEventListener('pointerup', function (e) {
        if (!dragging || (activePointerId !== null && e.pointerId !== activePointerId)) return;
        try { fab.releasePointerCapture(e.pointerId); } catch (err) {}
        endDrag();
      });
      fab.addEventListener('pointercancel', function () {
        dragging = false;
        activePointerId = null;
        fab.classList.remove('is-dragging');
      });
    } else {
      var lastTouchTs = 0;
      fab.addEventListener('touchstart', function (e) {
        lastTouchTs = Date.now();
        if (e.touches && e.touches[0]) beginDrag(e.touches[0].clientX, e.touches[0].clientY);
      }, { passive: true });
      window.addEventListener('touchmove', function (e) {
        if (dragging && e.touches && e.touches[0]) moveDrag(e.touches[0].clientX, e.touches[0].clientY);
      }, { passive: true });
      window.addEventListener('touchend', function () {
        lastTouchTs = Date.now();
        endDrag();
      });
      fab.addEventListener('mousedown', function (e) {
        if (Date.now() - lastTouchTs < 600) return;
        beginDrag(e.clientX, e.clientY);
      });
      window.addEventListener('mousemove', function (e) { moveDrag(e.clientX, e.clientY); });
      window.addEventListener('mouseup', function () {
        if (Date.now() - lastTouchTs < 600) return;
        endDrag();
      });
    }

    window.addEventListener('resize', clampFabToViewport);

    fab.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        panel.classList.toggle('open');
      }
    });

    if (closeBtn) closeBtn.addEventListener('click', function () { panel.classList.remove('open'); });

    function submitAiText(text) {
      var clean = String(text || '').trim();
      if (!clean) return;
      appendAiMsg(clean, true);
      setTimeout(function () { appendAiMsg(buildAiReply(clean), false); }, 180);
    }

    if (sendBtn && input) {
      sendBtn.addEventListener('click', function () {
        var v = input.value;
        input.value = '';
        submitAiText(v);
      });
      input.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') {
          var v = input.value;
          input.value = '';
          submitAiText(v);
        }
      });
    }

    document.getElementById('askAksaChips').addEventListener('click', function (e) {
      var btn = e.target.closest('[data-ai-prompt]');
      if (!btn) return;
      submitAiText(btn.dataset.aiPrompt);
    });

    document.getElementById('askAksaMessages').addEventListener('click', function (e) {
      var ownerBtn = e.target.closest('[data-ai-owner]');
      if (ownerBtn) {
        panel.classList.remove('open');
        openOwnerModal();
        return;
      }
      var catBtn = e.target.closest('[data-ai-cat]');
      if (catBtn) {
        panel.classList.remove('open');
        selectedCategory = catBtn.dataset.aiCat;
        var selEl = document.getElementById('categorySelect');
        if (selEl) selEl.value = selectedCategory;
        renderFilterControls();
        updateShortlistUI();
        renderListings();
        document.getElementById('listings').scrollIntoView({ behavior: 'smooth' });
        return;
      }
      var jmp = e.target.closest('[data-ai-jump]');
      if (jmp) {
        panel.classList.remove('open');
        var target = document.querySelector(jmp.dataset.aiJump);
        if (target) target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }

  /* =========================================================================
     CMS LOADER — JSON Fallback + Firestore Priority Lock
     ========================================================================= */
  function loadCmsData() {
    var localObj = null;
    try {
      var raw = localStorage.getItem(CMS_STORAGE_KEY);
      if (raw) { localObj = mergeCms(JSON.parse(raw)); cms = localObj; }
    } catch (e) {}

    renderAllStaticSections();

    if (typeof fetch === 'function') {
      fetch('roomzy-data.json?t=' + Date.now(), { cache: 'no-store' })
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (j) {
          if (!j || firestoreLocked) return;
          var lts = localObj && localObj.updatedAt ? Number(localObj.updatedAt) : 0;
          var fts = j.updatedAt ? Number(j.updatedAt) : 0;
          if (!localObj || fts >= lts) {
            cms = mergeCms(j);
            renderAllStaticSections();
          }
        }).catch(function () {});
    }

    if (hasFirebase()) {
      try {
        if (!firebase.apps.length) firebase.initializeApp(window.ROOMZY_FIREBASE_CONFIG);
        firebase.firestore().collection('siteContent').doc('roomzy').get().then(function (doc) {
          if (doc.exists && doc.data()) {
            firestoreLocked = true;
            cms = mergeCms(doc.data());
            try { localStorage.setItem(CMS_STORAGE_KEY, JSON.stringify(cms)); } catch (e) {}
            renderAllStaticSections();
          }
        }).catch(function () {});
      } catch (e) {}
    }
  }

  /* =========================================================================
     EVENT LISTENERS
     ========================================================================= */
  function bindEvents() {
    var mobMenu = document.getElementById('mobileMenu');
    var icoO = document.getElementById('menuIconOpen');
    var icoC = document.getElementById('menuIconClose');
    function closeMob() { mobMenu.classList.add('hidden'); icoO.classList.remove('hidden'); icoC.classList.add('hidden'); }
    document.getElementById('mobileMenuBtn').addEventListener('click', function () {
      var hid = mobMenu.classList.toggle('hidden');
      icoO.classList.toggle('hidden', !hid);
      icoC.classList.toggle('hidden', hid);
    });
    mobMenu.addEventListener('click', function (e) { if (e.target.closest('.mob-nav-item')) closeMob(); });

    document.getElementById('headerShortlistBtn').addEventListener('click', function () {
      showShortlistOnly = true; updateShortlistUI(); renderListings();
      document.getElementById('listings').scrollIntoView({ behavior: 'smooth' });
    });
    document.getElementById('mobileShortlistBtn').addEventListener('click', function () {
      showShortlistOnly = true; updateShortlistUI(); renderListings(); closeMob();
      document.getElementById('listings').scrollIntoView({ behavior: 'smooth' });
    });
    document.getElementById('mobileListPropBtn').addEventListener('click', function () { closeMob(); openOwnerModal(); });
    document.getElementById('openOwnerBannerBtn').addEventListener('click', openOwnerModal);

    document.getElementById('shareBtn').addEventListener('click', function () {
      shareText('ROOMZY — Room Rent & PG Services', 'Find verified Rooms & PGs in Govindgarh & Rewa on ROOMZY: ' + window.location.href);
    });
    document.getElementById('langToggleBtn').addEventListener('click', function () {
      currentLang = currentLang === 'en' ? 'hi' : 'en';
      applyLanguage();
      showToast(currentLang === 'hi' ? 'भाषा हिन्दी में बदली गई' : 'Language switched to English');
    });

    document.getElementById('searchInput').addEventListener('input', renderListings);
    document.getElementById('budgetSelect').addEventListener('change', renderListings);
    document.getElementById('sortSelect').addEventListener('change', renderListings);
    document.getElementById('categorySelect').addEventListener('change', function () {
      selectedCategory = this.value; renderFilterControls(); updateShortlistUI(); renderListings();
    });
    document.getElementById('heroSearchBtn').addEventListener('click', function () {
      document.getElementById('listings').scrollIntoView({ behavior: 'smooth' });
    });

    document.getElementById('categoryPillsWrap').addEventListener('click', function (e) {
      if (e.target.closest('#shortlistFilterBtn')) {
        showShortlistOnly = !showShortlistOnly; updateShortlistUI(); renderListings(); return;
      }
      var cBtn = e.target.closest('[data-cat]');
      if (cBtn) {
        selectedCategory = cBtn.dataset.cat;
        document.getElementById('categorySelect').value = selectedCategory;
        renderFilterControls(); updateShortlistUI(); renderListings();
      }
    });
    document.getElementById('amenityChipsWrap').addEventListener('click', function (e) {
      var aBtn = e.target.closest('[data-amenity]');
      if (!aBtn) return;
      var am = aBtn.dataset.amenity;
      if (selectedAmenities.has(am)) selectedAmenities.delete(am); else selectedAmenities.add(am);
      renderFilterControls(); updateShortlistUI(); renderListings();
    });
    document.getElementById('landmarkChipsWrap').addEventListener('click', function (e) {
      var lBtn = e.target.closest('[data-landmark]');
      if (!lBtn) return;
      selectedLandmark = lBtn.dataset.landmark;
      renderFilterControls(); updateShortlistUI(); renderListings();
    });

    document.getElementById('sendShortlistWaBtn').addEventListener('click', function () {
      if (!shortlistedIds.size) return;
      var lines = (cms.properties || []).filter(function (p) { return shortlistedIds.has(String(p.id)); })
        .map(function (p, idx) { return (idx + 1) + '. ' + p.title + ' (' + p.category + ', ₹' + p.price + '/month)'; }).join('\n');
      window.open('https://wa.me/' + getWaNum() + '?text=' + encodeURIComponent('Hello Roomzy Team, I have shortlisted these properties in Govindgarh/Rewa and want to book a combined visit:\n' + lines), '_blank', 'noopener,noreferrer');
    });
    document.getElementById('clearShortlistBtn').addEventListener('click', function () {
      shortlistedIds.clear(); showShortlistOnly = false; persistShortlist(); updateShortlistUI(); renderListings(); showToast('Shortlist cleared');
    });
    document.getElementById('resetFiltersBtn').addEventListener('click', function () {
      selectedCategory = 'All'; selectedLandmark = 'All'; showShortlistOnly = false; selectedAmenities.clear();
      document.getElementById('searchInput').value = '';
      document.getElementById('categorySelect').value = 'All';
      document.getElementById('budgetSelect').value = '99999';
      document.getElementById('sortSelect').value = 'default';
      renderFilterControls(); updateShortlistUI(); renderListings();
    });

    document.getElementById('listingsGrid').addEventListener('click', function (e) {
      var saveBtn = e.target.closest('[data-save-prop]');
      if (saveBtn) {
        e.stopPropagation();
        var pid = String(saveBtn.dataset.saveProp);
        if (shortlistedIds.has(pid)) { shortlistedIds.delete(pid); showToast('Removed from Saved Shortlist'); }
        else { shortlistedIds.add(pid); showToast('Added to Saved Shortlist'); }
        persistShortlist(); updateShortlistUI(); renderListings();
        return;
      }
      var openEl = e.target.closest('[data-open-prop]');
      if (openEl) openPropertyModal(openEl.dataset.openProp);
    });

    document.getElementById('calcRentSlider').addEventListener('input', updateBudgetCalculator);
    document.getElementById('calcMealsCheck').addEventListener('change', updateBudgetCalculator);
    document.getElementById('calcUtilityCheck').addEventListener('change', updateBudgetCalculator);
    document.querySelectorAll('.split-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        roommateSplit = parseInt(btn.dataset.split, 10);
        document.querySelectorAll('.split-btn').forEach(function (b) {
          var act = parseInt(b.dataset.split, 10) === roommateSplit;
          b.className = act
            ? 'split-btn py-2.5 rounded-xl text-xs font-bold bg-navy text-white transition-all shadow-sm'
            : 'split-btn py-2.5 rounded-xl text-xs font-bold bg-ice text-slate-700 border border-slate-200 hover:border-navy transition-all';
        });
        updateBudgetCalculator();
      });
    });
    document.getElementById('applyCalcBudgetBtn').addEventListener('click', function () {
      var rent = parseInt(document.getElementById('calcRentSlider').value || '4500', 10);
      var bs = document.getElementById('budgetSelect');
      if (rent <= 3000) bs.value = '3000';
      else if (rent <= 4500) bs.value = '4500';
      else if (rent <= 6000) bs.value = '6000';
      else if (rent <= 8000) bs.value = '8000';
      else if (rent <= 12000) bs.value = '12000';
      else bs.value = '99999';
      renderListings();
      document.getElementById('listings').scrollIntoView({ behavior: 'smooth' });
      showToast('Filtered stays for your ₹' + rent.toLocaleString('en-IN') + ' rent budget!');
    });

    document.getElementById('faqList').addEventListener('click', function (e) {
      var btn = e.target.closest('.faq-btn');
      if (!btn) return;
      var ans = btn.nextElementSibling;
      var ico = btn.querySelector('.faq-icon');
      var hid = ans.classList.toggle('hidden');
      if (ico) ico.textContent = hid ? '+' : '−';
    });

    var pMod = document.getElementById('propertyModal');
    document.getElementById('closePropModalBtn').addEventListener('click', closePropertyModal);
    document.getElementById('closePropModalFootBtn').addEventListener('click', closePropertyModal);
    pMod.addEventListener('click', function (e) { if (e.target === pMod) closePropertyModal(); });
    document.getElementById('modalPrevPhotoBtn').addEventListener('click', function () { changeModalPhoto(-1); });
    document.getElementById('modalNextPhotoBtn').addEventListener('click', function () { changeModalPhoto(1); });
    document.getElementById('modalPhotoDots').addEventListener('click', function (e) {
      var d = e.target.closest('[data-dot-idx]');
      if (d) { modalPhotoIndex = Number(d.dataset.dotIdx); renderModalPhoto(); }
    });
    document.getElementById('modalWifiOpt').addEventListener('change', updateModalMoveInCost);
    document.getElementById('modalTiffinOpt').addEventListener('change', updateModalMoveInCost);
    document.getElementById('modalVisitDate').addEventListener('change', updateModalWhatsAppLink);
    document.getElementById('modalVisitSlot').addEventListener('change', updateModalWhatsAppLink);
    document.getElementById('sharePropBtn').addEventListener('click', function () {
      if (!activeModalProperty) return;
      shareText(activeModalProperty.title, 'Check out "' + activeModalProperty.title + '" (' + activeModalProperty.category + ' — ₹' + activeModalProperty.price + '/month) at ' + activeModalProperty.location + ' on ROOMZY: ' + window.location.href);
    });

    var gWrap = document.getElementById('modalGalleryWrap');
    gWrap.addEventListener('touchstart', function (e) { touchStartX = e.changedTouches[0].screenX; }, { passive: true });
    gWrap.addEventListener('touchend', function (e) {
      var diff = e.changedTouches[0].screenX - touchStartX;
      if (Math.abs(diff) > 40) changeModalPhoto(diff < 0 ? 1 : -1);
    }, { passive: true });

    var oMod = document.getElementById('ownerModal');
    document.getElementById('closeOwnerModalBtn').addEventListener('click', closeOwnerModal);
    document.getElementById('cancelOwnerModalBtn').addEventListener('click', closeOwnerModal);
    oMod.addEventListener('click', function (e) { if (e.target === oMod) closeOwnerModal(); });
    document.getElementById('ownerListingForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var ph = document.getElementById('ownerPhone').value.trim();
      if (ph.replace(/\D/g, '').length < 10) {
        showToast('Please enter a valid 10-digit mobile number.');
        return;
      }
      var facs = Array.from(document.querySelectorAll('.owner-fac:checked')).map(function (el) { return el.value; });
      var lines = [
        'Hello Roomzy Team (AKS HOME CONNECT),',
        'I want to list my property for rent in Govindgarh/Rewa:',
        '• Owner Name: ' + document.getElementById('ownerName').value.trim(),
        '• Contact: ' + ph,
        '• Property Type: ' + document.getElementById('ownerType').value,
        '• Area/Location: ' + document.getElementById('ownerArea').value.trim(),
        '• Expected Rent: ₹' + document.getElementById('ownerRent').value.trim() + '/month',
        '• Preferred Tenant: ' + document.getElementById('ownerTenantPref').value,
        '• Facilities: ' + (facs.length ? facs.join(', ') : 'Standard'),
        document.getElementById('ownerNotes').value.trim() ? ('• Notes: ' + document.getElementById('ownerNotes').value.trim()) : ''
      ].filter(Boolean).join('\n');
      window.open('https://wa.me/' + getWaNum() + '?text=' + encodeURIComponent(lines), '_blank', 'noopener,noreferrer');
      showToast('Opening WhatsApp with your formatted property listing!');
      this.reset(); closeOwnerModal();
    });

    document.getElementById('sendInquiryWaBtn').addEventListener('click', function () {
      var name = document.getElementById('reqName').value.trim();
      var phone = document.getElementById('reqPhone').value.trim();
      if (phone && phone.replace(/\D/g, '').length < 10) {
        showToast('Please enter a valid 10-digit phone number.');
        return;
      }
      var msg = [
        'Hello Roomzy Team (Govindgarh & Rewa),',
        'Name: ' + (name || 'Not specified'),
        'Phone: ' + (phone || 'Not specified'),
        'Requirement: ' + document.getElementById('reqType').value,
        'Budget: ' + document.getElementById('reqBudget').value,
        'Notes: ' + (document.getElementById('reqNotes').value.trim() || 'None')
      ].join('\n');
      window.open('https://wa.me/' + getWaNum() + '?text=' + encodeURIComponent(msg), '_blank', 'noopener,noreferrer');
    });

    document.getElementById('inquiryForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var name = document.getElementById('reqName').value.trim();
      var phone = document.getElementById('reqPhone').value.trim();
      if (phone.replace(/\D/g, '').length < 10) {
        showToast('Please enter a valid 10-digit mobile number.');
        return;
      }
      var fb = document.getElementById('formFeedback');
      fb.textContent = 'Thank you, ' + name + '! Your request for a ' + document.getElementById('reqType').value + ' (' + document.getElementById('reqBudget').value + ') in Govindgarh/Rewa has been noted. Our team will contact you shortly on ' + phone + '.';
      fb.classList.remove('hidden');
      showToast('Callback request submitted!');
      this.reset();
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        closePropertyModal();
        closeOwnerModal();
        var aiPanel = document.getElementById('askAksaPanel');
        if (aiPanel) aiPanel.classList.remove('open');
      }
    });
  }

  function init() {
    bindEvents();
    initDraggableAssistant();
    loadCmsData();
    setInterval(updateOpenStatus, 30000);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
