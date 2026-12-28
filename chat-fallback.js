export function getLanguage(text) {
  if (/\p{Script=Devanagari}/u.test(text)) return 'hi';
  if (/\b(kya|kaise|kaisa|namaste|shukriya|bhai|yaar|btao|batao|chahiye|kitna|kitne|kahan|kaha|hoga|kharcha|karta|karte|kaam|aap|tum|mujhe|haan|nahi|hai|hain|karo|karna|banwana)\b/i.test(text)) return 'hinglish';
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

export function portfolioFallback(question, knowledge, notice) {
  const q = question.normalize('NFKC').toLowerCase();
  const lang = getLanguage(q);
  const { owner, contact, tools, projects } = knowledge;
  const text = (en, hi, hinglish) => lang === 'hi' ? hi : lang === 'hinglish' ? hinglish : en;
  let fact;
  let suggestedLinks = [];

  if (/\b(pric(?:e|ing)|salary|education|degree|certificati(?:on|ons)|tuition|fees|charge)\b|शिक्षा|सैलरी|कीमत/.test(q)) return null;

  if (/\b(?:resume|résumé|cv)\b|रिज़्यूमे|सीवी/.test(q)) {
    fact = text(`The current résumé is available from Get Resume for preview and download: ${contact.resumeUrl}`,
      `Get Resume से बायोडाटा देख या डाउनलोड कर सकते हैं: ${contact.resumeUrl}`,
      `Get Resume se résumé preview ya download kar sakte ho: ${contact.resumeUrl}`);
  } else if (/\b(?:how many|number of|kitne)\b.*\bprojects?\b|कितने.*प्रोजेक्ट/.test(q)) {
    fact = text(`Yash has completed approximately ${owner.approximateCompletedProjects} projects.`, `यश ने लगभग ${owner.approximateCompletedProjects} प्रोजेक्ट पूरे किए हैं।`, `Yash ne lagbhag ${owner.approximateCompletedProjects} projects complete kiye hain.`);
  } else if (/\b(phone|mobile number|call number)\b|फ़ोन|फोन/.test(q)) {
    fact = text(`Yash’s phone number is ${contact.phone}.`, `यश का फ़ोन नंबर ${contact.phone} है।`, `Yash ka phone number ${contact.phone} hai.`);
  } else if (/\b(coding|developer|development|programming|react|vibe)\b|कोडिंग|डेवलपमेंट/.test(q)) {
    const experience = owner.professionalDesignExperience.split(' ')[0];
    fact = text(owner.developmentExperience,
      `यश HTML, CSS, JavaScript और React से responsive interfaces बनाते हैं और AI-assisted development सीख रहे हैं। ${experience} साल का पेशेवर अनुभव डिज़ाइन में है।`,
      `Yash HTML, CSS, JavaScript aur React se responsive interfaces banate hain aur AI-assisted development seekh rahe hain. ${experience} saal ka professional experience design mein hai.`);
  } else if (/\b(experi[ae]nce|experience[sd]?|years of design)\b|अनुभव|एक्सपीरियंस/.test(q)) {
    if (/\b(figma|photoshop|adobe|illustrator|editing|motion)\b/.test(q)) return null;
    const experience = owner.professionalDesignExperience.split(' ')[0];
    fact = text(`Yash has ${owner.professionalDesignExperience} of professional design experience.`,
      `यश के पास पेशेवर डिज़ाइन में ${experience} साल का अनुभव है।`,
      `Yash ke paas professional design mein ${experience} saal ka experience hai.`);
  } else if (/\b(where\b.*\bwork|employer|company|sachtech|kab se|kah[ae]n?\b.*\bkaam)\b|कहाँ.*काम|कंपनी/.test(q)) {
    const { company, start } = owner.employment;
    fact = text(`Yash has worked at ${company} since ${start}.`,
      `यश ${start} से ${company} में काम कर रहे हैं।`,
      `Yash ${start} se ${company} mein kaam kar rahe hain.`);
  } else if (/\b(software|tools|which apps)\b|सॉफ्टवेयर|टूल/.test(q)) {
    fact = text(`His portfolio lists ${tools.join(', ')}.`, `पोर्टफोलियो में ये टूल हैं: ${tools.join(', ')}।`,
      `Unke portfolio mein ye tools listed hain: ${tools.join(', ')}.`);
    suggestedLinks = ['tools'];
  } else if (/\bskills?\b|कौशल/.test(q)) {
    fact = text(`Yash’s professional focus is ${owner.role}. ${owner.developmentExperience}`,
      `यश की पेशेवर भूमिका: ${owner.role}। वे AI-assisted web development सीख रहे हैं।`,
      `Yash ka professional focus hai ${owner.role}. Abhi AI-assisted web development seekh rahe hain.`);
    suggestedLinks = ['skills'];
  } else if (/\b(hir(?:e|ing)|availability|email|phone|contact|reach yash|connect with yash)\b|संपर्क/.test(q)) {
    fact = text(`You can email Yash at ${contact.email} to discuss an opportunity and confirm his availability.`,
      `आप ${contact.email} पर यश से अवसर और उनकी उपलब्धता के बारे में पूछ सकते हैं।`,
      `Opportunity aur availability confirm karne ke liye Yash ko ${contact.email} par email karo.`);
    suggestedLinks = ['send-message'];
  } else if (/\b(projects|case studies|portfolio|e[ -]?commerce|therapy|apex agency|fyle\s*my\s*style)\b|प्रोजेक्ट/.test(q)) {
    const compactQuestion = q.replace(/\s+/g, '');
    const project = projects.find(({ caseStudyUrl, name }) =>
      caseStudyUrl && compactQuestion.includes(name.toLowerCase().replace(/\s+/g, '')));
    if (project) {
      fact = `${project.name}: ${project.description} ${project.caseStudyUrl}`;
    } else if (/\be[ -]?commerce\b/.test(q)) {
      const store = projects.find(({ name }) => name === 'FyleMyStyle');
      fact = text(`Yash’s e-commerce design case study is ${store.name}. ${store.description}`,
        `यश का ई-कॉमर्स डिज़ाइन केस स्टडी ${store.name} है।`, `Yash ka e-commerce design case study ${store.name} hai.`);
    } else {
      const titles = projects.filter(item => item.caseStudyUrl).map(item => item.name).join(', ');
      fact = text(`His featured case studies include ${titles}.`, `उनके प्रमुख केस स्टडी हैं: ${titles}।`,
        `Unke featured case studies hain: ${titles}.`);
    }
    suggestedLinks = ['explore-work'];
  } else if (/\b(who is yash|about yash|yash kaun)\b|यश कौन/.test(q)) {
    fact = `${owner.name} — ${owner.role}.`;
  }

  if (!fact) return null;
  const label = text('From the portfolio:', 'पोर्टफोलियो की जानकारी:', 'Portfolio ki jaankari:');
  return { mode: 'fallback', reply: `${notice}\n\n${label} ${fact}`, suggestions: [], suggestedLinks };
}
