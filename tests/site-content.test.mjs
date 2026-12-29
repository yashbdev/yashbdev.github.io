import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { test } from 'node:test';
import { runInNewContext } from 'node:vm';
import { renderCaseStudy } from '../projects/case-study-render.mjs';
import { featuredVideos, parseVideoUrl, prepareVideos } from '../projects/featured-videos.mjs';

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
  /not original research artifacts/i, /\bdraft copy\b/i, /still previews? live/i, /coming here soon/i,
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
    /^Project Status: Under Active Development\. Public live demo: https:\/\/yashbdev\.github\.io\/chronoville\//);
  assert.match(source, /"Project status: Under Active Development\."/);
  assert.match(source, /"Live demo: Publicly available\."/);
});

test('the employer name is the same everywhere', () => {
  assert.equal(knowledge.owner.employment.company, 'SachTech Solution Pvt. Ltd.');
  for (const path of ['portfolio-knowledge.json', 'components/home-content.tsx', 'content/page-heads.json', 'interactions/pwa.mjs', 'index.html']) {
    assert.match(read(path), /SachTech Solution Pvt\. Ltd\./, path);
    assert.doesNotMatch(read(path), /Sach Tech|SachTech (?!Solution Pvt\. Ltd\.)/, path);
  }
});

test('the video page has no fake players, and real clips get a working one', () => {
  const empty = renderCaseStudy(studies['video-editing']);
  assert.doesNotMatch(empty, /<video|cs-video-play|data-video-trigger|video-showcase-preview|video-before-after|0:20/);
  assert.match(empty, /Edit Styles/);
  const clip = { title: 'Test <clip>', src: '../../assets/videos/test.mp4', aspect: '9/16', duration: '0:03', captions: '../../assets/videos/test.vtt' };
  const html = renderCaseStudy({ ...studies['video-editing'], videos: [clip] });
  assert.match(html, /aria-label="Play video: Test &lt;clip&gt;, 0:03"/);
  assert.match(html, /data-video-aspect="9\/16"/);
  assert.match(html, /<video controls playsinline/);
  assert.match(html, /05\.<\/span>Video Showcase/);
  assert.match(html, /06\.<\/span>Edit Styles/);
});

test('the service worker is prepared for this release', () => {
  const worker = read('sw.js');
  const heads = read('content/page-heads.json') + read('content/page-heads.ts');
  // Every versioned stylesheet a page asks for is in the offline list, with the same version.
  for (const [, file] of heads.matchAll(/"(?:\.\.\/)*((?:projects\/)?[\w-]+\.css\?v=\d+)"/g)) {
    assert.ok(worker.includes(`/${file}'`), `${file} is not stored for offline use`);
  }
  for (const [, path] of worker.matchAll(/^  '\.\/(assets\/[^'?]+)/gm)) {
    assert.ok(existsSync(new URL(`../${decodeURI(path)}`, import.meta.url)), `${path} does not exist`);
  }
  assert.doesNotMatch(worker, /\.png'.*hero|highlight-/);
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
    assert.match(html, /<html[^>]*\blang="en"/, path);
    if (path.includes('/projects/')) assert.doesNotMatch(html, /<(p|figcaption|h[1-6]|li)\b[^>]*>\s*<\/\1>/, `${path} has an empty element`);
  }
  const chronoville = plainText(read('out/projects/chronoville/index.html'));
  assert.match(chronoville, /Project status: Under Active Development/);
  assert.match(read('out/projects/chronoville/index.html'), /<a class="cs-try-btn" href="https:\/\/yashbdev\.github\.io\/chronoville\/" target="_blank" rel="noopener noreferrer"><span>Launch Live Simulation</);
  assert.doesNotMatch(chronoville, /Coming Soon/i);
});

test('search engines can find every finished page', { skip: !existsSync(new URL('../out/index.html', import.meta.url)) && 'no build in out/' }, () => {
  const sitemap = read('out/sitemap.xml');
  const listed = [...sitemap.matchAll(/<loc>https:\/\/yashbdev\.github\.io\/([^<]*)<\/loc>/g)].map((m) => m[1]);
  assert.equal(listed.length, 20);
  for (const path of listed) {
    const html = read(`out/${path}index.html`);
    assert.match(html, new RegExp(`<link rel="canonical" href="https://yashbdev\\.github\\.io/${path}"`), path);
    assert.doesNotMatch(html, /<meta name="robots" content="[^"]*noindex/, path);
    for (const [, json] of html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)) JSON.parse(json);
    if (path) assert.match(html, /BreadcrumbList/, path);
  }
  for (const [, file] of sitemap.matchAll(/<image:loc>https:\/\/yashbdev\.github\.io\/([^<]+)</g)) {
    assert.ok(existsSync(new URL(`../out/${file}`, import.meta.url)), file);
  }
  assert.match(read('out/404.html'), /noindex/);
});

test('every case-study picture is available offline', { skip: !existsSync(new URL('../out/index.html', import.meta.url)) && 'no build in out/' }, () => {
  const worker = read('out/sw.js');
  for (const { name } of readdirSync(new URL('../out/projects/', import.meta.url), { withFileTypes: true }).filter((e) => e.isDirectory())) {
    const html = read(`out/projects/${name}/index.html`);
    for (const [, file] of html.matchAll(/<img\b[^>]*?\ssrc="\.\.\/\.\.\/(assets\/[^"?]+)/g)) {
      const small = file.replace(/\.jpg$/, '-800.webp');
      assert.ok(worker.includes(`./${file}`) || worker.includes(`./${small}`), `${name}: ${file}`);
    }
  }
});

test('MotoPacker is spelled one way and EmailJS is pinned to the tested version', () => {
  const read = (file) => readFileSync(new URL(`../${file}`, import.meta.url), 'utf8');
  for (const file of [
    'chat-fallback.js', 'portfolio-knowledge.json', 'sitemap.xml', 'content/page-heads.json',
    'content/ui-ux-projects.ts', 'content/creative-archive.ts',
  ]) {
    assert.doesNotMatch(read(file), /Motopacker|Moto Packer|MotoPackers/, file);
  }
  for (const file of ['components/portfolio-interactions.tsx', 'index.html']) {
    assert.match(read(file), /@emailjs\/browser@5\.0\.3\//, file);
  }
});

test('the corrected résumé replaces the earlier copy everywhere', () => {
  const read = (file) => readFileSync(new URL(`../${file}`, import.meta.url));
  assert.equal(read('assets/Yash-Bhardwaj-Resume-2026.pdf').length, 2655304);
  assert.match(String(read('interactions/resume.mjs')), /Yash-Bhardwaj-Resume-2026\.pdf\?v=2'/);
  assert.match(String(read('components/home-content.tsx')), /Yash-Bhardwaj-Resume-2026\.pdf\?v=2" download=/);
  assert.match(String(read('sw.js')), /js\|css\|pdf/);
});

test('the ten featured videos are listed once, with working links and official players only', () => {
  const videos = prepareVideos(featuredVideos);
  assert.deepEqual(videos.map(({ id }) => id), [
    'ONniYrOgSHg', 'YCy9EsJEpKY', 'AXYyip0VQeo', 'nQKCIfk2kk0',
    'DeYkO8rptk_', 'DeTVllpx62p', 'Dd8cGESJy60', 'DeDs0XLphFf', 'Dd8-RY8hajX', 'DbGCdBOhmhl',
  ]);
  const html = renderCaseStudy({ ...studies['video-editing'], featuredVideos: videos });
  assert.equal(html.match(/data-fv-kind="youtube"/g).length, 2);
  assert.equal(html.match(/data-fv-kind="shorts"/g).length, 2);
  assert.equal(html.match(/data-fv-kind="instagram"/g).length, 6);
  assert.equal(html.match(/cs-video-card is-landscape/g).length, 2);
  assert.equal(html.match(/data-fv-play="/g).length, 9);
  for (const { url } of videos) assert.ok(html.includes(`href="${url}" target="_blank" rel="noopener noreferrer"`), url);
  // Nothing plays or loads a player until a visitor presses play, and no stand-in pictures are used.
  assert.doesNotMatch(html, /<iframe|<video|\sautoplay[\s>]/);
  assert.equal(html.match(/<img loading="lazy" decoding="async" src="https:\/\/i\.ytimg\.com\/vi_webp\//g).length, 4);
  assert.equal(html.match(/data-fv-cover/g).length, 10);
  for (const { cover, kind } of videos) if (kind === 'instagram') assert.ok(existsSync(new URL(cover.replace('../../', '../'), import.meta.url)), cover);
  assert.doesNotMatch(html, /cdninstagram|fbcdn/);
});

test('a repeated or unknown video address stops the build', () => {
  const video = { url: 'https://www.youtube.com/watch?v=YCy9EsJEpKY', title: 'A', channel: 'B' };
  for (const url of ['https://youtu.be/YCy9EsJEpKY?si=x', 'https://www.youtube.com/shorts/YCy9EsJEpKY', 'https://m.youtube.com/watch?v=YCy9EsJEpKY&t=3s']) {
    assert.throws(() => prepareVideos([video, { ...video, url }]), /Duplicate video/, url);
  }
  assert.equal(parseVideoUrl('https://www.instagram.com/reels/DeYkO8rptk_/?igsh=x').id, 'DeYkO8rptk_');
  for (const url of ['https://example.com/watch?v=YCy9EsJEpKY', 'http://www.youtube.com/watch?v=YCy9EsJEpKY', 'https://www.youtube.com/@FutureStack', 'https://www.instagram.com/bccofficial26/']) {
    assert.throws(() => parseVideoUrl(url), /Not a YouTube or Instagram video/, url);
  }
  assert.throws(() => prepareVideos([{ ...video, title: '' }]), /Title or channel missing/);
});

test('featured videos are presented as selected works, with the verified profiles and no total', async () => {
  const { workProfiles } = await import('../projects/featured-videos.mjs');
  assert.deepEqual(workProfiles.map((profile) => profile.url), [
    'https://www.youtube.com/@BharatCapitalClub',
    'https://www.youtube.com/@futurestackacademy',
    'https://www.instagram.com/solariotechglobal/',
    'https://www.instagram.com/bccofficial26/',
  ]);
  const { portfolioFallback } = await import('../chat-fallback.js');
  const knowledge = JSON.parse(readFileSync(new URL('../portfolio-knowledge.json', import.meta.url), 'utf8'));
  for (const question of ['Where can I see more of the videos Yash has edited?', 'Where can I watch his reels?', 'Yash ke videos kahan dekh sakte hain?', 'यश के वीडियो कहाँ देख सकते हैं?', 'Do you edit videos?', 'How many videos have you edited?', 'video editing karte ho kya?', 'रील्स दिखाइए']) {
    const { reply } = portfolioFallback(question, knowledge);
    for (const { url } of workProfiles) assert.ok(reply.includes(url), `${question}: ${url} missing in ${reply}`);
    assert.doesNotMatch(reply, /\b(?:10|ten)\s+(?:videos|वीडियो)|\d+\s+(?:YouTube|Shorts|Instagram|Reels)/i, question);
  }
});

test('location questions still get the location', async () => {
  const { portfolioFallback } = await import('../chat-fallback.js');
  const knowledge = JSON.parse(readFileSync(new URL('../portfolio-knowledge.json', import.meta.url), 'utf8'));
  for (const question of ['Where is Yash based?', 'Where are you from?', 'Yash kahan rehte hain?', 'यश कहाँ से हैं?']) {
    assert.match(portfolioFallback(question, knowledge).reply, /Mohali/, question);
  }
});

test('the graphic design gallery shows the four selected works, with nothing to click but the way back', { skip: !existsSync(new URL('../out/index.html', import.meta.url)) && 'no build in out/' }, () => {
  const html = read('out/archive/graphic/gallery/index.html');
  const main = html.slice(html.indexOf('<main'), html.indexOf('</main>'));
  assert.deepEqual([...main.matchAll(/<figcaption>([^<]+)<\/figcaption>/g)].map((match) => match[1]), ['Logo Design', 'Brand Identity', 'Social Media Design', 'Thumbnail Design']);
  assert.equal((main.match(/<a\b/g) ?? []).length, 1);
  assert.doesNotMatch(main, /<button/);
  for (const [, file] of main.matchAll(/(?:src|srcSet|srcset)="\/(assets\/[^"]+)"/g)) assert.ok(existsSync(new URL(`../out/${file}`, import.meta.url)), file);
  const category = read('out/archive/graphic/index.html');
  assert.match(category, /Featured Design Projects/);
  assert.match(category, /href="\/archive\/graphic\/gallery\/"/);
});

test('offline chat answers graphic design questions with the gallery', async () => {
  const { portfolioFallback } = await import('../chat-fallback.js');
  const knowledge = JSON.parse(readFileSync(new URL('../portfolio-knowledge.json', import.meta.url), 'utf8'));
  for (const question of ['Do you do graphic design?', 'Do you design thumbnails?', 'graphic design karte ho?', 'क्या आप ग्राफ़िक डिज़ाइन करते हैं?', 'social media design']) {
    assert.match(portfolioFallback(question, knowledge)?.reply ?? '', /archive\/graphic\/gallery\//, question);
  }
});
