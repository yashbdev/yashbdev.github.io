import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { getLanguage, portfolioFallback } from '../chat-fallback.js';

const knowledge = JSON.parse(readFileSync(new URL('../portfolio-knowledge.json', import.meta.url), 'utf8'));
const ask = (question) => portfolioFallback(question, knowledge)?.reply ?? '';

test('a project name never triggers another rule', () => {
  assert.match(ask('Tell me about Macro Tech Titan'), /^Macro Tech Titan \(MTT\) is an all-in-one/);
  assert.match(ask('What is MTT?'), /^Macro Tech Titan/);
  assert.match(ask('What tools were used in Macro Tech Titan?'), /doesn't list the tools/);
});

test('experience questions get an experience answer', () => {
  for (const question of ['How much experience in video editing?', 'experience with branding?', 'How many years of experience does Yash have?']) {
    assert.match(ask(question), /5\+ years of professional experience/, question);
    assert.match(ask(question), /SachTech Solution Pvt\. Ltd\./, question);
  }
  assert.match(ask('How experienced is Yash with Figma?'), /Figma.*doesn’t give years per tool/);
  assert.match(ask('design and development experience?'), /5\+ years of professional experience are in design/);
});

test('contact questions get contact details, even when they name a project or service', () => {
  for (const question of ['Can I contact Yash about a logo design project?', 'I want a logo for my brand, how do I reach him?',
    'Can I hire Yash to build an app like VIONIX?', 'Is Yash available for freelance?']) {
    assert.match(ask(question), /yashbhardwaj\.hq@gmail\.com/, question);
  }
  assert.match(ask('what is his phone number'), /\+91 93507 08106/);
  assert.doesNotMatch(ask('Is VIONIX available?'), /@gmail/);
});

test('service questions are not answered with a project description', () => {
  assert.match(ask('Does Yash do logo design?'), /^Yes, graphic design is one of/);
  assert.match(ask('I need a video editor'), /^Yes, video editing is one of/);
  assert.equal(portfolioFallback('Does Yash do therapy?', knowledge), null);
});

test('every named project is answered, in the order asked', () => {
  const reply = ask('Compare QuestBoard, VIONIX, Therapy and CHRONOVILLE');
  const parts = reply.split('\n\n');
  assert.equal(parts.length, 4);
  ['QuestBoard', 'VIONIX', 'THERAPY', 'CHRONOVILLE'].forEach((name, i) => assert.ok(parts[i].startsWith(name), parts[i]));
  const tools = ask('Which tools were used in CHRONOVILLE and HelpElla?').split('\n\n');
  assert.match(tools[0], /Three\.js/);
  assert.match(tools[1], /doesn't list the tools used for HelpElla/);
});

test('every project in the knowledge file is recognised by name', () => {
  for (const { name } of knowledge.projects) assert.notEqual(ask(`Tell me about ${name}`), '', name);
});

test('small typing mistakes in project names are understood', () => {
  assert.match(ask('vionx app kya hai'), /^VIONIX/);
  assert.match(ask('What is chronovile?'), /^CHRONOVILLE/);
  assert.match(ask('What can the dashboard do?'), /^(?!QuestBoard)/);
});

test('project status is accurate and never a phase count', () => {
  for (const question of ['What is CHRONOVILLE?', 'Is the CHRONOVILLE demo live?', 'How many phases of CHRONOVILLE are complete?',
    'chronoville ka status kya hai', 'क्या CHRONOVILLE लाइव है?']) {
    assert.match(ask(question), /Under Active Development/, question);
    assert.match(ask(question), /yashbdev\.github\.io\/chronoville\//, question);
    assert.doesNotMatch(ask(question), /\d+\s*(?:of|\/)\s*12|phases? complete|\d+ ?%/i, question);
  }
  assert.match(ask('Is VIONIX released on the Play Store?'), /Not publicly released/);
  assert.match(ask('What features does VIONIX have?'), /Not yet implemented: AI Video Generation, Live Video Understanding/);
  assert.match(ask('What features does CHRONOVILLE have?'), /some of these may be unfinished/i);
});

test('backup answers describe the playable videos and the skills still being learned', () => {
  for (const question of ['Tell me about the video editing project', 'video editing project ke baare mein batao']) {
    assert.match(ask(question), /selected works/, question);
    assert.doesNotMatch(ask(question), /no playable|nahi hai/i, question);
  }
  for (const question of ['Do you know HTML?', 'Does Yash know CSS?', 'JavaScript skills?']) {
    assert.match(ask(question), /still learning HTML, CSS and JavaScript/, question);
  }
});

test('every way of asking to watch videos mentions all ten, in the same language', () => {
  for (const [question, expected] of [
    ['Are there videos I can watch?', /selected works/], ['Show me your reels', /selected works/],
    ['Can I see his YouTube videos?', /selected works/], ['Do you edit videos?', /selected works/],
    ['koi video dikha sakte ho?', /selected works hain/], ['reels dekhne hain', /selected works hain/],
    ['video editing karte ho kya?', /selected works hain/],
    ['क्या कोई वीडियो देख सकते हैं?', /चुनिंदा काम/], ['रील्स दिखाइए', /चुनिंदा काम/],
  ]) assert.match(ask(question), expected, question);
  assert.match(ask('Show me all projects'), /selected works/);
});

test('the reply language follows the question', () => {
  for (const question of ['Who is he and what does he do?', 'I need to contact him', 'Show me the main work', 'Do you make logos?']) {
    assert.equal(getLanguage(question), 'en', question);
  }
  for (const question of ['unka experience batao', 'logo design ka kaam dekhna tha', 'contact kese karu, email do yaar', 'kaunse tools use karte hain']) {
    assert.equal(getLanguage(question), 'hinglish', question);
  }
  assert.equal(getLanguage('उनका अनुभव कितना है?'), 'hi');
});
