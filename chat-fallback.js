// Romanised Hindi words that are not also everyday English words.
const HINGLISH = /\b(?:kya|kyu|kyun|kaise|kaisa|kaisi|kab|kahan|kaha|kaun|kaunsa|kaunsi|konsa|kitna|kitne|kitni|namaste|shukriya|bhai|yaar|aap|apka|apna|apne|tum|mujhe|mera|mere|meri|hume|humko|unka|unki|unke|uska|uski|uske|iska|iske|inka|yeh|woh|ko|ke|ki|ka|se|mein|hai|hain|tha|hoon|hoga|haan|nahi|nahin|koi|kuch|aur|lekin|liye|baare|wala|wali|wale|abhi|sirf|saath|sath|theek|thik|accha|acha|paise|kharcha|kaam|chahiye|karo|karna|karta|karte|karti|kiya|kiye|banaya|banaye|banwana|banata|banate|milega|milegi|sakta|sakte|sakti|sakun|bata|batao|btao|batado|bataiye|dikha|dikhao|dikhaiye|dekh|dekhna|dekhne|chahta|chahti)\b/i;

export function getLanguage(text) {
  if (/\p{Script=Devanagari}/u.test(text)) return 'hi';
  if (HINGLISH.test(text)) return 'hinglish';
  return 'en';
}

export function retryAfterSeconds(value, now = Date.now()) {
  if (value == null || !String(value).trim()) return 0;
  const text = String(value).trim();
  const seconds = /^\d+(?:\.\d+)?s?$/i.test(text)
    ? Number.parseFloat(text)
    : (Date.parse(text) - now) / 1000;
  return Number.isFinite(seconds) && seconds > 0 ? Math.ceil(seconds) : 0;
}

export function rateLimitMessage(message, seconds) {
  const language = getLanguage(message);
  const amount = seconds > 3600 ? Math.ceil(seconds / 3600) : seconds > 60 ? Math.ceil(seconds / 60) : Math.ceil(seconds);
  const unit = seconds > 3600 ? ['hour', 'ghante', 'घंटे'] : seconds > 60 ? ['minute', 'minute', 'मिनट'] : ['second', 'second', 'सेकंड'];
  if (language === 'hi') return `अभी AI चैट की सीमा पूरी हो गई है। लगभग ${amount} ${unit[2]} बाद फिर कोशिश करें।`;
  if (language === 'hinglish') return `Abhi AI chat ki limit poori ho gayi hai. Lagbhag ${amount} ${unit[1]} baad phir try karo.`;
  return `AI chat has reached a usage limit. Please try again in about ${amount} ${unit[0]}${amount === 1 ? '' : 's'}.`;
}

// The videos shown are selected works, so no total is ever stated.
const VIDEO_WORK = {
  en: 'The videos on this portfolio are selected works. Yash has edited all the videos published on the YouTube channels and Instagram profiles linked to them.\n\nSee more work:\nBharat Capital Club: https://www.youtube.com/@BharatCapitalClub\nFutureStack: https://www.youtube.com/@futurestackacademy\nSolario Tech: https://www.instagram.com/solariotechglobal/\nBharat Capital Club Official: https://www.instagram.com/bccofficial26/',
  hi: 'इस पोर्टफोलियो के वीडियो चुनिंदा काम हैं। इनसे जुड़े YouTube चैनलों और Instagram प्रोफ़ाइलों पर प्रकाशित सभी वीडियो यश ने एडिट किए हैं।\n\nऔर काम यहाँ देखें:\nBharat Capital Club: https://www.youtube.com/@BharatCapitalClub\nFutureStack: https://www.youtube.com/@futurestackacademy\nSolario Tech: https://www.instagram.com/solariotechglobal/\nBharat Capital Club Official: https://www.instagram.com/bccofficial26/',
  hinglish: 'Is portfolio ke videos selected works hain. Inse jude YouTube channels aur Instagram profiles par publish hue saare videos Yash ne edit kiye hain.\n\nAur kaam yahan dekhein:\nBharat Capital Club: https://www.youtube.com/@BharatCapitalClub\nFutureStack: https://www.youtube.com/@futurestackacademy\nSolario Tech: https://www.instagram.com/solariotechglobal/\nBharat Capital Club Official: https://www.instagram.com/bccofficial26/',
};

const PROJECT_SUMMARIES = {
  vionix: {
    en: 'VIONIX is an AI personal assistant mobile app for Android and iOS, currently in active development and testing (not publicly released yet). Implemented features include chat, live voice, image generation, vision, OCR, device commands, reminders, and memory; AI Video Generation and Live Video Understanding are planned and not yet implemented.',
    hi: 'VIONIX Android और iOS के लिए एक AI पर्सनल असिस्टेंट मोबाइल ऐप है, जो अभी सक्रिय विकास और टेस्टिंग में है (अभी पब्लिक रिलीज़ नहीं हुआ है)। इसमें चैट, लाइव वॉइस, इमेज जनरेशन, विज़न, OCR, डिवाइस कमांड, रिमाइंडर और मेमोरी शामिल हैं; AI Video Generation और Live Video Understanding अभी planned हैं।',
    hinglish: 'VIONIX Android aur iOS ke liye AI personal assistant mobile app hai, jo abhi active development aur testing mein hai (abhi publicly released nahi hai). Chat, live voice, image generation, vision, OCR, device commands, reminders aur memory implemented hain; AI Video Generation aur Live Video Understanding abhi planned hain.',
  },
  chronoville: {
    en: 'CHRONOVILLE is an interactive 3D AI life simulator for the web, set in a virtual city of AI-powered residents. Project status: Under Active Development, so some described features may be unfinished. Live demo: https://yashbdev.github.io/chronoville/',
    hi: 'CHRONOVILLE एक इंटरैक्टिव 3D AI लाइफ सिम्युलेटर वेब ऐप है, जिसमें AI निवासियों वाला एक वर्चुअल शहर है। प्रोजेक्ट स्टेटस: Under Active Development, इसलिए कुछ फ़ीचर अभी अधूरे हो सकते हैं। लाइव डेमो: https://yashbdev.github.io/chronoville/',
    hinglish: 'CHRONOVILLE ek interactive 3D AI life simulator web app hai, jisme AI residents wala virtual city hai. Project status: Under Active Development, isliye kuch features abhi unfinished ho sakte hain. Live demo: https://yashbdev.github.io/chronoville/',
  },
  therapy: {
    en: 'THERAPY is a dark-mode wellness app UI/UX case study in Figma featuring a health dashboard, Stress Response & Coping check-in, and Body Impact Explorer.',
    hi: 'THERAPY Figma में बना एक डार्क-मोड वेलनेस ऐप UI/UX केस स्टडी है, जिसमें हेल्थ डैशबोर्ड, स्ट्रेस चेक-इन और Body Impact Explorer हैं।',
    hinglish: 'THERAPY Figma mein bana dark-mode wellness app UI/UX case study hai, jisme health dashboard, stress check-in aur Body Impact Explorer hain.',
  },
  'apex-agency': {
    en: 'APEX Agency is a black-and-gold mobile UI/UX case study in Figma for sales performance tracking, market breakdowns, team chat navigation, and leaderboards (figures are illustrative).',
    hi: 'APEX Agency Figma में बना ब्लैक-एंड-गोल्ड मोबाइल UI/UX केस स्टडी है, जिसमें सेल्स परफ़ॉर्मेंस, मार्केट ब्रेकडाउन और लीडरबोर्ड शामिल हैं।',
    hinglish: 'APEX Agency Figma mein bana black-and-gold mobile UI/UX case study hai, jisme performance dashboard, market breakdown aur leaderboard hain.',
  },
  'fyle-my-style': {
    en: 'FyleMyStyle is a black-and-gold fashion and e-commerce web UI/UX case study in Figma with a landing page, curated Shop hub, and category directory.',
    hi: 'FyleMyStyle Figma में बना फ़ैशन और ई-कॉमर्स वेब UI/UX केस स्टडी है, जिसमें लैंडिंग पेज, शॉप हब और कैटेगरी डायरेक्टरी हैं।',
    hinglish: 'FyleMyStyle Figma mein bana fashion aur e-commerce web UI/UX case study hai, jisme landing page, Shop hub aur categories directory hain.',
  },
  helpella: {
    en: 'HelpElla is a two-sided healthcare and caregiving UI/UX case study connecting families with independent caregivers across scheduling, care pods, and escrow payouts.',
    hi: 'HelpElla एक केयरगिविंग UI/UX केस स्टडी है जो परिवारों को स्वतंत्र केयरगिवर्स से जोड़ती है।',
    hinglish: 'HelpElla ek two-sided caregiving UI/UX case study hai jo families ko independent caregivers se jodti hai.',
  },
  motopacker: {
    en: 'MotoPacker is a motorcycle trip-packing UI/UX case study covering custom gear lists, weight and volume calculation, and community loadouts.',
    hi: 'MotoPacker मोटरसाइकिल ट्रिप पैकिंग का UI/UX केस स्टडी है, जिसमें गियर लिस्ट, वज़न और वॉल्यूम कैलकुलेशन शामिल हैं।',
    hinglish: 'MotoPacker motorcycle packing app ka UI/UX case study hai jisme gear lists, weight aur volume calculation hain.',
  },
  free420: {
    en: 'Free420 is a lifestyle membership and loyalty UI/UX case study organizing member rewards, monthly points, limited drops, and Golden Ticket benefits.',
    hi: 'Free420 एक मेंबरशिप और लॉयल्टी प्लेटफॉर्म UI/UX केस स्टडी है, जिसमें रिवॉर्ड्स, पॉइंट्स और एक्सक्लूसिव ड्रॉप्स शामिल हैं।',
    hinglish: 'Free420 ek membership aur loyalty UI/UX case study hai jisme rewards, points aur limited drops organized hain.',
  },
  'verde-springs': {
    en: 'Verde Springs is a minimal e-commerce UI/UX case study for premium glass-bottled water and delivery.',
    hi: 'Verde Springs प्रीमियम ग्लास-बॉटल्ड वॉटर और डिलीवरी के लिए एक मिनिमल ई-कॉमर्स UI/UX केस स्टडी है।',
    hinglish: 'Verde Springs premium glass-bottled water aur delivery ke liye minimal e-commerce UI/UX case study hai.',
  },
  questboard: {
    en: 'QuestBoard is a community task marketplace UI/UX case study connecting task posters with local talent for everyday jobs.',
    hi: 'QuestBoard एक कम्युनिटी टास्क मार्केटप्लेस UI/UX केस स्टडी है जो लोगों को लोकल टैलेंट से जोड़ता है।',
    hinglish: 'QuestBoard ek community task marketplace UI/UX case study hai jo local talent ko everyday tasks se jodta hai.',
  },
  'macro-tech-titan': {
    en: 'Macro Tech Titan (MTT) is an all-in-one mobile utility UI/UX case study organizing 15 tools across measurement, utilities, navigation, wellness, and AI.',
    hi: 'Macro Tech Titan (MTT) एक ऑल-इन-वन मोबाइल यूटिलिटी UI/UX केस स्टडी है, जिसमें 15 फ़ीचर 5 श्रेणियों में व्यवस्थित हैं।',
    hinglish: 'Macro Tech Titan (MTT) ek all-in-one utility app UI/UX case study hai jisme 15 features 5 categories mein organized hain.',
  },
  'logo-design': {
    en: 'Logo & Brand Identity showcases STYLISTIC, TravelMedVault, PrimePet Looks, and TROPHY QR with concept sketches and conceptual branding mockups.',
    hi: 'Logo & Brand Identity में STYLISTIC, TravelMedVault, PrimePet Looks और TROPHY QR के स्केच और कॉन्सेप्ट मॉकअप शामिल हैं।',
    hinglish: 'Logo & Brand Identity mein STYLISTIC, TravelMedVault, PrimePet Looks aur TROPHY QR ke sketches aur conceptual mockups hain.',
  },
  'video-editing': {
    en: `Video Editing & Motion Graphics: ${VIDEO_WORK.en}`,
    hi: `Video Editing & Motion Graphics: ${VIDEO_WORK.hi}`,
    hinglish: `Video Editing & Motion Graphics: ${VIDEO_WORK.hinglish}`,
  },
  'design-development': {
    en: 'Design & Development Workspace highlights how Yash combines 5+ years of design experience with newer AI-assisted web development skills.',
    hi: 'Design & Development Workspace दिखाता है कि यश 5+ साल के डिज़ाइन अनुभव को AI-assisted web development के साथ कैसे जोड़ते हैं।',
    hinglish: 'Design & Development Workspace dikhata hai ki Yash 5+ saal ke design experience ko AI-assisted web development ke saath kaise combine karte hain.',
  },
};

// Added to every answer about an unfinished project that does not already say so.
const STATUS_NOTES = {
  vionix: {
    en: 'VIONIX is in active development and testing and is not publicly released yet.',
    hi: 'VIONIX अभी सक्रिय विकास और टेस्टिंग में है और पब्लिक रिलीज़ नहीं हुआ है।',
    hinglish: 'VIONIX abhi active development aur testing mein hai aur publicly released nahi hai.',
  },
  chronoville: {
    en: 'CHRONOVILLE is under active development, and a public live demo is available.',
    hi: 'CHRONOVILLE अभी सक्रिय विकास में है और इसका लाइव डेमो पब्लिक है।',
    hinglish: 'CHRONOVILLE abhi active development mein hai aur iska live demo publicly available hai.',
  },
};

// Names that can only mean the project.
const PROJECT_NAMES = {
  vionix: /\bvionix\b/g,
  chronoville: /\bchrono\s?ville\b/g,
  'apex-agency': /\bapex(?:\s*agency)?\b/g,
  'fyle-my-style': /\bfyle\s*my\s*style\b/g,
  helpella: /\bhelp\s*ella\b/g,
  motopacker: /\bmoto\s*packer\b/g,
  free420: /\bfree\s*420\b/g,
  'verde-springs': /\bverde\s*springs?\b/g,
  questboard: /\bquest\s*board\b/g,
  'macro-tech-titan': /\b(?:macro\s*tech\s*titan(?:\s*\(?mtt\)?)?|mtt)\b/g,
  'logo-design': /\b(?:stylistic|travel\s*med\s*vault|prime\s*pet(?:\s*looks)?|trophy\s*qr)\b/g,
};

// Names that are also everyday words or services, so the rest of the question decides.
const SHARED_NAMES = {
  therapy: /\btherapy\b/g,
  'logo-design': /\b(?:logos?(?:\s*(?:&|and)\s*brand(?:ing)?(?:\s*identity)?|\s*designs?)?|brand(?:ing|\s*identity))\b/g,
  'video-editing': /\b(?:videos?\s*edit(?:ing|s|or)?(?:\s*(?:&|and)\s*motion(?:\s*graphics)?)?|motion\s*graphics|videos?|reels?|youtube(?:\s*(?:videos?|shorts))?|shorts)\b|वीडियो|रील(?:्स)?/g,
  'design-development': /\bdesign\s*(?:&|and)\s*dev(?:elopment)?(?:\s*workspace)?\b/g,
};

const SERVICE_SKILLS = { 'logo-design': 'Graphic Design', 'video-editing': 'Video Editing' };

const CONTACT = /\b(?:hir(?:e|ed|ing)|availab(?:le|ility)|e-?mail|mail|contact|reach|get in touch|connect with|message|freelance|(?:call|phone|talk to|speak (?:to|with)|work with|collaborate with) (?:yash|him|you)|phone|mobile number|sampark)\b|संपर्क|ईमेल|फ़ोन|फोन/;
const EXPERIENCE = /\b(?:experi[ae]nced?|experiences|years|kitne saal|anubhav)\b|अनुभव|एक्सपीरियंस|कितने साल/;
const TOOLS = /\b(?:tools?|softwares?|tech(?:nolog(?:y|ies))?|tech\s*stack|stack|framework|built (?:with|using|in)|made (?:with|using|in)|which apps|programming languages?)\b|टूल|सॉफ्टवेयर/;
const ROLE = /\b(?:roles?|responsib\w+|who (?:made|built|created|designed|developed|did|worked)|kisne)\b|भूमिका|किसने/;
const STATUS = /\b(?:status|releas\w*|launch\w*|live|demo|download|install|play\s*store|app\s*store|finished|complete[d]?|ready|progress|done|phases?|percent(?:age)?|out yet|link|url|available)\b|रिलीज़|रिलीज|लॉन्च|डाउनलोड|पूरा/;
const FEATURES = /\b(?:features?|functions?|functionality|capabilit\w+|what (?:can|does) .* do)\b|फ़ीचर|फीचर/;
const SERVICE = /\b(?:do|does|can|could|offers?|provides?|makes?|creates?|know|good at|skills?|services?|karta|karte|banata|banate|banwana|need|want|looking for)\b/;
const WORK = /\b(?:projects?|case stud(?:y|ies)|works?|portfolio|samples?|examples?|show|see|page|app|dikhao|about|tell|what is|what's)\b|प्रोजेक्ट|दिखा/;

function getSlug(project) {
  return project.caseStudyUrl?.split('/').filter(Boolean).at(-1) || '';
}

function editDistance(a, b) {
  let row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i += 1) {
    const next = [i];
    for (let j = 1; j <= b.length; j += 1) {
      next[j] = Math.min(next[j - 1] + 1, row[j] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    row = next;
  }
  return row[b.length];
}

/** Correct small typing mistakes in the distinctive one-word project names. */
function fixProjectTypos(q) {
  const names = ['vionix', 'chronoville', 'helpella', 'motopacker', 'questboard', 'fylemystyle'];
  return q.replace(/[a-z]{5,14}/g, (word) => names.find((name) =>
    word[0] === name[0] && editDistance(word, name) <= (name.length > 8 ? 2 : 1)) || word);
}

/** Every project named in the question, in the order asked, plus the question without those names. */
function findProjects(q, projects, namePatterns) {
  const hits = [];
  let rest = q;
  for (const [slug, pattern] of Object.entries(namePatterns)) {
    const index = q.search(new RegExp(pattern.source));
    if (index < 0) continue;
    const project = projects.find((item) => getSlug(item) === slug);
    if (project) hits.push({ project, slug, index });
    // Blank out with the same length, so positions in the question stay valid.
    rest = rest.replace(pattern, (name) => ' '.repeat(name.length));
  }
  return { hits: hits.sort((a, b) => a.index - b.index), rest };
}

function describeProject({ project, slug }, aspect, lang, translate) {
  const { name } = project;
  const note = STATUS_NOTES[slug]?.[lang];
  const text = (...replies) => [translate(...replies), note].filter(Boolean).join(' ');
  if (aspect === 'tools') {
    if (!project.tools?.length) {
      return text(`The portfolio doesn't list the tools used for ${name}.`,
        `पोर्टफोलियो में ${name} के टूल्स नहीं बताए गए हैं।`,
        `Portfolio mein ${name} ke tools listed nahi hain.`);
    }
    const list = project.tools.join(', ');
    return text(`${name} uses ${list}.`, `${name} में ${list} का उपयोग हुआ है।`, `${name} mein ${list} use hua hai.`);
  }
  if (aspect === 'role') {
    return text(`Yash’s role on ${name}: ${project.role}.`, `${name} में यश की भूमिका: ${project.role}।`,
      `${name} mein Yash ka role: ${project.role}.`);
  }
  // Statuses are written in English; the Hindi and Hinglish summaries carry the same facts.
  if (aspect === 'status' && lang === 'en') return `${name} — ${project.status}`;
  if (aspect === 'features') {
    const built = project.implementedFeatures?.join(', ');
    const upcoming = project.upcomingFeatures?.map((item) => item.replace(/\s*\(.*\)$/, '')).join(', ');
    if (built) {
      return text(`${name} features implemented so far: ${built}. Not yet implemented: ${upcoming}.`,
        `${name} में अभी तक बने फ़ीचर: ${built}। अभी नहीं बने: ${upcoming}।`,
        `${name} mein ab tak implemented: ${built}. Abhi implemented nahi: ${upcoming}.`);
    }
    if (project.describedFeatures) {
      const described = project.describedFeatures.join(', ');
      return text(`${name} is being built around: ${described}. Some of these may be unfinished.`,
        `${name} इन फ़ीचर पर बन रहा है: ${described}। इनमें से कुछ अभी अधूरे हो सकते हैं।`,
        `${name} in features par ban raha hai: ${described}. Inme se kuch abhi unfinished ho sakte hain.`);
    }
    return `${name}: ${project.description}`;
  }
  return PROJECT_SUMMARIES[slug]?.[lang] || PROJECT_SUMMARIES[slug]?.en || `${name}: ${project.description}`;
}

function projectAspect(rest) {
  if (TOOLS.test(rest)) return 'tools';
  if (ROLE.test(rest)) return 'role';
  if (FEATURES.test(rest)) return 'features';
  if (STATUS.test(rest)) return 'status';
  return 'summary';
}

export function portfolioFallback(question, knowledge) {
  const q = fixProjectTypos(question.normalize('NFKC').toLowerCase());
  const lang = getLanguage(q);
  const { owner, contact, skills, tools, projects } = knowledge;
  const text = (en, hi, hinglish) => lang === 'hi' ? hi : lang === 'hinglish' ? hinglish : en;
  const answer = (reply, ...suggestedLinks) => ({ mode: 'fallback', reply, suggestions: [], suggestedLinks });
  const years = owner.professionalDesignExperience.split(' ')[0];
  const { company, start } = owner.employment;

  if (/\b(pric(?:e|es|ing)|salary|education|degree|certificati(?:on|ons)|tuition|fees?|charges?)\b|शिक्षा|सैलरी|कीमत/.test(q)) {
    return null;
  }

  const named = findProjects(q, projects, PROJECT_NAMES);
  const shared = findProjects(named.rest, projects, SHARED_NAMES);
  // Later checks never see project names, so "Macro Tech Titan" is not a question about tech.
  const topic = named.hits.length ? named.rest : q;
  const isAvailabilityOfProject = named.hits.length > 0 && !/\b(?:yash|him|hire|hiring|contact|e-?mail|phone)\b/.test(topic);

  if (/\b(?:resume|résumé|cv)\b|रिज़्यूमे|सीवी/.test(topic)) {
    return answer(text(
      'You can preview or download Yash’s current résumé using the Get Resume button at the top of the portfolio.',
      'पोर्टफोलियो के ऊपर Get Resume बटन से आप यश का वर्तमान रिज़्यूमे देख या डाउनलोड कर सकते हैं।',
      'Portfolio ke top par Get Resume button se aap Yash ka current résumé preview ya download kar sakte ho.'));
  }

  if (CONTACT.test(topic) && !isAvailabilityOfProject) {
    const wantsPhone = /\b(?:phone|mobile number|call)\b|फ़ोन|फोन/.test(topic);
    const wantsEmail = /\be?-?mail\b|ईमेल/.test(topic);
    if (wantsPhone && !wantsEmail) {
      return answer(text(`Yash’s phone number is ${contact.phone}.`, `यश का फ़ोन नंबर ${contact.phone} है।`,
        `Yash ka phone number ${contact.phone} hai.`));
    }
    if (wantsPhone) {
      return answer(text(`You can reach Yash at ${contact.email} or ${contact.phone}.`,
        `आप यश से ${contact.email} या ${contact.phone} पर संपर्क कर सकते हैं।`,
        `Aap Yash se ${contact.email} ya ${contact.phone} par contact kar sakte ho.`), 'send-message');
    }
    return answer(text(
      `You can email Yash at ${contact.email} to discuss your project or opportunity and confirm his availability.`,
      `अपने प्रोजेक्ट या अवसर और यश की उपलब्धता के बारे में बात करने के लिए ${contact.email} पर ईमेल करें।`,
      `Apne project ya opportunity aur availability ke liye Yash ko ${contact.email} par email karo.`), 'send-message');
  }

  // Shared names join the list when the question is clearly about the work, not the service.
  const asksForWork = WORK.test(shared.rest) && !SERVICE.test(shared.rest.replace(/\bwhat does\b/g, ' '));
  const onlyName = !shared.rest.replace(/[^\p{L}\p{N}]+/gu, '');
  const sharedHits = shared.hits.filter(({ slug }) => !named.hits.some((hit) => hit.slug === slug));
  if (named.hits.length || (sharedHits.length && !EXPERIENCE.test(shared.rest) && (asksForWork || onlyName || sharedHits.length > 1))) {
    const hits = [...named.hits, ...sharedHits].sort((a, b) => a.index - b.index);
    const aspect = projectAspect(shared.rest);
    return answer(hits.map((hit) => describeProject(hit, aspect, lang, text)).join('\n\n'), 'explore-work');
  }

  if (/\b(?:how many|number of|kitne)\b.*\bprojects?\b|कितने.*प्रोजेक्ट/.test(q)) {
    const total = owner.approximateCompletedProjects;
    return answer(text(
      `Yash has contributed to approximately ${total} projects across UI/UX, graphic design, and video editing. This portfolio shows ${projects.length} of his works as case studies.`,
      `यश ने लगभग ${total} प्रोजेक्ट्स में योगदान दिया है। इस पोर्टफोलियो में ${projects.length} केस स्टडी हैं।`,
      `Yash ne lagbhag ${total} projects mein kaam kiya hai. Is portfolio mein ${projects.length} case studies hain.`), 'explore-work');
  }

  if (/\b(coding|developer|development|programming|react|javascript|html5?|css3?|vibe)\b|कोडिंग|डेवलपमेंट/.test(q) && !/\bprojects?\b/.test(q)) {
    return answer(text(
      `Yash’s ${owner.professionalDesignExperience} of professional experience are in design. Yash is still learning HTML, CSS and JavaScript, and is expanding into AI-assisted web development and React through hands-on projects still in development, such as VIONIX and CHRONOVILLE.`,
      `यश का ${years} साल का पेशेवर अनुभव डिज़ाइन में है। वे अभी HTML, CSS और JavaScript सीख रहे हैं, और VIONIX व CHRONOVILLE जैसे सक्रिय विकास वाले प्रोजेक्ट्स के ज़रिए AI-assisted development भी।`,
      `Yash ka ${years} saal ka professional experience design mein hai. Woh abhi HTML, CSS aur JavaScript seekh rahe hain, aur VIONIX aur CHRONOVILLE jaise projects (abhi active development mein) se AI-assisted development bhi.`));
  }

  if (EXPERIENCE.test(q)) {
    const software = tools.filter((tool) => q.includes(tool.toLowerCase().replace(/^adobe |^google /, '')));
    if (software.length) {
      const list = software.join(', ');
      return answer(text(
        `${list} is among the tools in Yash’s portfolio. It doesn’t give years per tool; Yash has ${owner.professionalDesignExperience} of professional design experience overall.`,
        `${list} यश के पोर्टफोलियो के टूल्स में है। हर टूल का अलग अनुभव नहीं बताया गया है; कुल पेशेवर डिज़ाइन अनुभव ${years} साल का है।`,
        `${list} Yash ke portfolio tools mein hai. Har tool ka alag experience listed nahi hai; overall design experience ${years} saal ka hai.`));
    }
    return answer(text(
      `Yash has ${owner.professionalDesignExperience} of professional experience across UI/UX design, graphic design, and video editing (${start} – Present at ${company}).`,
      `यश के पास UI/UX डिज़ाइन, ग्राफ़िक डिज़ाइन और वीडियो एडिटिंग में ${years} साल का पेशेवर अनुभव है (${start} से ${company} में)।`,
      `Yash ke paas UI/UX design, graphic design aur video editing mein ${years} saal ka professional experience hai (${start} se ${company} mein).`));
  }

  if (/\b(where\b.*\bwork|employer|company|sach\s?tech|kab se|kah[ae]n?\b.*\bkaam)\b|कहाँ.*काम|कंपनी/.test(q)) {
    return answer(text(`Yash has worked at ${company} since ${start}.`, `यश ${start} से ${company} में काम कर रहे हैं।`,
      `Yash ${start} se ${company} mein kaam kar rahe hain.`));
  }

  // "Where can I see Yash's videos?" asks for the work, not for his home town.
  const wantsToSeeWork = /\b(?:see|watch|view|find|check|try|dekh\w*)\b|देख/.test(q);
  if (!wantsToSeeWork && /\b(?:where\b.*\b(?:yash|he|you)\b|location|based|city|kah[ae]n?\b.*\b(?:rehte|se))\b|कहाँ.*(?:रहते|से)/.test(q)) {
    return answer(text(`Yash is based in ${contact.location}.`, `यश ${contact.location} से हैं।`, `Yash ${contact.location} se hain.`));
  }

  if (TOOLS.test(q)) {
    const area = sharedHits.find(({ project }) => project.tools?.length);
    if (area) return answer(describeProject(area, 'tools', lang, text), 'tools');
    return answer(text(`Yash’s portfolio lists ${tools.join(', ')}.`, `पोर्टफोलियो में ये टूल शामिल हैं: ${tools.join(', ')}।`,
      `Yash ke portfolio mein ye tools listed hain: ${tools.join(', ')}.`), 'tools');
  }

  // Graphic design as a whole, and the kinds of work in its gallery.
  if (/\bgraphic\s*design\w*|\bthumbnails?\b|\bsocial\s*media\s*(?:design|creative|graphic|post)s?\b|\bdesign\s*(?:portfolio|gallery)\b|ग्राफ|थंबनेल/.test(q)) {
    const gallery = 'https://yashbdev.github.io/archive/graphic/gallery/';
    return answer(text(
      `Yes, graphic design is one of Yash’s skills. Selected works in logo design, brand identity, social media design and thumbnail design: ${gallery}`,
      `हाँ, ग्राफ़िक डिज़ाइन यश की स्किल्स में है। लोगो डिज़ाइन, ब्रांड आइडेंटिटी, सोशल मीडिया डिज़ाइन और थंबनेल डिज़ाइन के चुनिंदा काम: ${gallery}`,
      `Haan, graphic design Yash ki skills mein hai. Logo design, brand identity, social media design aur thumbnail design ke selected works: ${gallery}`), 'explore-work');
  }

  // "Does Yash do logo design?" is about the service; the case study is the example.
  const service = sharedHits.map(({ slug, project }) => ({ project, skill: skills.find(({ name }) => name === SERVICE_SKILLS[slug]) }))
    .find(({ skill }) => skill);
  if (service) {
    const { skill, project } = service;
    const videos = getSlug(project) === 'video-editing';
    return answer(text(
      `Yes, ${skill.name.toLowerCase()} is one of Yash’s skills: ${skill.details} ${videos ? VIDEO_WORK.en : `See the ${project.name} case study for examples.`}`,
      `हाँ, ${skill.name} यश की स्किल्स में है। ${videos ? VIDEO_WORK.hi : `उदाहरण के लिए ${project.name} केस स्टडी देखें।`}`,
      `Haan, ${skill.name} Yash ki skills mein hai. ${videos ? VIDEO_WORK.hinglish : `Examples ke liye ${project.name} case study dekho.`}`), 'explore-work');
  }

  if (/\bskills?\b|\bservices?\b|कौशल/.test(q)) {
    return answer(text(
      `Yash specializes in UI/UX design, graphic design, and video editing (${owner.professionalDesignExperience}), and is expanding into AI-assisted development.`,
      `यश UI/UX डिज़ाइन, ग्राफ़िक डिज़ाइन और वीडियो एडिटिंग में माहिर हैं और AI-assisted development सीख रहे हैं।`,
      `Yash UI/UX design, graphic design aur video editing mein experienced hain, aur AI-assisted development seekh rahe hain.`), 'skills');
  }

  if (/\bmobile\s*apps?\b/.test(q)) {
    return answer(text(
      'Mobile app work includes VIONIX (an Android & iOS AI assistant in active development) and UI/UX case studies for Therapy, Apex Agency, MotoPacker, QuestBoard, and Macro Tech Titan (MTT).',
      'मोबाइल ऐप प्रोजेक्ट्स में VIONIX (Android व iOS, सक्रिय विकास) और Therapy, Apex Agency, MotoPacker, QuestBoard व MTT के UI/UX केस स्टडी शामिल हैं।',
      'Mobile app projects mein VIONIX (Android & iOS, active development) aur Therapy, Apex Agency, MotoPacker, QuestBoard aur MTT ke UI/UX case studies shaamil hain.'), 'explore-work');
  }
  if (/\be[ -]?commerce\b/.test(q)) {
    return answer(text(
      'E-commerce UI/UX case studies in the portfolio include FyleMyStyle (fashion & social shopping) and Verde Springs (premium bottled water delivery).',
      'ई-कॉमर्स UI/UX केस स्टडी में FyleMyStyle और Verde Springs शामिल हैं।',
      'E-commerce UI/UX case studies mein FyleMyStyle aur Verde Springs shaamil hain.'), 'explore-work');
  }
  if (/\b(?:ai|development|coding|artificial intelligence)\b/.test(q) && WORK.test(q)) {
    return answer(text(
      'Yash’s AI-assisted development projects are VIONIX (AI personal assistant, in active development and testing), CHRONOVILLE (3D AI life simulator, under active development), and the Design & Development Workspace behind this portfolio website.',
      'यश के AI-assisted development प्रोजेक्ट्स: VIONIX (सक्रिय विकास और टेस्टिंग), CHRONOVILLE (सक्रिय विकास) और Design & Development Workspace।',
      'Yash ke AI-assisted development projects: VIONIX (active development aur testing), CHRONOVILLE (active development) aur Design & Development Workspace.'), 'explore-work');
  }
  if (/\b(projects?|case stud(?:y|ies)|portfolio)\b|प्रोजेक्ट/.test(q)) {
    return answer(text(
      'Yash’s portfolio covers UI/UX case studies (Therapy, Apex Agency, FyleMyStyle, HelpElla, MotoPacker, Free420, Verde Springs, QuestBoard, MTT), Logo & Brand Identity, Video Editing (selected works), the Design & Development Workspace, and two AI-assisted development projects in progress (VIONIX and CHRONOVILLE).',
      'यश के पोर्टफोलियो में 9 UI/UX केस स्टडी, Logo & Brand Identity, Video Editing (selected works), Design & Development Workspace और AI-assisted development प्रोजेक्ट्स (VIONIX व CHRONOVILLE, सक्रिय विकास में) शामिल हैं।',
      'Yash ke portfolio mein 9 UI/UX case studies, Logo & Brand Identity, Video Editing (selected works), Design & Development Workspace aur AI-assisted development projects (VIONIX aur CHRONOVILLE, abhi active development mein) shaamil hain.'), 'explore-work');
  }
  if (/\b(who is yash|about yash|yash kaun)\b|यश कौन/.test(q)) {
    return answer(text(
      `${owner.name} is a multidisciplinary designer (${owner.role}) with ${owner.professionalDesignExperience} of design experience, based in ${contact.location}.`,
      `${owner.name} ${contact.location} से एक मल्टीडिसिप्लिनरी डिज़ाइनर (${owner.role}) हैं।`,
      `${owner.name} ${contact.location} se ek multidisciplinary designer (${owner.role}) hain.`));
  }
  return null;
}
