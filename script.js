/* ROOMZY — Room Rent & PG Services | Complete Dynamic Engine (v1) */
(function () {
  'use strict';

  var CMS_STORAGE_KEY = 'roomzy_cms_data_v1';
  var SHORTLIST_KEY = 'roomzy_shortlist_v1';
  var DEFAULT_CMS = {"updatedAt": 0, "brand": {"name": "ROOMZY", "subtitle": "ROOM RENT • PG SERVICES", "logo": "", "parentUnit": "AKS HOME CONNECT", "parentVenture": "An AKS EMPIRE Venture", "heroBadge": "AKS HOME CONNECT • Room Rent & PG Hub", "heroTitleLine1": "Verified Rooms & PGs,", "heroTitleHighlight": "Hassle-Free Living.", "heroSubtext": "Safe, clean, and budget-friendly single rooms, boys & girls PGs, and 1 BHK flats in Govindgarh, Rewa (M.P.) — curated for students and working professionals with zero hidden hassle.", "heroTitleHi1": "सत्यापित रूम और पीजी,", "heroTitleHiHighlight": "आरामदायक और सुरक्षित निवास।", "heroSubtextHi": "गोविंदगढ़, रीवा (म.प्र.) में छात्रों और वर्किंग प्रोफेशनल्स के लिए सुरक्षित, साफ-सुथरे सिंगल रूम, बॉयज व गर्ल्स पीजी और 1 BHK फ्लैट्स — बिना किसी छुपे चार्ज के।", "openHour": 10, "closeHour": 18, "hoursLabel": "10:00 AM – 6:00 PM", "metrics": [{"value": "100%", "label": "Verified Owners & Rooms", "accent": "white"}, {"value": "Zero", "label": "Hidden Charges", "accent": "teal"}, {"value": "Same-Day", "label": "Free Property Visit", "accent": "gold"}, {"value": "Student & Pro", "label": "Safe & Clean Stays", "accent": "white"}]}, "menu": [{"label": "Rooms & PGs", "href": "#listings", "visible": true}, {"label": "Facilities", "href": "#facilities", "visible": true}, {"label": "Calculator", "href": "#calculator", "visible": true}, {"label": "Checklist", "href": "#checklist", "visible": true}, {"label": "How It Works", "href": "#how-it-works", "visible": true}, {"label": "Contact", "href": "#contact", "visible": true}], "rates": {"tiffinMonthly": 2200, "utilityMonthly": 400, "wifiMonthly": 300, "minRentSlider": 2000, "maxRentSlider": 10000, "defaultRentSlider": 4500, "categories": ["Single Room", "Boys PG", "Girls PG", "1 BHK / Flat", "Shared Room"], "mustHaveAmenities": ["Wi-Fi", "Meals", "AC", "Power Backup", "CCTV"], "landmarks": ["Main Market", "College Road", "Bus Stand", "Civil Lines", "Fort Road", "New Colony"]}, "properties": [{"id": 1, "title": "Sunrise Furnished Single Room", "category": "Single Room", "landmark": "Main Market", "location": "Near Main Market, Govindgarh, Rewa", "price": 3200, "depositAmount": 3200, "deposit": "₹3,200 (1 Month)", "idealFor": "Students & Working Pros", "genderTag": "All Welcome", "availability": "Available Now", "amenities": ["Attached Bath", "Bed & Study Table", "RO Water", "24x7 Water"], "description": "Bright, well-ventilated furnished single room with separate electricity sub-meter, study desk, and peaceful neighborhood.", "photos": [{"url": "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=800&q=80", "label": "Bedroom View"}, {"url": "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80", "label": "Clean Attached Bath"}, {"url": "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=800&q=80", "label": "Study & Sunlight"}, {"url": "", "label": "Extra View"}]}, {"id": 2, "title": "AKS Scholars Boys PG", "category": "Boys PG", "landmark": "College Road", "location": "College Road, Govindgarh, Rewa", "price": 4500, "depositAmount": 2000, "deposit": "₹2,000", "idealFor": "Male Students", "genderTag": "Boys Only", "availability": "Only 2 Beds Left", "amenities": ["Home-Style Meals", "High-Speed Wi-Fi", "Power Backup", "CCTV Security"], "description": "Clean twin-sharing PG for college and competitive exam students with freshly cooked meals, study environment, and CCTV.", "photos": [{"url": "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=800&q=80", "label": "Twin Sharing Room"}, {"url": "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=800&q=80", "label": "Study Area"}, {"url": "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=800&q=80", "label": "Washroom & Hygiene"}, {"url": "", "label": "Extra View"}]}, {"id": 3, "title": "Shanti Safe Girls PG", "category": "Girls PG", "landmark": "Civil Lines", "location": "Civil Lines Road, Govindgarh, Rewa", "price": 4800, "depositAmount": 2500, "deposit": "₹2,500", "idealFor": "Female Students & Working Women", "genderTag": "Girls Only", "availability": "Only 1 Bed Left", "amenities": ["Female Warden", "CCTV & Biometric", "Meals Included", "Wi-Fi & RO"], "description": "Secure, family-managed girls PG with hygienic dining, spacious airy rooms, inverter backup, and round-the-clock security.", "photos": [{"url": "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=800&q=80", "label": "Airy PG Room"}, {"url": "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=800&q=80", "label": "Hygienic Dining"}, {"url": "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=800&q=80", "label": "Secure Premises"}, {"url": "", "label": "Extra View"}]}, {"id": 4, "title": "Lakeview Independent 1 BHK Flat", "category": "1 BHK / Flat", "landmark": "Fort Road", "location": "Near Govindgarh Fort Road, Rewa", "price": 6500, "depositAmount": 6500, "deposit": "₹6,500 (1 Month)", "idealFor": "Working Professionals / Small Family", "genderTag": "Family / Pro", "availability": "Available Now", "amenities": ["Modular Kitchen", "Balcony", "Two-Wheeler Parking", "Separate Meter"], "description": "Spacious independent 1 BHK with hall, bedroom, kitchen, and private balcony. Great ventilation and easy transport access.", "photos": [{"url": "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80", "label": "Living Hall"}, {"url": "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=800&q=80", "label": "Kitchen Space"}, {"url": "https://images.unsplash.com/photo-1560185127-6ed189bf02f4?auto=format&fit=crop&w=800&q=80", "label": "Bedroom & Balcony"}, {"url": "", "label": "Extra View"}]}, {"id": 5, "title": "Budget Twin Shared Room", "category": "Shared Room", "landmark": "Bus Stand", "location": "Bus Stand Area, Govindgarh, Rewa", "price": 2400, "depositAmount": 1500, "deposit": "₹1,500", "idealFor": "Students on Budget", "genderTag": "Boys Only", "availability": "Available Now", "amenities": ["2 Single Beds", "Ceiling Fan & Cooler Point", "RO Water", "Bike Parking"], "description": "Affordable shared accommodation just 3 minutes from main bus stand. Clean washrooms and supportive landlord.", "photos": [{"url": "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=800&q=80", "label": "Twin Beds Setup"}, {"url": "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80", "label": "Clean Washroom"}, {"url": "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80", "label": "Ventilation & Window"}, {"url": "", "label": "Extra View"}]}, {"id": 6, "title": "Executive AC Single Studio", "category": "Single Room", "landmark": "New Colony", "location": "New Colony, Govindgarh, Rewa", "price": 5500, "depositAmount": 5500, "deposit": "₹5,500", "idealFor": "Working Professionals", "genderTag": "Working Pros", "availability": "Filling Fast", "amenities": ["AC & Wardrobe", "High-Speed Wi-Fi", "Power Backup", "Attached Kitchenette"], "description": "Modern executive studio room designed for bankers, teachers, and professionals seeking quiet comfort and privacy.", "photos": [{"url": "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=80", "label": "AC Studio Room"}, {"url": "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=800&q=80", "label": "Wardrobe & Desk"}, {"url": "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=800&q=80", "label": "Modern Bath"}, {"url": "", "label": "Extra View"}]}], "facilities": [{"title": "100% Verified Listings", "description": "We inspect every room, bathroom, water supply, and security lock before listing.", "color": "navy", "icon": "shield"}, {"title": "Wi-Fi & Power Backup", "description": "Study-ready rooms with high-speed internet options, inverter backup, and RO drinking water.", "color": "teal", "icon": "wifi"}, {"title": "Transparent Monthly Rent", "description": "Clear monthly rent, security deposit, and electricity meter terms upfront with no surprises.", "color": "gold", "icon": "rupee"}], "steps": [{"num": "01", "title": "Shortlist Your Room", "description": "Browse verified rooms & PGs by budget, category, and facilities right here.", "color": "navy"}, {"num": "02", "title": "Book a Free Visit", "description": "Tap WhatsApp to schedule a same-day guided visit with our local Govindgarh team.", "color": "teal"}, {"num": "03", "title": "Verify & Shift Easily", "description": "Complete quick ID verification, sign simple terms, and move into your new space.", "color": "gold"}], "ownerBanner": {"badge": "AKS HOME CONNECT • Property Partners", "title": "Have a Vacant Room, PG, or Flat to Rent?", "description": "List your property with ROOMZY and get verified student & working professional tenants quickly without hassle.", "btnText": "List Your Property Free"}, "checklist": [{"num": "01", "title": "Valid Govt. ID Proof", "description": "Original & 1 photocopy of valid Government Photo ID for tenant verification.", "color": "navy"}, {"num": "02", "title": "College / Office ID", "description": "Student Admission Slip / College ID or Job Offer / Office ID card for priority PG allocation.", "color": "teal"}, {"num": "03", "title": "2 Passport Photos", "description": "Recent passport-size photographs along with an emergency parent or guardian contact number.", "color": "gold"}, {"num": "04", "title": "Roomzy Verification", "description": "Our local team assists with transparent rent terms, meter reading check, and police verification.", "color": "emerald"}], "faqs": [{"q": "What documents are required to shift into a Room or PG?", "a": "You only need a valid Government Photo ID, 2 passport-size photos, and a Student College ID or Job ID (if applicable) for quick police & owner verification."}, {"q": "Is the property visit really free?", "a": "Yes! Scheduling a guided visit with our Govindgarh team is completely free. You can inspect the room, water supply, and neighborhood before making any payment."}, {"q": "How is the security deposit handled?", "a": "Security deposits are transparently stated on every listing (typically ₹1,500 to 1 month's rent) and are refundable at move-out after standard notice and electricity settlement."}, {"q": "Are Girls PGs safe for outstation students?", "a": "All Girls PG listings under AKS HOME CONNECT are family-managed or have dedicated female wardens, CCTV surveillance, and strict visitor guidelines for complete peace of mind."}], "units": [{"name": "SOLVIA", "division": "AKS Enterprises", "link": "https://aksempires.github.io/Solvia/"}, {"name": "KREON", "division": "AKS Technology", "link": "https://aksempires.github.io/Kreon/"}, {"name": "ARTHAM", "division": "AKS Financial Services", "link": "https://aksempires.github.io/Artham/"}, {"name": "SAFAR", "division": "AKS Lifestyle & Services", "link": "https://aksempires.github.io/Safar/"}, {"name": "HOMECRAFT", "division": "AKS Lifestyle & Services", "link": "https://aksempires.github.io/Homecraft/"}], "contact": {"whatsapp": "917804872610", "phoneDisplay": "+91 78048 72610", "location": "Govindgarh, Rewa (M.P.)", "mapUrl": "https://maps.google.com/?q=Govindgarh,Rewa,Madhya+Pradesh", "hoursNote": "Available 10:00 AM – 6:00 PM (Mon – Sun)", "domainText": "aksempire.com", "domainUrl": "https://aksempire.com", "footerAbout": "AKS HOME CONNECT | An AKS EMPIRE Venture. Your trusted destination in Govindgarh, Rewa (M.P.) for verified single rooms, boys & girls PGs, and budget-friendly flats.", "footerCopyright": "© 2026 ROOMZY — AKS HOME CONNECT | An AKS EMPIRE Venture • One Empire, Infinite Solution. All Rights Reserved."}};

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

  function loadShortlist() {
    try {
      var raw = localStorage.getItem(SHORTLIST_KEY);
      var arr = raw ? JSON.parse(raw) : [];
      return new Set(Array.isArray(arr) ? arr : []);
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
  function safeUrl(u) {
    var s = String(u || '').trim();
    if (!s) return '#';
    if (/^(https?:\/\/|mailto:|tel:|#|\/|\.|assets\/|data:image\/)/i.test(s)) return s;
    return '#';
  }
  function getWaNum() {
    return String((cms.contact && cms.contact.whatsapp) || '917804872610').replace(/\D/g, '') || '917804872610';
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
        if (Array.isArray(base[k])) base[k] = Array.isArray(inc[k]) ? inc[k] : base[k];
        else if (base[k] && typeof base[k] === 'object') base[k] = Object.assign({}, base[k], inc[k]);
        else base[k] = inc[k];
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
     IST OPENING STATUS & BILINGUAL TOGGLE
     ========================================================================= */
  function getCurrentISTHour() {
    try {
      var parts = new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Kolkata', hour: '2-digit', hourCycle: 'h23' }).formatToParts(new Date());
      var hp = parts.find(function (p) { return p.type === 'hour'; });
      var parsed = hp ? parseInt(hp.value, 10) : NaN;
      return isNaN(parsed) ? new Date().getHours() : parsed % 24;
    } catch (e) { return new Date().getHours(); }
  }

  function updateOpenStatus() {
    var b = cms.brand || {};
    var openH = Number(b.openHour != null ? b.openHour : 10);
    var closeH = Number(b.closeHour != null ? b.closeHour : 18);
    var hrsLbl = b.hoursLabel || '10:00 AM – 6:00 PM';
    var hour = getCurrentISTHour();
    var pill = document.getElementById('openStatusPill');
    var dot = document.getElementById('openStatusDot');
    var text = document.getElementById('openStatusText');
    if (!pill || !dot || !text) return;

    if (hour >= openH && hour < closeH) {
      pill.className = 'inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs sm:text-sm font-semibold';
      dot.className = 'w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse flex-shrink-0';
      text.textContent = currentLang === 'hi' ? ('अभी खुला है • ' + hrsLbl) : ('Open Now • ' + hrsLbl);
    } else {
      pill.className = 'inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-50 border border-amber-200/90 text-amber-900 text-xs sm:text-sm font-semibold';
      dot.className = 'w-2.5 h-2.5 rounded-full bg-goldbrand flex-shrink-0';
      text.textContent = currentLang === 'hi' ? 'सुबह 10:00 AM पर खुलेगा' : ('Opens at ' + (openH > 12 ? (openH - 12) + ':00 PM' : openH + ':00 AM'));
    }
  }

  function applyLanguage() {
    var b = cms.brand || {};
    var btn = document.getElementById('langToggleBtn');
    var shareText = document.getElementById('shareBtnText');
    var heroHeading = document.getElementById('heroHeading');
    var heroSubtext = document.getElementById('heroSubtext');
    var listingsHeading = document.getElementById('listingsHeading');

    if (currentLang === 'hi') {
      if (btn) btn.innerHTML = '<span>English</span>';
      if (shareText) shareText.textContent = 'रूमज़ी शेयर करें';
      if (heroHeading) heroHeading.innerHTML = esc(b.heroTitleHi1 || 'सत्यापित रूम और पीजी,') + '<br /><span class="text-tealbrand-light">' + esc(b.heroTitleHiHighlight || 'आरामदायक और सुरक्षित निवास।') + '</span>';
      if (heroSubtext) heroSubtext.textContent = b.heroSubtextHi || '';
      if (listingsHeading) listingsHeading.textContent = 'उपलब्ध रूम और पीजी';
    } else {
      if (btn) btn.innerHTML = '<span>हिन्दी</span>';
      if (shareText) shareText.textContent = 'Share ' + (b.name || 'Roomzy');
      if (heroHeading) heroHeading.innerHTML = esc(b.heroTitleLine1 || 'Verified Rooms & PGs,') + '<br /><span class="text-tealbrand-light">' + esc(b.heroTitleHighlight || 'Hassle-Free Living.') + '</span>';
      if (heroSubtext) heroSubtext.textContent = b.heroSubtext || '';
      if (listingsHeading) listingsHeading.textContent = 'Available Rooms & PGs';
    }
    updateOpenStatus();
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
    var waBase = 'https://wa.me/' + waNum + '?text=' + encodeURIComponent('Hello ' + (b.name || 'Roomzy') + ' Team, I would like to enquire about Rooms / PGs.');

    /* Brand & Top Bar */
    document.getElementById('topParentUnit').textContent = b.parentUnit || 'AKS HOME CONNECT';
    document.getElementById('topParentVenture').textContent = b.parentVenture || 'An AKS EMPIRE Venture';
    document.getElementById('topWaLink').href = waBase;
    document.getElementById('topPhoneDisplay').textContent = c.phoneDisplay || '+91 78048 72610';

    document.getElementById('headerLogoSlot').innerHTML = renderLogoHtml();
    document.getElementById('showcaseLogoSlot').innerHTML = renderLogoHtml();
    document.getElementById('headerBrandName').textContent = b.name || 'ROOMZY';
    document.getElementById('headerBrandSub').textContent = b.subtitle || 'ROOM RENT • PG SERVICES';
    document.getElementById('showcaseBrandName').textContent = b.name || 'ROOMZY';
    document.getElementById('showcaseBrandSub').textContent = b.subtitle || 'ROOM RENT • PG SERVICES';
    document.getElementById('showcaseLocationPill').href = safeUrl(c.mapUrl || '#');
    document.getElementById('showcaseLocationText').textContent = c.location || 'Govindgarh, Rewa (M.P.)';
    document.getElementById('heroBadge').textContent = b.heroBadge || 'AKS HOME CONNECT • Room Rent & PG Hub';

    /* Dynamic Navigation Menu (Desktop + Mobile + Footer Quick Links) */
    var visMenu = (cms.menu || []).filter(function (m) { return m.visible !== false && m.label; });
    document.getElementById('desktopNav').innerHTML = visMenu.map(function (m) {
      var ext = /^https?:\/\//i.test(m.href || '') ? ' target="_blank" rel="noopener noreferrer"' : '';
      return '<a href="' + esc(safeUrl(m.href)) + '"' + ext + ' class="hover:text-navy transition-colors">' + esc(m.label) + '</a>';
    }).join('');
    document.getElementById('mobileNavLinks').innerHTML = visMenu.map(function (m) {
      var ext = /^https?:\/\//i.test(m.href || '') ? ' target="_blank" rel="noopener noreferrer"' : '';
      return '<a href="' + esc(safeUrl(m.href)) + '"' + ext + ' class="mob-nav-item block px-3 py-2.5 rounded-xl text-sm font-semibold text-navy hover:bg-slate-50">' + esc(m.label) + '</a>';
    }).join('');
    document.getElementById('footerQuickLinks').innerHTML = visMenu.map(function (m) {
      return '<li><a href="' + esc(safeUrl(m.href)) + '" class="hover:text-white transition-colors">' + esc(m.label) + '</a></li>';
    }).join('');
    document.getElementById('mobileWaLink').href = waBase;
    document.getElementById('mobileWaLink').textContent = 'WhatsApp ' + (c.phoneDisplay || '+91 78048 72610');

    /* Hero Trust Metrics */
    document.getElementById('heroMetrics').innerHTML = (b.metrics || []).map(function (mt) {
      var valCls = mt.accent === 'teal' ? 'text-tealbrand-light' : (mt.accent === 'gold' ? 'text-goldbrand-light' : 'text-white');
      return '<div><p class="font-heading font-extrabold text-xl sm:text-2xl ' + valCls + '">' + esc(mt.value) + '</p>'
        + '<p class="text-xs text-slate-300 mt-0.5">' + esc(mt.label) + '</p></div>';
    }).join('');

    /* Dynamic Categories (Search Select, Inquiry Form, Owner Form, Filter Pills) */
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
    document.getElementById('ownerBannerTitle').textContent = ob.title || 'Have a Vacant Room, PG, or Flat to Rent?';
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
    document.getElementById('contactHoursNote').textContent = c.hoursNote || 'Available 10:00 AM – 6:00 PM (Mon – Sun)';
    document.getElementById('contactMapCard').href = safeUrl(c.mapUrl || '#');
    document.getElementById('contactLocText').textContent = c.location || 'Govindgarh, Rewa (M.P.)';
    document.getElementById('contactUnitSub').textContent = (b.parentUnit || 'AKS HOME CONNECT') + ' | ' + (b.parentVenture || 'An AKS EMPIRE Venture');

    document.getElementById('footerBrandName').textContent = b.name || 'ROOMZY';
    document.getElementById('footerBrandSub').textContent = b.subtitle || 'ROOM RENT • PG SERVICES';
    document.getElementById('footerAbout').textContent = c.footerAbout || '';
    document.getElementById('footerLoc').textContent = c.location || 'Govindgarh, Rewa (M.P.)';
    document.getElementById('footerPhoneLink').href = waBase;
    document.getElementById('footerPhoneLabel').textContent = 'Enquiry & Booking: ' + (c.phoneDisplay || '+91 78048 72610');
    document.getElementById('footerSupportWa').href = 'https://wa.me/' + waNum + '?text=' + encodeURIComponent('Hello Roomzy Support, I need help with Room / PG booking.');
    document.getElementById('footerDomainLink').href = safeUrl(c.domainUrl || 'https://aksempire.com');
    document.getElementById('footerDomainLink').textContent = c.domainText || 'aksempire.com';
    document.getElementById('footerCopyright').textContent = c.footerCopyright || '';
    document.getElementById('floatingWaBtn').href = waBase;

    document.getElementById('footerUnitsList').innerHTML = (cms.units || []).map(function (u) {
      return '<li><a href="' + esc(safeUrl(u.link)) + '" target="_blank" rel="noopener noreferrer" class="hover:text-white transition-colors">'
        + '<span class="font-bold text-white">' + esc(u.name) + '</span>'
        + (u.division ? (' • ' + esc(u.division)) : '') + '</a></li>';
    }).join('');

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
     RENDER PROPERTY CARDS (WITH AUTO-SLIDING MULTI-PHOTO PREVIEWS!)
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
      var mSh = !showShortlistOnly || shortlistedIds.has(item.id);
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
      var isSaved = shortlistedIds.has(item.id);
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
    var ta = document.createElement('textarea');
    ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); showToast('Copied to clipboard!'); } catch (e) {}
    document.body.removeChild(ta);
  }

  /* =========================================================================
     CMS LOADER (localStorage -> roomzy-data.json -> Firebase live cloud)
     ========================================================================= */
  function loadCmsData() {
    var localObj = null;
    try {
      var raw = localStorage.getItem(CMS_STORAGE_KEY);
      if (raw) { localObj = mergeCms(JSON.parse(raw)); cms = localObj; }
    } catch (e) {}

    renderAllStaticSections();

    if (hasFirebase()) {
      try {
        if (!firebase.apps.length) firebase.initializeApp(window.ROOMZY_FIREBASE_CONFIG);
        firebase.firestore().collection('siteContent').doc('roomzy').get().then(function (doc) {
          if (doc.exists) {
            cms = mergeCms(doc.data());
            try { localStorage.setItem(CMS_STORAGE_KEY, JSON.stringify(cms)); } catch (e) {}
            renderAllStaticSections();
          }
        }).catch(function () {});
      } catch (e) {}
    } else if (typeof fetch === 'function') {
      fetch('roomzy-data.json?t=' + Date.now(), { cache: 'no-store' })
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (j) {
          if (!j) return;
          var lts = localObj && localObj.updatedAt ? Number(localObj.updatedAt) : 0;
          var fts = j.updatedAt ? Number(j.updatedAt) : 0;
          if (!localObj || fts >= lts) { cms = mergeCms(j); renderAllStaticSections(); }
        }).catch(function () {});
    }
  }

  /* =========================================================================
     EVENT LISTENERS
     ========================================================================= */
  function bindEvents() {
    /* Mobile menu */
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

    /* Header shortlist, Share, Lang */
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
      shareText('ROOMZY — Room Rent & PG Services', 'Find verified Rooms & PGs on ROOMZY: ' + window.location.href);
    });
    document.getElementById('langToggleBtn').addEventListener('click', function () {
      currentLang = currentLang === 'en' ? 'hi' : 'en';
      applyLanguage();
      showToast(currentLang === 'hi' ? 'भाषा हिन्दी में बदली गई' : 'Language switched to English');
    });

    /* Search & Sort */
    document.getElementById('searchInput').addEventListener('input', renderListings);
    document.getElementById('budgetSelect').addEventListener('change', renderListings);
    document.getElementById('sortSelect').addEventListener('change', renderListings);
    document.getElementById('categorySelect').addEventListener('change', function () {
      selectedCategory = this.value; renderFilterControls(); updateShortlistUI(); renderListings();
    });
    document.getElementById('heroSearchBtn').addEventListener('click', function () {
      document.getElementById('listings').scrollIntoView({ behavior: 'smooth' });
    });

    /* Filter Pills Delegated */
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

    /* Shortlist Actions & Reset */
    document.getElementById('sendShortlistWaBtn').addEventListener('click', function () {
      if (!shortlistedIds.size) return;
      var lines = (cms.properties || []).filter(function (p) { return shortlistedIds.has(p.id); })
        .map(function (p, idx) { return (idx + 1) + '. ' + p.title + ' (' + p.category + ', ₹' + p.price + '/month)'; }).join('\n');
      window.open('https://wa.me/' + getWaNum() + '?text=' + encodeURIComponent('Hello Roomzy Team, I have shortlisted these properties and want to book a combined visit:\n' + lines), '_blank', 'noopener,noreferrer');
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

    /* Property Cards Delegated */
    document.getElementById('listingsGrid').addEventListener('click', function (e) {
      var saveBtn = e.target.closest('[data-save-prop]');
      if (saveBtn) {
        e.stopPropagation();
        var pid = Number(saveBtn.dataset.saveProp);
        if (shortlistedIds.has(pid)) { shortlistedIds.delete(pid); showToast('Removed from Saved Shortlist'); }
        else { shortlistedIds.add(pid); showToast('Added to Saved Shortlist'); }
        persistShortlist(); updateShortlistUI(); renderListings();
        return;
      }
      var openEl = e.target.closest('[data-open-prop]');
      if (openEl) openPropertyModal(openEl.dataset.openProp);
    });

    /* Calculator */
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

    /* FAQs */
    document.getElementById('faqList').addEventListener('click', function (e) {
      var btn = e.target.closest('.faq-btn');
      if (!btn) return;
      var ans = btn.nextElementSibling;
      var ico = btn.querySelector('.faq-icon');
      var hid = ans.classList.toggle('hidden');
      if (ico) ico.textContent = hid ? '+' : '−';
    });

    /* Property Modal */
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

    /* Owner Modal */
    var oMod = document.getElementById('ownerModal');
    document.getElementById('closeOwnerModalBtn').addEventListener('click', closeOwnerModal);
    document.getElementById('cancelOwnerModalBtn').addEventListener('click', closeOwnerModal);
    oMod.addEventListener('click', function (e) { if (e.target === oMod) closeOwnerModal(); });
    document.getElementById('ownerListingForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var facs = Array.from(document.querySelectorAll('.owner-fac:checked')).map(function (el) { return el.value; });
      var lines = [
        'Hello Roomzy Team (AKS HOME CONNECT),',
        'I want to list my property for rent:',
        '• Owner Name: ' + document.getElementById('ownerName').value.trim(),
        '• Contact: ' + document.getElementById('ownerPhone').value.trim(),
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

    /* Inquiry Form */
    document.getElementById('sendInquiryWaBtn').addEventListener('click', function () {
      var msg = [
        'Hello Roomzy Team,',
        'Name: ' + (document.getElementById('reqName').value.trim() || 'Not specified'),
        'Phone: ' + (document.getElementById('reqPhone').value.trim() || 'Not specified'),
        'Requirement: ' + document.getElementById('reqType').value,
        'Budget: ' + document.getElementById('reqBudget').value,
        'Notes: ' + (document.getElementById('reqNotes').value.trim() || 'None')
      ].join('\n');
      window.open('https://wa.me/' + getWaNum() + '?text=' + encodeURIComponent(msg), '_blank', 'noopener,noreferrer');
    });
    document.getElementById('inquiryForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var fb = document.getElementById('formFeedback');
      fb.textContent = 'Thank you, ' + document.getElementById('reqName').value.trim() + '! Your request for a ' + document.getElementById('reqType').value + ' (' + document.getElementById('reqBudget').value + ') has been noted. Our team will contact you shortly on ' + document.getElementById('reqPhone').value.trim() + '.';
      fb.classList.remove('hidden');
      showToast('Callback request submitted!');
      this.reset();
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { closePropertyModal(); closeOwnerModal(); }
    });
  }

  function init() {
    bindEvents();
    loadCmsData();
    setInterval(updateOpenStatus, 30000);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
