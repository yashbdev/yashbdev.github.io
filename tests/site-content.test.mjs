import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { test } from 'node:test';
import { runInNewContext } from 'node:vm';
import { renderCaseStudy } from '../projects/case-study-render.mjs';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const scope = { window: {} };
runInNewContext(read('projects/case-study-data.js'), scope);
const studies = scope.window.PORTFOLIO_CASE_STUDIES;
const knowledge = JSON.parse(read('portfolio-knowledge.json'));

const plainText = (html) => html
  .replace(/<(script|style)\b.*?<\/\1>/gs, ' ').replace(/<[^>]+>/g, ' ')
  .replaceAll('&amp;', '&').replaceAll('&#39;', "'").replaceAll('&#x27;', "'").replace(/\s+/g, ' ');
const heading = (html) => plainText(html.match(/<h1\b.*?<\/h1>/s)?.[0] ?? '').trim();

const PHASE_COUNT = /\b\d+\s*(?:of|\/|out of)\s*12\b|development phases/i;
const INTERNAL_NOTES = [
  /to be added/i, /placeholder/i, /\blorem\b/i, /\bis pending an?\b/i, /footage is pending/i, /requires? (?:confirmation|verification)/i,
  /remains to be documented/i, /are unverified/i, /not been individually verified/i, /once final/i, /1024-pixel/i,
  /not original research artifacts/i, /\bdraft copy\b/i,
];

test('case studies have their titles', () => {
  const titles = {
    'design-development': 'Design & Development Workspace',
    'video-editing': 'Video Editing & Motion Graphics',
    'logo-design': 'Logo & Brand Identity',
    therapy: 'THERAPY', 'apex-agency': 'APEX AGENCY', 'fyle-my-style': 'FYLEMYSTYLE',
  };
  assert.deepEqual(Object.keys(studies).sort(), Object.keys(titles).sort());
  for (const [slug, title] of Object.entries(titles)) {
    assert.equal(studies[slug].title, title);
    const html = renderCaseStudy(studies[slug]);
    assert.equal(heading(html), title);
    assert.doesNotMatch(html, /undefined/, slug);
  }
});

test('public sources contain no internal notes or phase counts', () => {
  for (const [slug, study] of Object.entries(studies)) {
    const text = plainText(renderCaseStudy(study));
    for (const note of [...INTERNAL_NOTES, PHASE_COUNT]) assert.doesNotMatch(text, note, slug);
  }
  for (const path of ['portfolio-knowledge.json', 'chat-fallback.js', 'lib/chat-service.mjs', 'content/dev-projects.ts']) {
    assert.doesNotMatch(read(path), PHASE_COUNT, path);
  }
  for (const note of INTERNAL_NOTES) assert.doesNotMatch(JSON.stringify(knowledge), note);
});

test('the chatbot knows every published project, with the same tools and status as its page', () => {
  const slugs = knowledge.projects.map(({ caseStudyUrl }) => caseStudyUrl.split('/').at(-2)).sort();
  const pages = [...Object.keys(studies),
    ...['content/ui-ux-projects.ts', 'content/dev-projects.ts'].flatMap((path) => [...read(path).matchAll(/^    slug: "([^"]+)"/gm)].map((m) => m[1]))];
  assert.deepEqual(slugs, pages.sort());
  const source = read('content/dev-projects.ts');
  for (const name of ['VIONIX', 'CHRONOVILLE']) {
    const project = knowledge.projects.find((item) => item.name === name);
    assert.ok(source.includes(`tools: "${project.tools.join(', ')}"`), name);
  }
  assert.match(knowledge.projects.find(({ name }) => name === 'CHRONOVILLE').status,
    /^Project Status: Under Active Development\. Live Demo: Coming Soon/);
  assert.match(source, /"Project status: Under Active Development\."/);
  assert.match(source, /"Live demo: Coming Soon\."/);
});

test('the employer name is the same everywhere', () => {
  assert.equal(knowledge.owner.employment.company, 'SachTech Solution Pvt. Ltd.');
  for (const path of ['portfolio-knowledge.json', 'components/home-content.tsx', 'content/page-heads.json', 'interactions/pwa.mjs', 'index.html']) {
    assert.match(read(path), /SachTech Solution Pvt\. Ltd\./, path);
    assert.doesNotMatch(read(path), /Sach Tech|SachTech (?!Solution Pvt\. Ltd\.)/, path);
  }
});

// Run after `npm run build`, as the release process does.
test('the built pages are complete', { skip: !existsSync(new URL('../out/index.html', import.meta.url)) && 'no build in out/' }, () => {
  const pages = ['out/index.html', 'out/404.html', ...['archive', 'projects'].flatMap((dir) =>
    readdirSync(new URL(`../out/${dir}/`, import.meta.url), { withFileTypes: true })
      .filter((entry) => entry.isDirectory()).map((entry) => `out/${dir}/${entry.name}/index.html`))];
  assert.equal(pages.length, 20);
  for (const path of pages) {
    const html = read(path);
    const text = plainText(html);
    assert.equal((html.match(/<h1\b/g) ?? []).length, 1, `${path} needs one main heading`);
    assert.notEqual(heading(html), '', path);
    assert.doesNotMatch(text, /\bundefined\b|localhost/i, path);
    for (const note of [...INTERNAL_NOTES, PHASE_COUNT]) assert.doesNotMatch(text, note, path);
  }
  const chronoville = plainText(read('out/projects/chronoville/index.html'));
  assert.match(chronoville, /Project status: Under Active Development/);
  assert.match(chronoville, /Live Demo — Coming Soon/);
});
