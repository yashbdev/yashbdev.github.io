import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { portfolioFallback } from '../chat-fallback.js';
import { isUnintelligible } from '../lib/chat-input.mjs';
import { processChatRequest } from '../lib/chat-service.mjs';

const knowledge = JSON.parse(readFileSync(new URL('../portfolio-knowledge.json', import.meta.url), 'utf8'));

test('portfolio-knowledge.json includes all 14 projects with clean links', () => {
  const names = knowledge.projects.map((p) => p.name);
  assert.equal(knowledge.projects.length, 14);
  for (const required of [
    'Therapy', 'Apex Agency', 'FyleMyStyle',
    'HelpElla', 'MotoPacker', 'Free420', 'Verde Springs', 'QuestBoard', 'Macro Tech Titan (MTT)',
    'Logo & Brand Identity', 'Video Editing & Motion Graphics', 'Design & Development Workspace',
    'VIONIX', 'CHRONOVILLE',
  ]) {
    assert.ok(names.includes(required), `Missing project: ${required}`);
  }
  assert.equal(knowledge.contact.email, 'yashbhardwaj.hq@gmail.com');
  assert.ok(!knowledge.contact.instagram.includes('hvrq='));
  assert.ok(!knowledge.contact.linkedin.includes('utm_source='));
  assert.ok(!knowledge.contact.resumeNote.toLowerCase().includes('pending'));
  assert.ok(!JSON.stringify(knowledge).includes('localhost'));
});

test('chat-fallback.js returns short natural VIONIX answer without error prefix', () => {
  const res = portfolioFallback('Tell me about VIONIX', knowledge, 'I cannot reach Gemini right now.');
  assert.equal(res.mode, 'fallback');
  assert.ok(!res.reply.includes('Gemini'));
  assert.ok(!res.reply.includes('From the portfolio:'));
  assert.ok(!res.reply.includes('https://'));
  assert.match(res.reply, /VIONIX/);
  assert.match(res.reply, /Android and iOS/);
  assert.match(res.reply, /AI Video Generation.*not yet implemented/i);
  assert.match(res.reply, /not publicly released/i);
  assert.ok(res.reply.length < 360);
});

test('chat-fallback.js returns short natural CHRONOVILLE answer with its status and no phase count', () => {
  const res = portfolioFallback('Tell me about CHRONOVILLE', knowledge, 'I cannot reach Gemini right now.');
  assert.equal(res.mode, 'fallback');
  assert.ok(!res.reply.includes('Gemini'));
  assert.ok(!res.reply.includes('From the portfolio:'));
  assert.ok(!res.reply.includes('localhost'));
  assert.match(res.reply, /CHRONOVILLE/);
  assert.match(res.reply, /Under Active Development/);
  assert.match(res.reply, /yashbdev\.github\.io\/chronoville\//);
  assert.doesNotMatch(res.reply, /coming soon/i);
  assert.match(res.reply, /may be unfinished/i);
  assert.ok(res.reply.length < 300);
});

test('chat-fallback.js answers combined multi-project queries completely in order', () => {
  const combined = portfolioFallback('Tell me about VIONIX and CHRONOVILLE', knowledge, 'Offline');
  assert.equal(combined.mode, 'fallback');
  assert.ok(!combined.reply.includes('Gemini'));
  assert.match(combined.reply, /VIONIX/);
  assert.match(combined.reply, /CHRONOVILLE/);
  assert.ok(combined.reply.indexOf('VIONIX') < combined.reply.indexOf('CHRONOVILLE'));

  const reverse = portfolioFallback('Compare CHRONOVILLE and VIONIX', knowledge, 'Offline');
  assert.ok(reverse.reply.indexOf('CHRONOVILLE') < reverse.reply.indexOf('VIONIX'));

  const three = portfolioFallback('Tell me about Therapy, Apex Agency, and FyleMyStyle', knowledge, 'Offline');
  assert.match(three.reply, /THERAPY/);
  assert.match(three.reply, /APEX Agency/);
  assert.match(three.reply, /FyleMyStyle/);
});

test('chat-fallback.js answers project-specific tool questions and all 6 newer UI/UX studies', () => {
  const vTools = portfolioFallback('What tools does VIONIX use?', knowledge, 'Offline');
  assert.match(vTools.reply, /Flutter/);
  assert.match(vTools.reply, /PostgreSQL/);

  const hTools = portfolioFallback('What tools were used in HelpElla?', knowledge, 'Offline');
  assert.match(hTools.reply, /doesn't list the tools used for HelpElla/i);

  for (const [query, expected] of [
    ['Tell me about HelpElla', 'HelpElla'],
    ['What is MotoPacker?', 'MotoPacker'],
    ['Show me Free420', 'Free420'],
    ['Tell me about Verde Springs', 'Verde Springs'],
    ['What is QuestBoard?', 'QuestBoard'],
    ['Tell me about MTT', 'Macro Tech Titan (MTT)'],
  ]) {
    const res = portfolioFallback(query, knowledge, 'Offline');
    assert.ok(res, `Expected fallback reply for: ${query}`);
    assert.ok(res.reply.includes(expected), `Expected ${expected} in reply for ${query}`);
    assert.ok(!res.reply.includes('From the portfolio:'));
  }
});

test('chat-fallback.js handles contact, experience, mobile apps, and processChatRequest direct answer', async () => {
  const both = portfolioFallback('What is Yash email and phone?', knowledge, 'Offline');
  assert.match(both.reply, /yashbhardwaj\.hq@gmail\.com/);
  assert.match(both.reply, /\+91 93507 08106/);

  const exp = portfolioFallback('How many years of experience?', knowledge, 'Offline');
  assert.match(exp.reply, /5\+ years/);

  const mob = portfolioFallback('Which projects are a mobile app?', knowledge, 'Offline');
  assert.match(mob.reply, /VIONIX/);
  assert.match(mob.reply, /Therapy/);

  assert.equal(portfolioFallback('What is his salary?', knowledge, 'Offline'), null);
  assert.equal(isUnintelligible('asdfghjkl'), true);
  assert.equal(isUnintelligible('Tell me about VIONIX'), false);

  const svc = await processChatRequest({ body: { message: 'Tell me about VIONIX and CHRONOVILLE' }, ip: 'test', env: {} });
  assert.equal(svc.status, 503);
  assert.equal(svc.payload.mode, 'fallback');
  assert.ok(!svc.payload.reply.includes('From the portfolio:'));
  assert.ok(!svc.payload.reply.includes("I can't reach Gemini"));
  assert.match(svc.payload.reply, /VIONIX/);
  assert.match(svc.payload.reply, /CHRONOVILLE/);
});

test('Gemini is always told to state the VIONIX and CHRONOVILLE status', async (t) => {
  let instructions = '';
  t.mock.method(globalThis, 'fetch', async (_url, options) => {
    instructions = JSON.parse(options.body).systemInstruction.parts[0].text;
    const text = JSON.stringify({ reply: 'ok', needsRephrase: false, suggestions: [], suggestedLinks: [] });
    return Response.json({ candidates: [{ finishReason: 'STOP', content: { parts: [{ text }] } }] });
  });
  const result = await processChatRequest({
    body: { message: 'Tell me about VIONIX' },
    ip: 'status-test',
    env: { GEMINI_API_KEY: 'test-only' },
    reserve: async () => ({ allowed: true }),
  });
  assert.equal(result.payload.mode, 'gemini');
  assert.match(instructions, /mentions VIONIX or CHRONOVILLE, always state its current status/);
  assert.match(instructions, /VIONIX is under development and testing and is not publicly released/);
  assert.match(instructions, /CHRONOVILLE is under active development, with a public live demo at https:\/\/yashbdev\.github\.io\/chronoville\//);
});

test('every offline answer about VIONIX and CHRONOVILLE states its development status', () => {
  const questions = (name) => [
    `What is ${name}?`, `Which tools does ${name} use?`, `What features does ${name} have?`,
    `What was your role on ${name}?`, `What is the status of ${name}?`, `Is there a live demo of ${name}?`,
    `${name} kya hai?`, `${name} ke tools kya hain?`, `${name} ke features kya hain?`, `${name} mein tumhara role kya tha?`,
    `${name} क्या है?`, `${name} के टूल्स क्या हैं?`, `${name} के फीचर क्या हैं?`, `${name} में आपकी भूमिका क्या थी?`,
  ];
  for (const question of questions('VIONIX')) {
    const { reply } = portfolioFallback(question, knowledge);
    assert.match(reply, /VIONIX/, question);
    assert.match(reply, /active development|under development|सक्रिय विकास|डेवलपमेंट/i, `${question} -> ${reply}`);
    assert.match(reply, /test|टेस्ट/i, `${question} -> ${reply}`);
  }
  for (const question of questions('CHRONOVILLE')) {
    const { reply } = portfolioFallback(question, knowledge);
    assert.match(reply, /CHRONOVILLE/, question);
    assert.match(reply, /under active development|active development|सक्रिय विकास/i, `${question} -> ${reply}`);
    assert.doesNotMatch(reply, /coming soon/i, `${question} -> ${reply}`);
    assert.doesNotMatch(reply, /localhost|\d+\/12/i, question);
  }
});
