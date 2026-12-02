const fs = require('fs');
const path = require('path');
const { marked } = require('marked');

const ROOT = __dirname;
const SRC = path.join(ROOT, 'src');
const ASSETS_SRC = path.join(ROOT, 'assets');
const DIST = path.join(ROOT, 'dist');

// Page templates, by path under src/. A route may name its own with `template`
// (e.g. Zafa's pages carry Zafa's header); otherwise it gets GoalPlate's.
const DEFAULT_TEMPLATE = 'template.html';
const templates = new Map();
function loadTemplate(name) {
  if (!templates.has(name)) templates.set(name, fs.readFileSync(path.join(SRC, name), 'utf-8'));
  return templates.get(name);
}
const inlineCss = fs.readFileSync(path.join(ASSETS_SRC, 'styles.css'), 'utf-8');

const routes = [
  { md: 'index.md',           out: 'index.html',           title: 'GoalPlate &mdash; Legal' },
  { md: 'privacy/index.md',   out: 'privacy/index.html',   title: 'Privacy Policy &mdash; GoalPlate' },
  { md: 'terms/index.md',     out: 'terms/index.html',     title: 'Terms of Service &mdash; GoalPlate' },
  // Spanish courtesy translations (English versions above remain controlling).
  { md: 'privacy/es.md',      out: 'privacy/es/index.html', title: 'Política de Privacidad &mdash; GoalPlate' },
  { md: 'terms/es.md',        out: 'terms/es/index.html',   title: 'Términos de Servicio &mdash; GoalPlate' },
  // Account-deletion instructions — required by Google Play's Data safety form
  // (the "Delete account URL" shown on the Play store listing).
  { md: 'delete-account/index.md', out: 'delete-account/index.html',    title: 'Delete Your Account &mdash; GoalPlate' },
  { md: 'delete-account/es.md',    out: 'delete-account/es/index.html', title: 'Eliminar tu cuenta &mdash; GoalPlate' },
  // Zafa (a separate game by the same developer): its own header, English
  // controlling + Spanish courtesy translations. `alt` is the same page in the
  // other language, for the language switch.
  { md: 'zafa/privacy/index.md', out: 'zafa/privacy/index.html',    title: 'Privacy Policy &mdash; Zafa',          template: 'zafa/template.html', lang: 'en', alt: 'zafa/privacy/es/index.html' },
  { md: 'zafa/privacy/es.md',    out: 'zafa/privacy/es/index.html', title: 'Política de privacidad &mdash; Zafa', template: 'zafa/template.html', lang: 'es', alt: 'zafa/privacy/index.html' },
  { md: 'zafa/support/index.md', out: 'zafa/support/index.html',    title: 'Support &mdash; Zafa',                 template: 'zafa/template.html', lang: 'en', alt: 'zafa/support/es/index.html' },
  { md: 'zafa/support/es.md',    out: 'zafa/support/es/index.html', title: 'Soporte &mdash; Zafa',                 template: 'zafa/template.html', lang: 'es', alt: 'zafa/support/index.html' },
  // Bastazo (another game by the same developer), same structure as Zafa.
  { md: 'bastazo/privacy/index.md', out: 'bastazo/privacy/index.html',    title: 'Privacy Policy &mdash; Bastazo',          template: 'bastazo/template.html', lang: 'en', alt: 'bastazo/privacy/es/index.html' },
  { md: 'bastazo/privacy/es.md',    out: 'bastazo/privacy/es/index.html', title: 'Política de privacidad &mdash; Bastazo', template: 'bastazo/template.html', lang: 'es', alt: 'bastazo/privacy/index.html' },
  { md: 'bastazo/support/index.md', out: 'bastazo/support/index.html',    title: 'Support &mdash; Bastazo',                 template: 'bastazo/template.html', lang: 'en', alt: 'bastazo/support/es/index.html' },
  { md: 'bastazo/support/es.md',    out: 'bastazo/support/es/index.html', title: 'Soporte &mdash; Bastazo',                 template: 'bastazo/template.html', lang: 'es', alt: 'bastazo/support/index.html' },
];

// Navigation labels for templates that switch language (the games': Zafa, Bastazo).
const NAV_LABELS = {
  en: { privacy: 'Privacy', support: 'Support', altLang: 'Español', altCode: 'es' },
  es: { privacy: 'Privacidad', support: 'Soporte', altLang: 'English', altCode: 'en' },
};

marked.setOptions({ gfm: true, breaks: false });

// Compute the relative path from one built page to another so that the
// rendered nav works under both file:// (local preview) and SWA in
// production. SWA also rewrites /privacy → /privacy/index.html via
// staticwebapp.config.json, so direct deep-links from the app stay clean.
function relPath(fromOut, toOut) {
  const fromDir = path.dirname(fromOut);
  return path.relative(fromDir, toOut);
}

if (fs.existsSync(DIST)) {
  fs.rmSync(DIST, { recursive: true, force: true });
}
fs.mkdirSync(DIST, { recursive: true });

const ASSETS_DIST = path.join(DIST, 'assets');
fs.mkdirSync(ASSETS_DIST, { recursive: true });
for (const f of fs.readdirSync(ASSETS_SRC)) {
  fs.copyFileSync(path.join(ASSETS_SRC, f), path.join(ASSETS_DIST, f));
}

const cfg = path.join(ROOT, 'staticwebapp.config.json');
if (fs.existsSync(cfg)) {
  fs.copyFileSync(cfg, path.join(DIST, 'staticwebapp.config.json'));
}

for (const route of routes) {
  const md = fs.readFileSync(path.join(SRC, route.md), 'utf-8');
  let content = marked.parse(md);

  const homeRel = relPath(route.out, 'index.html');
  const privacyRel = relPath(route.out, 'privacy/index.html');
  const termsRel = relPath(route.out, 'terms/index.html');

  // Rewrite intra-site absolute hrefs that appear inside markdown body
  // (e.g. [Privacy Policy](/privacy)) to the same depth-aware relative
  // paths used by the template's nav.
  const lang = route.lang || 'en';
  const labels = NAV_LABELS[lang];
  // Zafa's pages are served without a trailing slash (/zafa/privacy), where
  // relative links would resolve one level too high: they use clean absolute
  // paths instead (the markdown bodies already link with absolute paths).
  const zafaPrivacy = lang === 'es' ? '/zafa/privacy/es' : '/zafa/privacy';
  const zafaSupport = lang === 'es' ? '/zafa/support/es' : '/zafa/support';
  const altLang = route.alt ? '/' + route.alt.replace(/\/index\.html$/, '') : '';
  // The same clean paths for any game's template ({{APP_*}}): the game is the route's first folder.
  const app = route.md.split('/')[0];
  const appPrivacy = lang === 'es' ? `/${app}/privacy/es` : `/${app}/privacy`;
  const appSupport = lang === 'es' ? `/${app}/support/es` : `/${app}/support`;

  content = content
    .replace(/href="\/privacy"/g, `href="${privacyRel}"`)
    .replace(/href="\/terms"/g, `href="${termsRel}"`);

  const html = loadTemplate(route.template || DEFAULT_TEMPLATE)
    .replaceAll('{{TITLE}}', route.title)
    .replaceAll('{{INLINE_CSS}}', inlineCss)
    .replaceAll('{{HOME}}', homeRel)
    .replaceAll('{{PRIVACY}}', privacyRel)
    .replaceAll('{{TERMS}}', termsRel)
    .replaceAll('{{LANG}}', lang)
    .replaceAll('{{ZAFA_PRIVACY_LANG}}', zafaPrivacy)
    .replaceAll('{{ZAFA_SUPPORT_LANG}}', zafaSupport)
    .replaceAll('{{APP_PRIVACY_LANG}}', appPrivacy)
    .replaceAll('{{APP_SUPPORT_LANG}}', appSupport)
    .replaceAll('{{ALT_LANG}}', altLang)
    .replaceAll('{{ALT_LANG_CODE}}', labels.altCode)
    .replaceAll('{{T_PRIVACY}}', labels.privacy)
    .replaceAll('{{T_SUPPORT}}', labels.support)
    .replaceAll('{{T_ALT_LANG}}', labels.altLang)
    .replaceAll('{{CONTENT}}', content);
  const outPath = path.join(DIST, route.out);
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, html);
  console.log(`built: ${route.out}`);
}

// app-ads.txt must sit at the domain root: ad networks (AdMob, for Zafa)
// crawl https://goalplate.app/app-ads.txt to verify the authorized sellers.
fs.copyFileSync(path.join(SRC, 'app-ads.txt'), path.join(DIST, 'app-ads.txt'));
console.log('copied: app-ads.txt');

console.log(`\nDone. ${routes.length} pages rendered to ${path.relative(ROOT, DIST)}/`);
