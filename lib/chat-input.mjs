const REPHRASE = {
  en: "Oops! 😅 I didn't quite catch that. Could you say it another way?",
  hi: 'मैं ठीक से समझ नहीं पाया 😅 क्या आप इसे किसी और तरीके से लिख सकते हैं?',
  hinglish: 'Oops! 😅 Yeh samajh nahi aaya. Ek baar doosre tareeke se likhoge?',
};

const UNAVAILABLE = {
  en: "I can't reach Gemini right now. Could you try again in a bit?",
  hi: 'अभी Gemini से कनेक्ट नहीं हो पा रहा है। थोड़ी देर में फिर कोशिश करेंगे?',
  hinglish: 'Abhi Gemini se connect nahi ho paa raha. Thodi der mein phir try karoge?',
};

export function getLanguage(text) {
  if (/\p{Script=Devanagari}/u.test(text)) return 'hi';
  if (/\b(kya|kaise|kaisa|namaste|shukriya|dhanyawad|bhai|yaar|btao|batao|chahiye|kitna|kitne|kahan|hoga|kharcha|karta|kaam|aap|tum|mujhe|haan|nahi|hai|hain|karo|karna|banwana)\b/i.test(text)) return 'hinglish';
  return 'en';
}

export function isUnintelligible(text) {
  const normalized = text.normalize('NFKC').trim();
  // Keep names, short replies, emojis, numbers, and non-Latin text for the model.
  if (!normalized || /[\p{Extended_Pictographic}\p{Regional_Indicator}\u20e3\p{N}]/u.test(normalized)) return false;
  if (/^(?:\?{1,2}|\.{1,3}|…)$/u.test(normalized)) return false;
  if ([...normalized].some((char) => /\p{L}/u.test(char) && !/\p{Script=Latin}/u.test(char))) return false;
  const words = normalized.toLowerCase().match(/\p{L}+/gu) || [];
  if (!words.length) return true;
  return words.every((word) =>
    /^(.)\1{3,}$/u.test(word) ||
    /^(?:(?:asdf|qwer|zxcv|jkl|hjkl|uiop))+$/.test(word) ||
    ['qwertyuiop', 'asdfghjkl', 'zxcvbnm'].some((row) => word.length >= 5 && row.includes(word)) ||
    (/^[a-z]{9,}$/.test(word) && /[bcdfghjklmnpqrstvwxz]{6}/.test(word) && (word.match(/[aeiouy]/g) || []).length <= 2)
  );
}

export function clarification(text) {
  return { reply: REPHRASE[getLanguage(text)], mode: 'clarification', suggestions: [], suggestedLinks: [] };
}

export function connectionReply(message) {
  return UNAVAILABLE[getLanguage(message)];
}
