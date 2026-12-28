/* Ewan landing page v2 */
(function () {
  'use strict';
  var d = document.documentElement;
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var lite = d.classList.contains('lite');
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  function L() { return d.lang === 'en' ? 'en' : 'ar'; }
  function ico(p) { return '<svg viewBox="0 0 24 24" aria-hidden="true">' + p + '</svg>'; }
  var WA1 = '972568881776', WA2 = '972592518564';

  /* ================= content ================= */
  var T = {
    ar: {
      title: 'إيوان — لكل سكن عنوان', skip: 'تخطَّ إلى المحتوى', navLabel: 'القائمة الرئيسية', brandAria: 'إيوان، العودة للأعلى',
      langShort: 'EN', langAria: 'Switch to English', themeAria: 'تبديل المظهر', menuAria: 'القائمة', waAria: 'واتساب', topAria: 'ارجع لأعلى الصفحة', footNav: 'روابط',
      'nav.why': 'ليش إيوان', 'nav.features': 'المميزات', 'nav.journey': 'كيف يعمل', 'nav.types': 'أنواع السكن', 'nav.faq': 'الأسئلة', 'nav.cta': 'تواصل معنا',
      'hero.new': 'جديد', rot: ['شقق مفروشة وغير مفروشة', 'كرفانات مجهزة بخان يونس', 'خيم عائلية بالمواصي', 'بيوت للعائلات بغزة'],
      'hero.title': 'البحث عن سكن <span class="hl">صار أسهل</span>',
      'hero.lead': 'إيوان يجمع خيارات السكن والإيجار في قطاع غزة بمكان واحد: شقق وبيوت وكرفانات وخيم، مع بحث ذكي وفلاتر وخريطة تساعدك تلاقي السكن المناسب بسرعة.',
      'hero.cta1': 'ابدأ البحث على واتساب', 'hero.cta2': 'كيف يعمل إيوان؟',
      'hf1.t': 'بحث ذكي', 'hf1.d': 'شقة، بيت، كرفان، خيمة', 'hf2.t': 'على الخريطة', 'hf2.d': 'من جباليا للمواصي',
      'hf3.t': 'نسبة توافق', 'hf3.d': 'لكل سكن مع احتياجك', 'hf4.t': 'قريباً على المتاجر', 'hf4.d': 'App Store · Google Play',
      phoneAria: 'معاينة حية لتطبيق إيوان', rolesAria: 'جرّب إيوان', 'roles.seek': 'بدي سكن', 'roles.own': 'عندي سكن للإيجار',
      'ph.hi': 'أهلاً 👋', 'ph.find': 'ابحث عن مسكنك', 'ph.map': 'الخريطة', 'ph.owner': 'للمالكين', 'ph.add': 'أضف سكن للإيجار',
      'ph.live': 'إعلانك صار ظاهر', 'ph.liveS': 'وصلت رسالة من مستأجر مهتم', results: ' نتائج', perMonth: '/شهر',
      'flt.a': 'انحفظ بالمفضلة', 'flt.aS': 'شقة · دير البلح', 'flt.b': 'توافق عالي', 'flt.bS': 'مع ميزانيتك ومنطقتك',
      chips: ['شقة', 'بيت', 'كرفان', 'خيمة', 'بيت متضرر'],
      queries: [{ q: 'شقة في دير البلح', c: 0 }, { q: 'كرفان في خان يونس', c: 2 }, { q: 'خيمة في المواصي', c: 3 }],
      listings: [
        { t: 'شقة فاخرة في دير البلح', l: 'دير البلح · وسط المدينة', p: '$1450', m: 91, img: 'th-apt', c: 0 },
        { t: 'كرفان مجهز في خان يونس', l: 'خان يونس · المنطقة الغربية', p: '$350', m: 88, img: 'th-caravan', c: 2 },
        { t: 'خيمة عائلية في المواصي', l: 'خان يونس · المواصي', p: '$120', m: 84, img: 'th-tent', c: 3 }
      ],
      form: [['نوع السكن', 'شقة · 3 غرف'], ['المنطقة', 'غزة · حي الرمال'], ['السعر الشهري', '$950']], photos: 'الصور', publish: 'انشر الإعلان',
      marquee: ['لكل سكن عنوان', 'شقق', 'بيوت', 'كرفانات', 'خيم', 'غزة', 'جباليا', 'دير البلح', 'خان يونس', 'المواصي'],
      'why.eyebrow': 'ليش إيوان؟', 'why.title': 'البحث عن سكن ما لازم يكون <span class="hl2">رحلة تعب</span>',
      'why.lead': 'بدل ما تدوّر بالمجموعات وتسأل كل حدا بتعرفه، إيوان بيجمعلك كل الخيارات بمكان واحد.',
      'why.before': 'بدون إيوان', 'why.after': 'مع إيوان',
      b1: 'تدوّر بعشرات مجموعات واتساب وفيسبوك', b2: 'إعلانات قديمة ما بتعرف إذا لسا متاحة', b3: 'ما في صور ولا سعر واضح ولا موقع دقيق', b4: 'ساعات اتصالات ومشاوير على الفاضي',
      a1x: 'كل الخيارات بمكان واحد، مرتبة ومحدّثة', a2x: 'فلاتر بالسعر والمنطقة والنوع والتقييم', a3x: 'صور وتفاصيل وموقع على الخريطة', a4x: 'تواصل مباشر مع صاحب السكن',
      'feat.eyebrow': 'المميزات', 'feat.title': 'كل اللي بتحتاجه لتلاقي سكنك',
      features: [
        ['بحث ذكي', 'اكتب شو بدك: شقة، بيت، كوشان أو خيمة، وإيوان بيجيبلك النتائج الأنسب إلك.'],
        ['فلاتر دقيقة', 'رتّب حسب السعر والتقييم والمنطقة ونوع السكن، ووصل للخيار الصح بثواني.'],
        ['عرض على الخريطة', 'شوف كل الخيارات على الخريطة، واختار الأقرب لشغلك وعيلتك.'],
        ['نسبة التوافق', 'كل سكن بيظهر بنسبة توافق مع احتياجك وميزانيتك، فبتقرر أسرع وبثقة.'],
        ['المفضلة', 'احفظ الأماكن اللي عجبتك وقارن بينها، وارجعلها بأي وقت.'],
        ['أضف سكنك', 'عندك سكن للإيجار؟ أضفه بخطوات بسيطة ووصل لمستأجرين أكثر.']
      ],
      'j.eyebrow': 'كيف يعمل', 'j.title': 'من أول بحث لحد ما تستلم المفتاح', 'j.lead': 'أربع خطوات بسيطة، وإيوان معك بكل خطوة.',
      journey: [
        ['ابحث', 'اكتب شو بدك أو اختار نوع السكن والمنطقة.', 'نتائج بثواني'],
        ['قارن', 'قارن الأسعار والتقييمات ونسبة التوافق.', 'كل التفاصيل قدامك'],
        ['تواصل', 'احكي مع صاحب السكن مباشرة واتفق على التفاصيل.', 'بدون وسيط'],
        ['استلم المفتاح', 'انتقل لسكنك الجديد وأنت مرتاح.', 'لكل سكن عنوان']
      ],
      'types.eyebrow': 'أنواع السكن', 'types.title': 'خيارات تناسب كل الظروف', 'types.lead': 'من الشقة للخيمة، كل الخيارات المتاحة بمكان واحد، وبكل المناطق.',
      'types.alt': 'شقة وكرفان وخيمة على منصة، تمثل أنواع السكن في إيوان', 'types.cap': 'أنواع سكن بمكان واحد',
      types: [
        ['شقة', 'شقق مفروشة وغير مفروشة بأحجام مختلفة، للأفراد والعائلات.', ['مفروشة', '1 لـ 4 غرف', 'إيجار شهري']],
        ['كرفان / كوشان', 'وحدات جاهزة ومجهزة، سريعة التجهيز وبتكلفة أقل.', ['جاهز للسكن', 'كهرباء ومي', 'تكلفة أقل']],
        ['خيمة', 'حلول سكن مؤقتة بمناطق متعددة، مع تفاصيل الخدمات القريبة.', ['مؤقت', 'خدمات قريبة', 'عائلية']],
        ['بيت متضرر', 'بيوت متضررة جزئياً وصالحة للسكن، بأسعار أقل ووصف واضح لحالتها.', ['حالة موضّحة', 'سعر أقل', 'صور حقيقية']]
      ],
      'areas.t': 'مناطق التغطية', areas: ['غزة', 'جباليا', 'دير البلح', 'خان يونس', 'المواصي'],
      'story.eyebrow': 'قصة الشعار', 'story.title': 'لكل سكن عنوان',
      'story.lead': 'يتكوّن الجزء الأول من الألف والهمزة، وهما بداية اسم «إيوان». ويجمع الجزء الثاني حروف و، ي، ن مع شكل البيت، مدمجاً البيت بحرف النون.',
      'story.replay': 'أعد الحركة', st1: 'الألف والهمزة', st2: 'و · ي · ن مع البيت', st3: 'النسخة النهائية',
      'gal.eyebrow': 'من حملتنا', 'gal.title': 'إيوان على السوشال ميديا', 'gal.aria': 'معرض منشورات إيوان', prev: 'السابق', next: 'التالي', galAlt: 'منشور من حملة إيوان',
      'faq.eyebrow': 'الأسئلة الشائعة', 'faq.title': 'أسئلة بتتكرر', 'faq.lead': 'ما لقيت جوابك؟ راسلنا على واتساب وبنرد عليك.',
      'faq.helpT': 'فريق إيوان جاهز يساعدك', 'faq.helpS': 'تواصل مباشر على واتساب', 'faq.helpBtn': 'اسألنا على واتساب', ini1: 'ص', ini2: 'ج',
      faq: [
        ['شو هو إيوان؟', 'إيوان منصة رقمية بتجمع خيارات السكن والإيجار في قطاع غزة بمكان واحد: شقق وبيوت وكرفانات وخيم، مع بحث وفلاتر وخريطة.'],
        ['هل استخدام إيوان مجاني؟', 'البحث عن سكن والتواصل مع أصحاب الأماكن مجاني بالكامل.'],
        ['كيف بضيف سكن عندي للإيجار؟', 'اختار "عندي سكن للإيجار" بنموذج التواصل تحت، وبنرتبلك الإعلان مع الصور والتفاصيل.'],
        ['أي مناطق بيغطي إيوان؟', 'حالياً: غزة، جباليا، دير البلح، خان يونس والمواصي، وبنوسّع التغطية باستمرار.'],
        ['إيمتى بينزل التطبيق؟', 'التطبيق قريباً على App Store و Google Play. لحد ذلك، تواصل معنا على واتساب وبنساعدك تلاقي سكنك.']
      ],
      'o.eyebrow': 'تواصل معنا', 'o.title': 'احكيلنا شو بتدوّر عليه', 'o.lead': 'اختار، وبنجهزلك رسالة واتساب جاهزة. ما في داعي تكتب شي.',
      'o.q1': 'شو بدك؟', 'o.q2': 'نوع السكن', 'o.q3': 'المنطقة', 'o.q4': 'الميزانية الشهرية (اختياري)', 'o.q5': 'اسمك (اختياري)',
      intents: ['بدي أستأجر سكن', 'عندي سكن للإيجار', 'استفسار عام'], anyArea: 'أي منطقة',
      'o.ready': 'رسالتك جاهزة', 'o.to': 'إلى فريق إيوان', 'o.send': 'أرسل على واتساب', 'o.send2': 'أو أرسل للرقم الثاني', 'o.copy': 'انسخ الرسالة', copied: 'انسخت ✓',
      msg: function (o) {
        var s = 'مرحباً فريق إيوان 👋';
        if (o.name) s += '\nأنا ' + o.name + '.';
        if (o.intent === 0) s += '\nبدي أستأجر ' + o.type + ' في ' + o.area + '.' + (o.budget ? '\nميزانيتي حوالي ' + o.budget + ' بالشهر.' : '') + '\nممكن تساعدوني ألاقي خيارات مناسبة؟';
        else if (o.intent === 1) s += '\nعندي ' + o.type + ' للإيجار في ' + o.area + '.' + (o.budget ? '\nالسعر حوالي ' + o.budget + ' بالشهر.' : '') + '\nبدي أضيفه على إيوان.';
        else s += '\nعندي استفسار عن إيوان.';
        return s;
      },
      'c1.n': 'محمد عادل صافي', 'c2.n': 'محمد علاء الدين الجماصي',
      'foot.tag': 'منصة رقمية تجمع خيارات السكن والإيجار في قطاع غزة.', foot: '© 2026 إيوان. لكل سكن عنوان.',
      'foot.soon': 'قريباً', 'foot.links': 'روابط سريعة', 'foot.contact': 'تواصل معنا', 'foot.area': 'قطاع غزة، فلسطين', 'foot.top': 'العودة للأعلى ↑'
    },
    en: {
      title: 'Ewan — Every home has an address', skip: 'Skip to content', navLabel: 'Main navigation', brandAria: 'Ewan, back to top',
      langShort: 'ع', langAria: 'التبديل إلى العربية', themeAria: 'Toggle theme', menuAria: 'Menu', waAria: 'WhatsApp', topAria: 'Back to top', footNav: 'Links',
      'nav.why': 'Why Ewan', 'nav.features': 'Features', 'nav.journey': 'How it works', 'nav.types': 'Housing', 'nav.faq': 'FAQ', 'nav.cta': 'Contact us',
      'hero.new': 'New', rot: ['Furnished & unfurnished apartments', 'Equipped caravans in Khan Younis', 'Family tents in Al-Mawasi', 'Family houses in Gaza'],
      'hero.title': 'Finding a home just got <span class="hl">easier</span>',
      'hero.lead': 'Ewan brings housing and rental options in Gaza together in one place: apartments, houses, caravans and tents, with smart search, filters and a map to help you find the right home fast.',
      'hero.cta1': 'Start your search on WhatsApp', 'hero.cta2': 'How does Ewan work?',
      'hf1.t': 'Smart search', 'hf1.d': 'Apartment, house, caravan, tent', 'hf2.t': 'On the map', 'hf2.d': 'From Jabalia to Al-Mawasi',
      'hf3.t': 'Match score', 'hf3.d': 'For every listing', 'hf4.t': 'Coming to the stores', 'hf4.d': 'App Store · Google Play',
      phoneAria: 'Live preview of the Ewan app', rolesAria: 'Try Ewan', 'roles.seek': 'I need a home', 'roles.own': 'I have a place to rent',
      'ph.hi': 'Hello 👋', 'ph.find': 'Find your home', 'ph.map': 'Map', 'ph.owner': 'For owners', 'ph.add': 'List a place for rent',
      'ph.live': 'Your listing is live', 'ph.liveS': 'An interested tenant messaged you', results: ' results', perMonth: '/mo',
      'flt.a': 'Saved to favorites', 'flt.aS': 'Apartment · Deir al-Balah', 'flt.b': 'High match', 'flt.bS': 'For your budget and area',
      chips: ['Apartment', 'House', 'Caravan', 'Tent', 'Damaged house'],
      queries: [{ q: 'Apartment in Deir al-Balah', c: 0 }, { q: 'Caravan in Khan Younis', c: 2 }, { q: 'Tent in Al-Mawasi', c: 3 }],
      listings: [
        { t: 'Luxury apartment, Deir al-Balah', l: 'Deir al-Balah · City center', p: '$1450', m: 91, img: 'th-apt', c: 0 },
        { t: 'Equipped caravan, Khan Younis', l: 'Khan Younis · West', p: '$350', m: 88, img: 'th-caravan', c: 2 },
        { t: 'Family tent, Al-Mawasi', l: 'Khan Younis · Al-Mawasi', p: '$120', m: 84, img: 'th-tent', c: 3 }
      ],
      form: [['Housing type', 'Apartment · 3 rooms'], ['Area', 'Gaza · Al-Rimal'], ['Monthly price', '$950']], photos: 'Photos', publish: 'Publish listing',
      marquee: ['Every home has an address', 'Apartments', 'Houses', 'Caravans', 'Tents', 'Gaza', 'Jabalia', 'Deir al-Balah', 'Khan Younis', 'Al-Mawasi'],
      'why.eyebrow': 'Why Ewan?', 'why.title': 'Finding a home shouldn’t be <span class="hl2">exhausting</span>',
      'why.lead': 'Instead of digging through groups and asking everyone you know, Ewan brings every option together in one place.',
      'why.before': 'Without Ewan', 'why.after': 'With Ewan',
      b1: 'Searching dozens of WhatsApp and Facebook groups', b2: 'Old posts, never sure what’s still available', b3: 'No photos, no clear price, no exact location', b4: 'Hours of calls and wasted trips',
      a1x: 'Every option in one place, organized and up to date', a2x: 'Filter by price, area, type and rating', a3x: 'Photos, details and a location on the map', a4x: 'Talk to the owner directly',
      'feat.eyebrow': 'Features', 'feat.title': 'Everything you need to find your home',
      features: [
        ['Smart search', 'Type what you need: apartment, house, caravan or tent, and Ewan finds the best matches for you.'],
        ['Precise filters', 'Sort by price, rating, area and housing type, and reach the right option in seconds.'],
        ['Map view', 'See every option on the map and pick the one closest to work and family.'],
        ['Match score', 'Each listing shows how well it fits your needs and budget, so you decide faster.'],
        ['Favorites', 'Save the places you like, compare them and come back anytime.'],
        ['List your place', 'Have a place for rent? Add it in a few simple steps and reach more tenants.']
      ],
      'j.eyebrow': 'How it works', 'j.title': 'From your first search to the keys in your hand', 'j.lead': 'Four simple steps, with Ewan beside you all the way.',
      journey: [
        ['Search', 'Type what you need or pick a housing type and area.', 'Results in seconds'],
        ['Compare', 'Compare prices, ratings and match scores.', 'Every detail in view'],
        ['Connect', 'Talk to the owner directly and agree on the details.', 'No middleman'],
        ['Get the keys', 'Move into your new home with peace of mind.', 'Every home has an address']
      ],
      'types.eyebrow': 'Housing types', 'types.title': 'Options for every situation', 'types.lead': 'From apartments to tents, every available option in one place, across every area.',
      'types.alt': 'An apartment building, a caravan and a tent on a podium, representing housing types on Ewan', 'types.cap': 'housing types in one place',
      types: [
        ['Apartment', 'Furnished and unfurnished apartments of all sizes, for individuals and families.', ['Furnished', '1–4 rooms', 'Monthly rent']],
        ['Caravan', 'Ready-made, equipped units that are quick to set up and affordable.', ['Move-in ready', 'Power & water', 'Lower cost']],
        ['Tent', 'Temporary housing across many areas, with details on nearby services.', ['Temporary', 'Nearby services', 'Family']],
        ['Damaged house', 'Partly damaged homes that are still livable, at lower prices with a clear description of their condition.', ['Condition noted', 'Lower price', 'Real photos']]
      ],
      'areas.t': 'Areas covered', areas: ['Gaza', 'Jabalia', 'Deir al-Balah', 'Khan Younis', 'Al-Mawasi'],
      'story.eyebrow': 'Our logo', 'story.title': 'Every home has an address',
      'story.lead': 'The first part is formed from the Alef and Hamza, the first letters of “Ewan”. The second part joins the letters Waw, Ya and Noon with the shape of a house, merging the house into the Noon.',
      'story.replay': 'Replay', st1: 'Alef & Hamza', st2: 'Waw · Ya · Noon + house', st3: 'The final mark',
      'gal.eyebrow': 'From our campaign', 'gal.title': 'Ewan on social media', 'gal.aria': 'Gallery of Ewan posts', prev: 'Previous', next: 'Next', galAlt: 'A post from the Ewan campaign',
      'faq.eyebrow': 'FAQ', 'faq.title': 'Frequently asked', 'faq.lead': 'Didn’t find your answer? Message us on WhatsApp.',
      'faq.helpT': 'The Ewan team is here to help', 'faq.helpS': 'Talk to us directly on WhatsApp', 'faq.helpBtn': 'Ask us on WhatsApp', ini1: 'S', ini2: 'J',
      faq: [
        ['What is Ewan?', 'Ewan is a digital platform that brings housing and rental options in Gaza together in one place: apartments, houses, caravans and tents, with search, filters and a map.'],
        ['Is Ewan free to use?', 'Searching for a home and contacting owners is completely free.'],
        ['How do I list my place for rent?', 'Choose “I have a place to rent” in the contact form below and we’ll set up your listing with photos and details.'],
        ['Which areas does Ewan cover?', 'Currently Gaza, Jabalia, Deir al-Balah, Khan Younis and Al-Mawasi, and we keep expanding.'],
        ['When is the app launching?', 'The app is coming soon to the App Store and Google Play. Until then, message us on WhatsApp and we’ll help you find a home.']
      ],
      'o.eyebrow': 'Contact us', 'o.title': 'Tell us what you’re looking for', 'o.lead': 'Pick a few options and we’ll prepare a ready-to-send WhatsApp message. No typing needed.',
      'o.q1': 'What do you need?', 'o.q2': 'Housing type', 'o.q3': 'Area', 'o.q4': 'Monthly budget (optional)', 'o.q5': 'Your name (optional)',
      intents: ['I want to rent a home', 'I have a place to rent', 'General question'], anyArea: 'Any area',
      'o.ready': 'Your message is ready', 'o.to': 'To the Ewan team', 'o.send': 'Send on WhatsApp', 'o.send2': 'Or send to the second number', 'o.copy': 'Copy message', copied: 'Copied ✓',
      msg: function (o) {
        var s = 'Hello Ewan team 👋';
        if (o.name) s += '\nI’m ' + o.name + '.';
        var ty = o.type.toLowerCase(), ar = /^[aeiou]/.test(ty) ? 'an ' : 'a ', area = o.area === 'Any area' ? 'any area' : o.area;
        if (o.intent === 0) s += '\nI’m looking to rent ' + ar + ty + ' in ' + area + '.' + (o.budget ? '\nMy budget is around ' + o.budget + ' a month.' : '') + '\nCould you help me find suitable options?';
        else if (o.intent === 1) s += '\nI have ' + ar + ty + ' for rent in ' + area + '.' + (o.budget ? '\nThe price is around ' + o.budget + ' a month.' : '') + '\nI’d like to list it on Ewan.';
        else s += '\nI have a question about Ewan.';
        return s;
      },
      'c1.n': 'Mohammed Adel Safi', 'c2.n': 'Mohammed Alaa Al-Din Al-Jamasi',
      'foot.tag': 'A digital platform bringing housing and rental options in Gaza together.', foot: '© 2026 Ewan. Every home has an address.',
      'foot.soon': 'Coming soon', 'foot.links': 'Quick links', 'foot.contact': 'Contact us', 'foot.area': 'Gaza Strip, Palestine', 'foot.top': 'Back to top ↑'
    }
  };
  function t(k) { return T[L()][k]; }

  /* ================= logo ================= */
  var tpl = $('#logo-tpl');
  var VARIANTS = {
    full: { vb: '140 168 320 470', hide: [] },
    icon: { vb: '186 170 230 270', hide: ['.wm'] },
    horizontal: { vb: '-142 170 560 270', hide: [], wm: 'translate(-282 -228)' },
    stage1: { vb: '186 170 230 270', hide: ['.wm', '.p-arch', '.p-roof', '.p-win', '.p-dot', '.s-arch', '.s-roof', '.s-dot'] },
    stage2: { vb: '186 170 230 270', hide: ['.wm', '.p-dome', '.p-wave', '.s-dome'] }
  };
  function mount(el) {
    if (el.firstElementChild) return;
    var v = VARIANTS[el.getAttribute('data-variant')] || VARIANTS.full;
    var svg = tpl.content.firstElementChild.cloneNode(true);
    svg.setAttribute('viewBox', v.vb);
    v.hide.forEach(function (s) { $$(s, svg).forEach(function (n) { n.remove(); }); });
    if (v.wm) $('.wm', svg).setAttribute('transform', v.wm);
    if (el.closest('[aria-hidden="true"]') || el.closest('.brand')) { svg.removeAttribute('role'); svg.setAttribute('aria-hidden', 'true'); }
    var mode = el.getAttribute('data-draw');
    if (mode === 'loop') svg.classList.add('draw-loop'); else if (mode !== null) svg.classList.add('draw');
    el.appendChild(svg);
  }
  $$('.logo-mount').forEach(mount);
  (function () {
    var src = $('.fills', tpl.content).innerHTML;
    function pat(c, a) {
      var s = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="150 140 300 350"><g transform="translate(300 315) scale(.55) translate(-300 -305)" fill="' + c + '" fill-opacity="' + a + '">' + src + '</g></svg>';
      return 'url("data:image/svg+xml,' + encodeURIComponent(s) + '")';
    }
    d.style.setProperty('--pat-light', pat('#4F1830', .06));
    d.style.setProperty('--pat-dark', pat('#E8DED0', .04));
    d.style.setProperty('--pattern-ivory', pat('#E8DED0', 1));
  })();

  /* ================= i18n ================= */
  function splitWords(el, html) {
    el.innerHTML = html;
    var i = 0;
    (function walk(node) {
      $$(':scope > *, :scope', node);
      Array.prototype.slice.call(node.childNodes).forEach(function (n) {
        if (n.nodeType === 3) {
          var parts = n.textContent.split(/(\s+)/), frag = document.createDocumentFragment();
          parts.forEach(function (p) {
            if (!p) return;
            if (/^\s+$/.test(p)) { frag.appendChild(document.createTextNode(p)); return; }
            var s = document.createElement('span'); s.className = 'w'; s.style.setProperty('--i', i++); s.textContent = p; frag.appendChild(s);
          });
          n.replaceWith(frag);
        } else if (n.classList && n.classList.contains('hl')) {
          n.classList.add('w'); n.style.setProperty('--i', i++);
        } else if (n.nodeType === 1) walk(n);
      });
    })(el);
  }
  function applyLang(lang, first) {
    var tr = T[lang];
    d.lang = lang; d.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = tr.title;
    $$('[data-i18n]').forEach(function (el) { var v = tr[el.getAttribute('data-i18n')]; if (typeof v === 'string') el.innerHTML = v; });
    $$('[data-i18n-aria]').forEach(function (el) { var v = tr[el.getAttribute('data-i18n-aria')]; if (v) el.setAttribute('aria-label', v); });
    $$('[data-i18n-alt]').forEach(function (el) { var v = tr[el.getAttribute('data-i18n-alt')]; if (v) el.alt = v; });
    splitWords($('#heroTitle'), tr['hero.title']);
    if (!first) d.style.setProperty('--start', '0ms');
    renderAll();
    store('ewan-lang', lang);
  }

  /* ================= theme (circle reveal like BeeGym) ================= */
  var themeBtn = $('#themeBtn');
  function setTheme(th, save) {
    d.setAttribute('data-theme', th);
    var m = $('meta[name="theme-color"]'); if (m) m.content = th === 'dark' ? '#0F0D0E' : '#FFFFFF';
    if (save) store('ewan-theme', th);
  }
  themeBtn.addEventListener('click', function () {
    var next = d.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    if (!document.startViewTransition || reduce) { d.classList.add('theming'); setTheme(next, true); setTimeout(function () { d.classList.remove('theming'); }, 500); return; }
    var r = themeBtn.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
    var end = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    document.startViewTransition(function () { setTheme(next, true); }).ready.then(function () {
      d.animate({ clipPath: ['circle(0px at ' + x + 'px ' + y + 'px)', 'circle(' + end + 'px at ' + x + 'px ' + y + 'px)'] }, { duration: 700, easing: 'cubic-bezier(.65,0,.35,1)', pseudoElement: '::view-transition-new(root)' });
    });
  });
  /* the page always opens in light mode unless the visitor picked dark with the toggle */
  setTheme(d.getAttribute('data-theme') || 'light');
  $('#langBtn').addEventListener('click', function () { applyLang(L() === 'ar' ? 'en' : 'ar'); });

  /* ================= dynamic sections ================= */
  var FICONS = [
    '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
    '<path d="M21 4h-7M10 4H3M21 12h-9M8 12H3M21 20h-5M12 20H3M14 2v4M8 10v4M16 18v4"/>',
    '<path d="M14.1 4.6 9.9 3 3 5.6v15.4l6.9-2.6 4.2 1.6L21 17.4V2Z"/><path d="M9.9 3v15.4M14.1 4.6V20"/>',
    '<path d="M12 3 9.5 9.5 3 12l6.5 2.5L12 21l2.5-6.5L21 12l-6.5-2.5Z"/>',
    '<path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7Z"/>',
    '<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M12 8v8M8 12h8"/>'
  ];
  var JICONS = [FICONS[0], '<path d="M3 3v18h18"/><path d="M7 15l4-4 3 3 5-6"/>', '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2Z"/>', '<circle cx="8" cy="15" r="4"/><path d="m10.8 12.2 8.7-8.7M18 5l2 2M15 8l2 2"/>'];
  var typeSel = 0, oState = { intent: 0, type: 0 };

  function renderAll() {
    var tr = T[L()];
    /* marquee */
    var mq = tr.marquee.map(function (w) { return '<span>' + w + '</span>'; }).join('');
    $('#mq').innerHTML = mq + mq;
    /* features */
    if ($('#fgrid')) $('#fgrid').innerHTML = tr.features.map(function (f, i) {
      return '<article class="mcard rv in" style="--d:' + i + '"><span class="num">0' + (i + 1) + '</span><span class="mico">' + ico(FICONS[i]) + '</span><h3>' + f[0] + '</h3><p>' + f[1] + '</p></article>';
    }).join('');
    /* journey */
    var steps = $('#steps'), track = $('#jtrack');
    $$('.st', steps).forEach(function (n) { n.remove(); });
    tr.journey.forEach(function (j, i) {
      var li = document.createElement('li'); li.className = 'st';
      li.innerHTML = '<span class="jnode"></span><div class="jcard"><span class="jnum">0' + (i + 1) + '</span><span class="sic">' + ico(JICONS[i]) + '</span><h3>' + j[0] + '</h3><p>' + j[1] + '</p></div>';
      steps.appendChild(li);
    });
    steps.appendChild(track);
    jGeo();
    /* types */
    $('#typeTabs').innerHTML = tr.types.map(function (ty, i) {
      return '<button class="tab" role="tab" type="button" aria-selected="' + (i === typeSel) + '" data-i="' + i + '">' + ty[0] + '</button>';
    }).join('');
    drawType(false);
    $('#areaChips').innerHTML = tr.areas.map(function (a) { return '<span>' + a + '</span>'; }).join('');
    /* faq */
    $('#faqs').innerHTML = tr.faq.map(function (f, i) {
      return '<div class="fq' + (i === 0 ? ' open' : '') + '"><button type="button" aria-expanded="' + (i === 0) + '" aria-controls="fa' + i + '" id="fb' + i + '"><span>' + f[0] + '</span><i class="pm" aria-hidden="true"></i></button><div class="ans" id="fa' + i + '" role="region" aria-labelledby="fb' + i + '"><div><p>' + f[1] + '</p></div></div></div>';
    }).join('');
    /* order form */
    $('#optIntent').innerHTML = tr.intents.map(function (x, i) { return '<button type="button" class="opt" aria-pressed="' + (i === oState.intent) + '" data-i="' + i + '">' + x + '</button>'; }).join('');
    $('#optType').innerHTML = tr.chips.map(function (x, i) { return '<button type="button" class="opt" aria-pressed="' + (i === oState.type) + '" data-i="' + i + '">' + x + '</button>'; }).join('');
    var sel = $('#oArea'), cur = sel.selectedIndex;
    sel.innerHTML = tr.areas.concat([tr.anyArea]).map(function (a) { return '<option>' + a + '</option>'; }).join('');
    sel.selectedIndex = cur > -1 ? cur : 2;
    buildMsg();
    /* gallery alts */
    $$('#galTrack img').forEach(function (img, i) { img.alt = tr.galAlt + ' ' + (i + 1); });
    /* rotating badge + phone demo restart */
    startRot(); restartDemo(); renderTry();
  }

  var TYPE_IMG = ['ph-apt', 'ph-caravan', 'ph-tent', 'ph-damaged'];
  function drawType(anim) {
    var all = T[L()].types, ty = all[typeSel], p = $('#typePanel'), g = $('#typeGrid');
    if (!g.children.length || g.dataset.lang !== L()) {
      g.dataset.lang = L();
      g.innerHTML = all.map(function (x, i) {
        return '<button type="button" class="tcard" data-i="' + i + '" aria-label="' + x[0] + '"><img src="assets/img/' + TYPE_IMG[i] + '.jpg" alt="" loading="lazy"><span class="tlab"><b>0' + (i + 1) + '</b>' + x[0] + '</span></button>';
      }).join('');
    }
    $$('.tcard', g).forEach(function (c, i) { c.classList.toggle('on', i === typeSel); c.setAttribute('aria-pressed', i === typeSel); });
    p.innerHTML = '<h3>' + ty[0] + '</h3><p>' + ty[1] + '</p><div class="pts">' + ty[2].map(function (x) { return '<span>' + x + '</span>'; }).join('') + '</div>';
    p.classList.remove('swap'); if (anim) { void p.offsetWidth; p.classList.add('swap'); }
  }
  function pickType(i) {
    typeSel = i;
    $$('#typeTabs .tab').forEach(function (x, k) { x.setAttribute('aria-selected', k === i); });
    drawType(true);
  }
  $('#typeTabs').addEventListener('click', function (e) { var b = e.target.closest('.tab'); if (b) pickType(+b.dataset.i); });
  $('#typeGrid').addEventListener('click', function (e) { var b = e.target.closest('.tcard'); if (b) pickType(+b.dataset.i); });
  $('#faqs').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    var fq = b.parentNode, open = !fq.classList.contains('open');
    $$('.fq', this).forEach(function (x) { x.classList.remove('open'); $('button', x).setAttribute('aria-expanded', 'false'); });
    if (open) { fq.classList.add('open'); b.setAttribute('aria-expanded', 'true'); }
  });

  /* ================= whatsapp message builder ================= */
  function buildMsg() {
    var tr = T[L()], bud = $('#oBudget').value.trim();
    if (bud && /^\d+$/.test(bud)) bud = '$' + bud;
    var text = tr.msg({ intent: oState.intent, type: tr.chips[oState.type], area: $('#oArea').value, budget: bud, name: $('#oName').value.trim() });
    var pv = $('#oPreview'); pv.textContent = text;
    pv.classList.remove('flash'); void pv.offsetWidth; pv.classList.add('flash');
    $('#optType').closest('fieldset').style.display = oState.intent === 2 ? 'none' : '';
    $('#oSend1').href = 'https://wa.me/' + WA1 + '?text=' + encodeURIComponent(text);
    $('#oSend2').href = 'https://wa.me/' + WA2 + '?text=' + encodeURIComponent(text);
    return text;
  }
  ['#optIntent', '#optType'].forEach(function (id, k) {
    $(id).addEventListener('click', function (e) {
      var b = e.target.closest('.opt'); if (!b) return;
      if (k === 0) oState.intent = +b.dataset.i; else oState.type = +b.dataset.i;
      $$('.opt', this).forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
      buildMsg();
    });
  });
  ['#oArea', '#oBudget', '#oName'].forEach(function (id) { $(id).addEventListener('input', buildMsg); });
  $('#oform').addEventListener('submit', function (e) { e.preventDefault(); });
  $('#oCopy').addEventListener('click', function () {
    var b = this, txt = buildMsg();
    (navigator.clipboard ? navigator.clipboard.writeText(txt) : Promise.reject()).then(function () {
      var lbl = $('#oCopyT'); lbl.textContent = t('copied'); b.classList.add('done');
      setTimeout(function () { lbl.textContent = t('o.copy'); b.classList.remove('done'); }, 1800);
    }, function () {});
  });

  /* ================= rotating badge ================= */
  var rotTimer;
  function startRot() {
    clearInterval(rotTimer);
    var box = $('#rot'), words = t('rot'), i = 0;
    box.innerHTML = '<span>' + words[0] + '</span>';
    if (reduce) return;
    rotTimer = setInterval(function () {
      var cur = $('span', box); i = (i + 1) % words.length;
      var nx = document.createElement('span'); nx.className = 'next'; nx.textContent = words[i]; box.appendChild(nx);
      requestAnimationFrame(function () { requestAnimationFrame(function () { cur.classList.add('out'); nx.classList.remove('next'); }); });
      setTimeout(function () { cur.remove(); }, 650);
    }, 2800);
  }

  /* ================= live phone demo (screens from the EWAN Figma) ================= */
  var APP = {
    ar: {
      'ph.hi': 'مرحباً بك 👋', 'ph.find': 'ابحث عن مسكنك', 'ph.ph': 'ابحث عن شقة، كرفان، خيمة...', 'ph.filter': 'فلتر', 'ph.addBtn': '+ أضف سكن',
      'ph.types': 'نوع السكن', 'ph.all': 'عرض الكل', 'ph.featured': 'مميز', 'ph.showMap': 'عرض الخريطة', 'ph.mapSearch': 'ابحث على الخريطة...',
      'ph.tapPin': 'اضغط على أي علامة لعرض التفاصيل', 'ph.owner': 'للمالكين', 'ph.add': 'أضف سكن للإيجار',
      types: ['الكل', '🏢 شقة', '⛺ خيمة', '🚐 كرفان', '🏚️ بيت متضرر'], areas: ['الكل', 'جباليا', 'دير البلح', 'خان يونس'],
      res: ['فلاتر', '✨ ذكاء', 'السعر', 'التقييم'], nav: ['الرئيسية', 'الخريطة', 'الرسائل', 'المحفوظة', 'حسابي'],
      q: 'شقة في دير البلح', count: ' نتائج', mo: '/شهر', sale: 'للبيع ',
      items: [
        { t: 'شقة فاخرة في دير البلح', l: 'دير البلح · وسط المدينة', p: '$1,450', img: 'ph-apt', tg: '🏢 شقة', m: 91 },
        { t: 'كرفان مجهز في خان يونس', l: 'خان يونس · المنطقة الغربية', p: '$350', img: 'ph-caravan', tg: '🚐 كرفان', m: 88 },
        { t: 'شقة في دير البلح', l: 'دير البلح · البركة', p: '$750', img: 'th-apt', tg: '🏢 شقة', m: 86 },
        { t: 'خيمة عائلية في المواصي', l: 'خان يونس · المواصي', p: '$120', img: 'ph-tent', tg: '⛺ خيمة', m: 80 }
      ],
      pick: 'شقة واسعة في حي النصر'
    },
    en: {
      'ph.hi': 'Welcome 👋', 'ph.find': 'Find your home', 'ph.ph': 'Search apartments, caravans, tents...', 'ph.filter': 'Filter', 'ph.addBtn': '+ List a place',
      'ph.types': 'Housing type', 'ph.all': 'See all', 'ph.featured': 'Featured', 'ph.showMap': 'Show map', 'ph.mapSearch': 'Search the map...',
      'ph.tapPin': 'Tap any pin to see details', 'ph.owner': 'For owners', 'ph.add': 'List a place for rent',
      types: ['All', '🏢 Apartment', '⛺ Tent', '🚐 Caravan', '🏚️ Damaged house'], areas: ['All', 'Jabalia', 'Deir al-Balah', 'Khan Younis'],
      res: ['Filters', '✨ Smart', 'Price', 'Rating'], nav: ['Home', 'Map', 'Messages', 'Saved', 'Account'],
      q: 'Apartment in Deir al-Balah', count: ' results', mo: '/mo', sale: 'Sale ',
      items: [
        { t: 'Luxury apartment, Deir al-Balah', l: 'Deir al-Balah · Center', p: '$1,450', img: 'ph-apt', tg: '🏢 Apt', m: 91 },
        { t: 'Equipped caravan, Khan Younis', l: 'Khan Younis · West', p: '$350', img: 'ph-caravan', tg: '🚐 Caravan', m: 88 },
        { t: 'Apartment, Deir al-Balah', l: 'Deir al-Balah · Al-Baraka', p: '$750', img: 'th-apt', tg: '🏢 Apt', m: 86 },
        { t: 'Family tent, Al-Mawasi', l: 'Khan Younis · Al-Mawasi', p: '$120', img: 'ph-tent', tg: '⛺ Tent', m: 80 }
      ],
      pick: 'Spacious apartment, Al-Nasr'
    }
  };
  Object.keys(APP.ar).forEach(function (k) { if (typeof APP.ar[k] === 'string') { T.ar[k] = APP.ar[k]; T.en[k] = APP.en[k]; } });
  var NAVI = ['<path d="M3 10 12 3l9 7v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1Z"/>', '<path d="M14.1 4.6 9.9 3 3 5.6v15.4l6.9-2.6 4.2 1.6L21 17.4V2Z"/><path d="M9.9 3v15.4M14.1 4.6V20"/>', '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 21l1.9-5.4A8 8 0 1 1 21 12Z"/>', '<path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7Z"/>', '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>'];
  var HEART = '<svg viewBox="0 0 24 24"><path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7Z"/></svg>';
  var SPARK = '<svg viewBox="0 0 24 24"><path d="M12 3 9.5 9.5 3 12l6.5 2.5L12 21l2.5-6.5L21 12l-6.5-2.5Z"/></svg>';
  var PINS = [[18, 30, 950, 0], [58, 40, 600, 0], [30, 45, 850, 0], [62, 50, 700, 0], [40, 60, 1450, 0], [24, 68, 750, 0], [64, 66, 4000, 1], [16, 80, 2800, 1]];
  var run = 0, role = 0, roleTimer;
  function wait(ms, id) { return new Promise(function (res, rej) { setTimeout(function () { id === run ? res() : rej('stop'); }, reduce ? Math.min(ms, 400) : ms); }); }
  function countTo(el, to, ms) {
    var t0 = performance.now();
    (function f(now) { var p = Math.min((now - t0) / ms, 1), v = Math.round(to * (1 - Math.pow(1 - p, 3))); el.textContent = v + '%'; el.parentNode.style.setProperty('--m', v); if (p < 1) requestAnimationFrame(f); })(t0);
  }
  function chips(arr, on) { return arr.map(function (c, i) { return '<span' + (i === on ? ' class="on"' : '') + '>' + c + '</span>'; }).join(''); }
  function acard(x, k, opt) {
    var a = APP[L()];
    return '<div class="a-card' + (opt && opt.hi ? ' hi' : '') + '" style="--k:' + k + '"><img src="assets/img/' + x.img + '.jpg" alt="">' +
      '<span class="hrt">' + HEART + '</span>' + (opt && opt.ai ? '<span class="ai">' + SPARK + '</span>' : '<span class="tg">' + x.tg + '</span>') +
      '<div class="bd"><b>' + x.t + '</b><small>' + x.l + '</small><span class="pr">' + x.p + '<i>' + a.mo + '</i></span></div></div>';
  }
  function view(v) {
    $$('.ps').forEach(function (s) { s.classList.toggle('on', s.dataset.v === v); });
    var idx = { home: 0, results: 0, map: 1, add: 4 }[v];
    $$('#appNav span').forEach(function (s, i) { s.classList.toggle('on', i === idx); });
  }
  function setRole(i) {
    role = i;
    $$('.rt').forEach(function (b, k) { b.classList.toggle('on', k === i); b.setAttribute('aria-selected', k === i); b.tabIndex = k === i ? 0 : -1; });
    $$('.rt .rp').forEach(function (r) { r.style.animation = 'none'; void r.offsetWidth; r.style.animation = ''; });
    restartDemo();
  }
  function restartDemo() {
    var id = ++run, a = APP[L()];
    $('#appNav').innerHTML = a.nav.map(function (n, i) { return '<span>' + ico(NAVI[i]) + n + '</span>'; }).join('');
    $('#fltA').classList.remove('on'); $('#fltB').classList.remove('on');
    (role === 0 ? seekDemo : ownDemo)(id).catch(function () {});
    clearInterval(roleTimer);
    if (!reduce) roleTimer = setInterval(function () { if (!$('#roles').classList.contains('paused')) setRole((role + 1) % 2); }, 16000);
  }
  function seekDemo(id) {
    var a = APP[L()];
    $('#homeTypes').innerHTML = chips(a.types, 0);
    $('#homeAreas').innerHTML = chips(a.areas, 0);
    $('#homeFeat').innerHTML = acard(a.items[0], 0) + acard(a.items[1], 1);
    $('#mapChips').innerHTML = chips(a.types.slice(1), -1);
    $('#resChips').innerHTML = chips(a.res, 1);
    $('#mapPick').classList.remove('on');
    view('home');
    var hs = $('#homeSearch'); hs.classList.remove('tap');
    return wait(1400, id)
      .then(function () { $$('#homeTypes span').forEach(function (s, i) { s.classList.toggle('on', i === 1); }); return wait(700, id); })
      .then(function () { $$('#homeAreas span').forEach(function (s, i) { s.classList.toggle('on', i === 2); }); return wait(700, id); })
      .then(function () { hs.classList.add('tap'); return wait(450, id); })
      .then(function () {
        view('results'); $('#resGrid').innerHTML = ''; $('#resCount').textContent = ''; var tp = $('#typed'); tp.textContent = '';
        var p = wait(300, id);
        Array.from(a.q).forEach(function (ch) { p = p.then(function () { return wait(55, id).then(function () { tp.textContent += ch; }); }); });
        return p;
      })
      .then(function () {
        $('#resCount').textContent = '11' + a.count;
        $('#resGrid').innerHTML = a.items.map(function (x, k) { return acard(x, k, { ai: true, hi: k === 0 }); }).join('');
        $('#fltB').classList.add('on'); countTo($('#matchV'), a.items[0].m, 900);
        return wait(1300, id);
      })
      .then(function () { var h = $('#resGrid .hrt'); if (h) h.classList.add('on'); $('#fltA').classList.add('on'); return wait(1500, id); })
      .then(function () { var b = $('#mapBtn'); b.classList.add('tap'); return wait(220, id).then(function () { b.classList.remove('tap'); }); })
      .then(function () {
        view('map');
        $('#mapPins').querySelectorAll('.pin').forEach(function (n) { n.remove(); });
        PINS.forEach(function (pn, k) {
          var e = document.createElement('span'); e.className = 'pin'; e.style.cssText = 'inset-inline-start:' + pn[0] + '%;top:' + pn[1] + '%;--k:' + k;
          e.textContent = pn[3] ? a.sale + '$' + pn[2].toLocaleString('en') : '$' + pn[2].toLocaleString('en') + a.mo;
          $('#mapPins').appendChild(e);
        });
        return wait(1300, id);
      })
      .then(function () {
        var p = $$('#mapPins .pin')[2]; if (p) p.classList.add('on');
        var pk = $('#mapPick'); pk.innerHTML = '<span>' + a.pick + '</span><em>$850' + a.mo + '</em>'; pk.classList.add('on');
        return wait(2600, id);
      })
      .then(function () { return seekDemo(id); });
  }
  function ownDemo(id) {
    var tr = T[L()], f = $('#addForm'), done = $('#addDone');
    view('add'); done.classList.remove('on');
    f.innerHTML = tr.form.map(function (x) { return '<div class="ff"><small>' + x[0] + '</small><b></b></div>'; }).join('') +
      '<div class="ff"><small>' + tr.photos + '</small><div class="ff-photos"><img src="assets/img/ph-apt.jpg" alt=""><img src="assets/img/th-apt.jpg" alt=""><img src="assets/img/ph-damaged.jpg" alt=""></div></div><div class="ff-btn">' + tr.publish + '</div>';
    var fields = $$('.ff', f), p = wait(400, id);
    tr.form.forEach(function (x, k) {
      p = p.then(function () {
        fields.forEach(function (n) { n.classList.remove('act'); }); fields[k].classList.add('act');
        var b = $('b', fields[k]), q = Promise.resolve();
        Array.from(x[1]).forEach(function (ch) { q = q.then(function () { return wait(45, id).then(function () { b.textContent += ch; }); }); });
        return q;
      });
    });
    return p.then(function () { fields.forEach(function (n) { n.classList.remove('act'); }); fields[3].classList.add('act'); return wait(200, id); })
      .then(function () { $$('.ff-photos img', f).forEach(function (im, k) { setTimeout(function () { im.classList.add('in'); }, k * 180); }); return wait(900, id); })
      .then(function () { fields[3].classList.remove('act'); var b = $('.ff-btn', f); b.classList.add('press'); return wait(220, id).then(function () { b.classList.remove('press'); }); })
      .then(function () { done.classList.add('on'); $('#fltA').classList.add('on'); return wait(4000, id); })
      .then(function () { return ownDemo(id); });
  }
  $('#roles').addEventListener('click', function (e) { var b = e.target.closest('.rt'); if (b) setRole($$('.rt').indexOf(b)); });
  $('#roles').addEventListener('keydown', function (e) {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    var n = (role + 1) % 2; setRole(n); $$('.rt')[n].focus();
  });
  var device = $('#device');
  device.addEventListener('mouseenter', function () { $('#roles').classList.add('paused'); });
  device.addEventListener('mouseleave', function () { $('#roles').classList.remove('paused'); });
  if (!reduce && !lite && matchMedia('(pointer:fine)').matches) {
    var phone = $('#phone');
    device.addEventListener('pointermove', function (e) {
      var r = device.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      phone.style.setProperty('--ry', (x * 14).toFixed(2) + 'deg'); phone.style.setProperty('--rx', (-y * 10).toFixed(2) + 'deg');
    });
    device.addEventListener('pointerleave', function () { phone.style.setProperty('--ry', '0deg'); phone.style.setProperty('--rx', '0deg'); });
  }

  /* ================= journey track ================= */
  var jNow = -1, jTimer;
  function jGeo() {
    var steps = $('#steps'), track = $('#jtrack'), sts = $$('.st', steps); if (!sts.length) return;
    var vertical = innerWidth <= 980, sr = steps.getBoundingClientRect();
    if (vertical) { track.style.cssText = ''; }
    else {
      var a = sts[0].getBoundingClientRect(), b = sts[sts.length - 1].getBoundingClientRect();
      var c1 = a.left + a.width / 2 - sr.left, c2 = b.left + b.width / 2 - sr.left;
      track.style.left = Math.min(c1, c2) + 'px'; track.style.width = Math.abs(c2 - c1) + 'px';
    }
    jSet(Math.max(jNow, 0), true);
  }
  function jSet(i, silent) {
    var sts = $$('#steps .st'); if (!sts.length) return;
    jNow = i;
    var f = sts.length > 1 ? i / (sts.length - 1) : 0, track = $('#jtrack'), dot = $('.jdot', track);
    track.style.setProperty('--f', f);
    var vertical = innerWidth <= 980;
    if (vertical) {
      var sr = $('#steps').getBoundingClientRect(), r = sts[i].getBoundingClientRect();
      dot.style.transform = 'translateY(' + (r.top - sr.top + 30) + 'px)';
      track.style.setProperty('--f', (r.top - sr.top + 30) / Math.max(sr.height, 1));
    } else {
      var w = track.offsetWidth * f * (d.dir === 'rtl' ? -1 : 1);
      dot.style.transform = 'translateX(' + w + 'px)';
    }
    sts.forEach(function (s, k) { s.classList.toggle('done', k <= i); s.classList.toggle('now', k === i); });
  }
  function jGo() { clearInterval(jTimer); if (reduce) { jSet(3); return; } jTimer = setInterval(function () { jSet((jNow + 1) % 4); }, 2000); }
  addEventListener('resize', function () { clearTimeout(jGeo.t); jGeo.t = setTimeout(jGeo, 150); });

  /* ================= gallery ================= */
  var gal = $('#galTrack');
  for (var gi = 1; gi <= 10; gi++) { var fg = document.createElement('figure'); fg.innerHTML = '<img src="assets/img/post-' + gi + '.jpg" width="1080" height="1350" loading="lazy" decoding="async" alt="">'; gal.appendChild(fg); }
  function slide(n) { var w = $('figure', gal).offsetWidth + 18; gal.scrollBy({ left: n * (d.dir === 'rtl' ? -1 : 1) * w, behavior: reduce ? 'auto' : 'smooth' }); }
  $('#gNext').addEventListener('click', function () { slide(1); });
  $('#gPrev').addEventListener('click', function () { slide(-1); });
  gal.addEventListener('scroll', function () {
    var max = gal.scrollWidth - gal.clientWidth, p = max > 0 ? Math.abs(gal.scrollLeft) / max : 0, bar = $('#gBar');
    bar.style.setProperty('--gx', (p * (bar.parentNode.offsetWidth - bar.offsetWidth) * (d.dir === 'rtl' ? -1 : 1)) + 'px');
  }, { passive: true });
  /* mouse drag: pointer capture (never loses the mouse), snap off while dragging, a little momentum, then snap back on */
  (function () {
    var down = false, moved = false, sx = 0, sl = 0, lx = 0, lt = 0, vx = 0, pid = null, snapT;
    gal.addEventListener('dragstart', function (e) { e.preventDefault(); });
    gal.addEventListener('pointerdown', function (e) {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      down = true; moved = false; sx = lx = e.clientX; sl = gal.scrollLeft; lt = performance.now(); vx = 0; pid = e.pointerId;
      clearTimeout(snapT);
      e.preventDefault();
    });
    gal.addEventListener('pointermove', function (e) {
      if (!down) return;
      var dx = e.clientX - sx;
      if (!moved && Math.abs(dx) > 4) { moved = true; gal.classList.add('drag'); try { gal.setPointerCapture(pid); } catch (err) {} }
      if (!moved) return;
      gal.scrollLeft = sl - dx;
      var now = performance.now(); vx = (e.clientX - lx) / Math.max(now - lt, 8); lx = e.clientX; lt = now;
    });
    function end() {
      if (!down) return; down = false;
      try { gal.releasePointerCapture(pid); } catch (err) {}
      if (!moved) return;
      if (!reduce && Math.abs(vx) > .2) gal.scrollBy({ left: -vx * 260, behavior: 'smooth' });
      snapT = setTimeout(function () { gal.classList.remove('drag'); }, 380);
    }
    gal.addEventListener('pointerup', end);
    gal.addEventListener('pointercancel', end);
    gal.addEventListener('lostpointercapture', end);
    gal.addEventListener('click', function (e) { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
  })();

  /* ================= header: indicator, progress, to top ================= */
  var hdr = $('#hdr'), links = $('#links'), ind = $('#ind'), navA = $$('#links > a'), active = null;
  function moveInd(a) {
    if (!a || innerWidth <= 980) { ind.style.opacity = 0; return; }
    var lr = links.getBoundingClientRect(), r = a.getBoundingClientRect();
    ind.style.width = r.width + 'px'; ind.style.transform = 'translateX(' + (r.left - lr.left) + 'px)'; ind.style.opacity = 1;
  }
  navA.forEach(function (a) { a.addEventListener('mouseenter', function () { moveInd(a); }); a.addEventListener('focus', function () { moveInd(a); }); });
  links.addEventListener('mouseleave', function () { moveInd(active); });
  var burger = $('#burger');
  function closeMenu() { hdr.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); }
  burger.addEventListener('click', function () { var o = hdr.classList.toggle('open'); burger.setAttribute('aria-expanded', o); });
  $$('#links a').forEach(function (a) { a.addEventListener('click', closeMenu); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMenu(); });
  document.addEventListener('click', function (e) { if (hdr.classList.contains('open') && !hdr.contains(e.target)) closeMenu(); });
  var prog = $('#prog'), totop = $('#totop');
  function onScroll() {
    var max = document.documentElement.scrollHeight - innerHeight, p = Math.min(scrollY / Math.max(max, 1), 1);
    hdr.classList.toggle('scrolled', scrollY > 20);
    prog.style.setProperty('--p', p.toFixed(4)); totop.style.setProperty('--p', p.toFixed(4));
    totop.classList.toggle('show', scrollY > 600);
    if (scrollY < 300 && active) { active = null; navA.forEach(function (a) { a.classList.remove('act'); }); moveInd(null); }
  }
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  totop.addEventListener('click', function () { scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }); $('.brand').focus({ preventScroll: true }); });
  addEventListener('resize', function () { moveInd(active); });

  /* ================= observers ================= */
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { threshold: .12, rootMargin: '0px 0px -40px 0px' });
    $$('.rv').forEach(function (n) { io.observe(n); });
    /* logo story: plays on view, replays on re-entry, on the button, or on hover of a stage */
    var stTimers = [], replayBtn = $('#replay');
    function drawOne(svg, delay) {
      stTimers.push(setTimeout(function () { svg.classList.remove('go'); void svg.parentNode.offsetWidth; svg.classList.add('go'); }, delay));
    }
    function playStages() {
      stTimers.forEach(clearTimeout); stTimers = [];
      replayBtn.classList.remove('show');
      var svgs = $$('#stages .ewan-logo.draw');
      svgs.forEach(function (s) { s.classList.remove('go'); });
      svgs.forEach(function (s, i) { drawOne(s, 60 + i * 450); });
      stTimers.push(setTimeout(function () { replayBtn.classList.add('show'); }, 60 + (svgs.length - 1) * 450 + 2400));
    }
    var stIn = false;
    new IntersectionObserver(function (es) {
      if (es[0].isIntersecting && !stIn) { stIn = true; playStages(); }
      else if (!es[0].isIntersecting) stIn = false;
    }, { threshold: .35 }).observe($('#stages'));
    replayBtn.addEventListener('click', playStages);
    $$('#stages .sg').forEach(function (sg) {
      sg.addEventListener('mouseenter', function () {
        var svg = $('.ewan-logo.draw', sg);
        if (svg && svg.classList.contains('go') && replayBtn.classList.contains('show')) drawOne(svg, 0);
      });
    });
    new IntersectionObserver(function (es) { es[0].isIntersecting ? jGo() : clearInterval(jTimer); }, { threshold: .3 }).observe($('#journey'));
    var secObs = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        active = $('#links a[href="#' + e.target.id + '"]');
        navA.forEach(function (a) { a.classList.toggle('act', a === active); });
        moveInd(active);
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    ['why', 'features', 'journey', 'types', 'faq'].forEach(function (id) { secObs.observe(document.getElementById(id)); });
  } else {
    $$('.rv').forEach(function (n) { n.classList.add('in'); });
  }

  /* ================= "try smart search" (interactive, built from the EWAN Figma onboarding + results screens) ================= */
  var TRY = {
    ar: {
      'try.lead': 'جرّب البحث الذكي بنفسك: اختار احتياجاتك، وشوف كيف إيوان بيلاقيلك السكن المناسب.',
      'try.go': 'اعرض النتائج', 'try.own': 'عندك سكن للإيجار؟ أضفه على إيوان', 'try.hint': 'الشاشة بتتحدث مع كل اختيار ✨',
      steps: [
        { t: 'نوع السكن', d: 'شو نوع السكن اللي بتدوّر عليه؟' },
        { t: 'الميزانية وحجم الأسرة', d: 'كم ميزانيتك الشهرية، وكم فرد بالعيلة؟' },
        { t: 'المنطقة والخدمات', d: 'وين بدك تسكن، وشو الخدمات الضرورية؟' }
      ],
      types: [['🏢', 'شقة', 'وحدة سكنية مستقلة'], ['🚐', 'كرفان', 'جاهز للسكن'], ['⛺', 'خيمة', 'سكن مؤقت'], ['🏚️', 'بيت متضرر', 'قيد الإصلاح']],
      budgets: ['أقل من $200', '$200 – $500', '$500 – $1000', 'أكثر من $1000'],
      fam: ['1–2', '3–4', '5+'], famL: 'عدد أفراد الأسرة',
      areas: ['غزة', 'جباليا', 'دير البلح', 'خان يونس', 'المواصي'],
      svcs: [['⚡', 'كهرباء'], ['💧', 'مي'], ['📶', 'إنترنت']], svcL: 'الخدمات الضرورية',
      hi: 'مرحباً بك في إيوان', sub: 'أخبرنا عن احتياجاتك لنجد لك الأفضل', stepOf: function (n) { return 'الخطوة ' + n + ' من 3'; },
      next: 'التالي', start: 'ابدأ البحث الذكي', skip: 'تصفح بدون بحث ذكي',
      resT: 'نتائج البحث الذكي', found: function (n) { return n + ' نتائج مناسبة'; }, map: 'عرض الخريطة', mo: '/شهر', back: 'رجوع',
      tapPin: 'اضغط على أي علامة لعرض التفاصيل', match: 'توافق',
      L: [
        ['شقة فاخرة في دير البلح', 'دير البلح · وسط المدينة'], ['شقة مريحة في غزة', 'غزة · حي الرمال'], ['كرفان مجهز في خان يونس', 'خان يونس · المنطقة الغربية'],
        ['كرفان عائلي في المواصي', 'المواصي · قرب البحر'], ['خيمة عائلية في المواصي', 'المواصي · مخيم منظم'], ['خيمة في دير البلح', 'دير البلح · البركة'],
        ['بيت متضرر جزئياً في جباليا', 'جباليا · وسط البلد'], ['شقة في خان يونس', 'خان يونس · الكتيبة'], ['بيت متضرر في غزة', 'غزة · الشجاعية']
      ]
    },
    en: {
      'try.lead': 'Try the smart search yourself: pick what you need and see how Ewan finds the right home for you.',
      'try.go': 'Show results', 'try.own': 'Have a place for rent? List it on Ewan', 'try.hint': 'The screen updates with every choice ✨',
      steps: [
        { t: 'Housing type', d: 'What kind of place are you looking for?' },
        { t: 'Budget & family size', d: 'What’s your monthly budget, and how many people?' },
        { t: 'Area & services', d: 'Where do you want to live, and what do you need?' }
      ],
      types: [['🏢', 'Apartment', 'A self-contained unit'], ['🚐', 'Caravan', 'Move-in ready'], ['⛺', 'Tent', 'Temporary housing'], ['🏚️', 'Damaged house', 'Under repair']],
      budgets: ['Under $200', '$200 – $500', '$500 – $1000', 'Over $1000'],
      fam: ['1–2', '3–4', '5+'], famL: 'Family size',
      areas: ['Gaza', 'Jabalia', 'Deir al-Balah', 'Khan Younis', 'Al-Mawasi'],
      svcs: [['⚡', 'Power'], ['💧', 'Water'], ['📶', 'Internet']], svcL: 'Essential services',
      hi: 'Welcome to Ewan', sub: 'Tell us what you need so we find the best fit', stepOf: function (n) { return 'Step ' + n + ' of 3'; },
      next: 'Next', start: 'Start smart search', skip: 'Browse without smart search',
      resT: 'Smart search results', found: function (n) { return n + ' good matches'; }, map: 'Show map', mo: '/mo', back: 'Back',
      tapPin: 'Tap any pin to see details', match: 'match',
      L: [
        ['Luxury apartment, Deir al-Balah', 'Deir al-Balah · Center'], ['Cozy apartment, Gaza', 'Gaza · Al-Rimal'], ['Equipped caravan, Khan Younis', 'Khan Younis · West'],
        ['Family caravan, Al-Mawasi', 'Al-Mawasi · Near the sea'], ['Family tent, Al-Mawasi', 'Al-Mawasi · Organized camp'], ['Tent, Deir al-Balah', 'Deir al-Balah · Al-Baraka'],
        ['Partly damaged house, Jabalia', 'Jabalia · Town center'], ['Apartment, Khan Younis', 'Khan Younis · Al-Katiba'], ['Damaged house, Gaza', 'Gaza · Al-Shujaiya']
      ]
    }
  };
  Object.keys(TRY.ar).forEach(function (k) { if (typeof TRY.ar[k] === 'string') { T.ar[k] = TRY.ar[k]; T.en[k] = TRY.en[k]; } });
  /* listing data: [type, area, price, services(bitmask e=1,w=2,i=4), image, pin x, pin y] */
  var TL = [[0, 2, 1450, 7, 'ph-apt', 40, 58], [0, 0, 950, 7, 'th-apt', 30, 24], [1, 3, 350, 3, 'ph-caravan', 60, 70], [1, 4, 275, 1, 'th-caravan', 22, 80],
    [2, 4, 120, 2, 'ph-tent', 16, 72], [2, 2, 90, 0, 'th-tent', 52, 52], [3, 1, 200, 3, 'ph-damaged', 58, 18], [0, 3, 600, 7, 'th-apt', 66, 64], [3, 0, 300, 1, 'th-house', 36, 32]];
  var BUD = [[0, 200], [200, 500], [500, 1000], [1000, 99999]];
  var ts = { type: 0, bud: 2, fam: 1, area: 2, svc: 3, view: 0, fav: {}, pin: -1 };
  function tq() { return TRY[L()]; }
  function score(x) {
    var s = 52;
    if (x[0] === ts.type) s += 24;
    if (x[1] === ts.area) s += 12; else if (Math.abs(x[1] - ts.area) === 1) s += 5;
    var b = BUD[ts.bud]; if (x[2] >= b[0] && x[2] <= b[1]) s += 8; else if (x[2] < b[0]) s += 4;
    var need = ts.svc, have = x[3] & need, cnt = 0, tot = 0;
    for (var k = 0; k < 3; k++) { if (need & (1 << k)) { tot++; if (have & (1 << k)) cnt++; } }
    s += tot ? Math.round(4 * cnt / tot) : 4;
    return Math.min(s, 98);
  }
  function results() {
    return TL.map(function (x, i) { return { i: i, x: x, m: score(x) }; }).sort(function (a, b) { return b.m - a.m; });
  }
  function optBtn(cls, on, html, data) { return '<button type="button" class="' + cls + (on ? ' on' : '') + '" aria-pressed="' + on + '" ' + data + '>' + html + '</button>'; }
  function renderSteps() {
    var q = tq(), box = $('#trySteps'), h = '';
    q.steps.forEach(function (st, k) {
      var opts = '';
      if (k === 0) opts = q.types.map(function (t, i) { return optBtn('topt', ts.type === i, '<i>' + t[0] + '</i>' + t[1], 'data-k="type" data-v="' + i + '"'); }).join('');
      if (k === 1) opts = q.budgets.map(function (t, i) { return optBtn('topt', ts.bud === i, t, 'data-k="bud" data-v="' + i + '"'); }).join('') +
        '<span class="tsub">' + q.famL + '</span>' + q.fam.map(function (t, i) { return optBtn('topt sm', ts.fam === i, t, 'data-k="fam" data-v="' + i + '"'); }).join('');
      if (k === 2) opts = q.areas.map(function (t, i) { return optBtn('topt', ts.area === i, t, 'data-k="area" data-v="' + i + '"'); }).join('') +
        '<span class="tsub">' + q.svcL + '</span>' + q.svcs.map(function (t, i) { return optBtn('topt sm', !!(ts.svc & (1 << i)), '<i>' + t[0] + '</i>' + t[1], 'data-k="svc" data-v="' + i + '"'); }).join('');
      h += '<div class="tstep' + (ts.view === k ? ' act' : '') + '" data-step="' + k + '"><span class="tnum">0' + (k + 1) + '</span><div class="tbody"><h3>' + st.t + '</h3><p>' + st.d + '</p><div class="topts">' + opts + '</div></div></div>';
    });
    box.innerHTML = h;
  }
  function tile(cls, on, inner, data) { return '<button type="button" class="' + cls + (on ? ' on' : '') + '" tabindex="-1" ' + data + '>' + inner + '</button>'; }
  function renderScreen(preview) {
    var q = tq(), scr = $('#tryScr'), v = preview != null ? preview : ts.view, h = '';
    if (v < 3) {
      var body = '';
      if (v === 0) body = '<div class="q-tiles">' + q.types.map(function (t, i) { return tile('q-tile', ts.type === i, '<em>' + t[0] + '</em><b>' + t[1] + '</b><small>' + t[2] + '</small>', 'data-k="type" data-v="' + i + '"'); }).join('') + '</div>';
      if (v === 1) body = '<div class="q-grid">' + q.budgets.map(function (t, i) { return tile('q-chip', ts.bud === i, t, 'data-k="bud" data-v="' + i + '"'); }).join('') + '</div>' +
        '<b class="q-lab">' + q.famL + '</b><div class="q-row">' + q.fam.map(function (t, i) { return tile('q-num', ts.fam === i, t, 'data-k="fam" data-v="' + i + '"'); }).join('') + '</div>';
      if (v === 2) body = '<div class="q-wrap">' + q.areas.map(function (t, i) { return tile('q-pill', ts.area === i, t, 'data-k="area" data-v="' + i + '"'); }).join('') + '</div>' +
        '<b class="q-lab">' + q.svcL + '</b><div class="q-row">' + q.svcs.map(function (t, i) { return tile('q-svc', !!(ts.svc & (1 << i)), '<em>' + t[0] + '</em>' + t[1], 'data-k="svc" data-v="' + i + '"'); }).join('') + '</div>';
      h = '<div class="tps' + (preview != null ? ' peek' : '') + '"><div class="q-hd"><span class="q-logo"><span class="logo-mount" data-variant="icon"></span></span><div><b>' + q.hi + '</b><small>' + q.sub + '</small></div></div>' +
        '<div class="q-prog"><i class="' + (v >= 0 ? 'on' : '') + '"></i><i class="' + (v >= 1 ? 'on' : '') + '"></i><i class="' + (v >= 2 ? 'on' : '') + '"></i></div><small class="q-of">' + q.stepOf(v + 1) + '</small>' +
        '<h4 class="q-t">' + q.steps[v].t + '</h4><p class="q-d">' + q.steps[v].d + '</p><div class="q-body">' + body + '</div>' +
        '<button type="button" class="q-next" data-go="' + (v < 2 ? v + 1 : 3) + '" tabindex="-1">' + (v < 2 ? q.next : '✨ ' + q.start) + '</button><small class="q-skip">' + q.skip + '</small></div>';
    } else if (v === 3) {
      var r = results(), top = r.slice(0, 4), n = r.filter(function (o) { return o.m >= 70; }).length || 4;
      h = '<div class="tps"><div class="r-hd"><button type="button" class="a-ic r-back" data-go="0" tabindex="-1" aria-label="' + q.back + '"><svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg></button><div><b>' + q.resT + '</b><small>' + q.found(n) + '</small></div></div>' +
        '<div class="r-sum"><span>' + q.types[ts.type][0] + ' ' + q.types[ts.type][1] + '</span><span>' + q.budgets[ts.bud] + '</span><span>📍 ' + q.areas[ts.area] + '</span></div>' +
        '<div class="r-bar"><small>' + q.found(n) + '</small><button type="button" class="a-mapbtn" data-go="4" tabindex="-1"><svg viewBox="0 0 24 24"><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>' + q.map + '</button></div>' +
        '<div class="a-grid">' + top.map(function (o, k) {
          return '<div class="a-card' + (k === 0 ? ' hi' : '') + '" style="--k:' + k + '"><img src="assets/img/' + o.x[4] + '.jpg" alt=""><button type="button" class="hrt' + (ts.fav[o.i] ? ' on' : '') + '" data-fav="' + o.i + '" tabindex="-1">' + HEART + '</button>' +
            '<span class="mt"><b data-m="' + o.m + '">0%</b></span><div class="bd"><b>' + q.L[o.i][0] + '</b><small>' + q.L[o.i][1] + '</small><span class="pr">$' + o.x[2].toLocaleString('en') + '<i>' + q.mo + '</i></span></div></div>';
        }).join('') + '</div></div>';
    } else {
      var rr = results().slice(0, 6);
      h = '<div class="tps tps-map"><div class="a-map"><i class="sea"></i><i class="rd r1"></i><i class="rd r2"></i><i class="rd r3"></i>' +
        rr.map(function (o, k) { return '<button type="button" class="pin' + (ts.pin === o.i ? ' on' : '') + '" data-pin="' + o.i + '" tabindex="-1" style="inset-inline-start:' + o.x[5] + '%;top:' + o.x[6] + '%;--k:' + k + '">$' + o.x[2].toLocaleString('en') + '</button>'; }).join('') +
        '</div><div class="m-top"><button type="button" class="a-ic r-back" data-go="3" tabindex="-1" aria-label="' + q.back + '"><svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg></button><span class="m-tag">' + q.types[ts.type][0] + ' ' + q.types[ts.type][1] + ' · ' + q.areas[ts.area] + '</span></div>' +
        '<div class="a-sheet"><i class="grab"></i><small>' + q.tapPin + '</small>' + (ts.pin >= 0 ? '<div class="a-pick on"><span>' + q.L[ts.pin][0] + '</span><em>' + score(TL[ts.pin]) + '% ' + q.match + '</em></div>' : '') + '</div></div>';
    }
    scr.innerHTML = h;
    $$('.logo-mount', scr).forEach(mount);
    $$('.mt b', scr).forEach(function (b) { countTo(b, +b.dataset.m, 800); });
  }
  var TRY_X = {
    ar: { tip: 'اختار وشوف النتيجة تتغير قدامك', tabs: ['النوع', 'الميزانية', 'المنطقة'],
      strip: [['🔍', 'بحث ذكي'], ['🎚️', 'فلاتر دقيقة'], ['🗺️', 'عرض على الخريطة'], ['✨', 'نسبة توافق'], ['❤️', 'المفضلة'], ['➕', 'أضف سكنك']] },
    en: { tip: 'Pick an option and watch the results change', tabs: ['Type', 'Budget', 'Area'],
      strip: [['🔍', 'Smart search'], ['🎚️', 'Precise filters'], ['🗺️', 'Map view'], ['✨', 'Match score'], ['❤️', 'Favorites'], ['➕', 'List your place']] }
  };
  T.ar['try.tip'] = TRY_X.ar.tip; T.en['try.tip'] = TRY_X.en.tip;
  var touched = false;
  function renderExtras() {
    var x = TRY_X[L()];
    $('#tryTabs').innerHTML = x.tabs.map(function (t, i) {
      var on = (ts.view < 3 ? ts.view : -1) === i;
      return '<button type="button" role="tab" class="ttab' + (on ? ' on' : '') + '" aria-selected="' + on + '" data-step="' + i + '"><b>0' + (i + 1) + '</b>' + t + '</button>';
    }).join('');
    $('#fstrip').innerHTML = x.strip.map(function (s) { return '<li><span aria-hidden="true">' + s[0] + '</span>' + s[1] + '</li>'; }).join('');
    $('#tryTip').textContent = ''; $('#tryTip').innerHTML = '<span class="tip-hand" aria-hidden="true">👆</span><span>' + x.tip + '</span>';
    $('#try').classList.toggle('touched', touched);
  }
  function renderTry() { renderSteps(); renderScreen(); renderExtras(); }
  $('#tryTabs').addEventListener('click', function (e) {
    var b = e.target.closest('.ttab'); if (!b) return;
    touched = true; ts.view = +b.dataset.step; ts.pin = -1; renderTry();
  });
  ['#trySteps', '#tryScr', '#tryGo'].forEach(function (id) {
    $(id).addEventListener('click', function () { if (!touched) { touched = true; $('#try').classList.add('touched'); } }, true);
  });
  function setOpt(k, v) {
    if (k === 'svc') ts.svc ^= (1 << v); else ts[k] = v;
    /* while results are open, a change updates them live; otherwise the phone jumps to that question */
    if (ts.view < 3) ts.view = { type: 0, bud: 1, fam: 1, area: 2, svc: 2 }[k];
    else if (ts.view === 4) ts.pin = results()[0].i;
    if (ts.view !== 4) ts.pin = -1;
    renderTry();
  }
  $('#trySteps').addEventListener('click', function (e) { var b = e.target.closest('.topt'); if (b) setOpt(b.dataset.k, +b.dataset.v); });
  $('#trySteps').addEventListener('mouseover', function (e) {
    var st = e.target.closest('.tstep'); if (!st) return;
    var k = +st.dataset.step;
    if (ts.view < 3 && k !== ts.view) { ts.view = k; renderTry(); }
  });
  $('#tryScr').addEventListener('click', function (e) {
    var t = e.target.closest('[data-k],[data-go],[data-fav],[data-pin]'); if (!t) return;
    if (t.dataset.k) { setOpt(t.dataset.k, +t.dataset.v); return; }
    if (t.dataset.fav) { var i = +t.dataset.fav; ts.fav[i] = !ts.fav[i]; t.classList.toggle('on', ts.fav[i]); return; }
    if (t.dataset.pin) { ts.pin = +t.dataset.pin; renderScreen(); return; }
    ts.view = +t.dataset.go; if (ts.view === 4) ts.pin = results()[0].i; renderTry();
  });
  $('#tryGo').addEventListener('click', function () {
    ts.view = 3; renderTry();
    if (innerWidth <= 980) $('#tryPhone').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' }); $('#tryPhone').classList.remove('pulse'); void $('#tryPhone').offsetWidth; $('#tryPhone').classList.add('pulse'); });

  /* ================= intro ================= */
  var intro = $('#intro'), seen = null;
  try { seen = sessionStorage.getItem('ewan-intro'); } catch (e) {}
  applyLang(L(), true);
  if (!reduce && !seen) {
    intro.classList.add('on'); d.classList.add('paused-intro');
    requestAnimationFrame(function () { $('.ewan-logo', intro).classList.add('go'); });
    var finish = function () {
      intro.classList.add('out'); d.classList.remove('paused-intro');
      setTimeout(function () { intro.remove(); }, 700);
      try { sessionStorage.setItem('ewan-intro', '1'); } catch (e) {}
    };
    var it = setTimeout(finish, 2900);
    intro.addEventListener('click', function () { clearTimeout(it); finish(); });
  } else { intro.remove(); }
})();
