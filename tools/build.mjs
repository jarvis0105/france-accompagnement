#!/usr/bin/env node
/**
 * Générateur des pages HTML (FR / AR / EN) de France Accompagnement.
 *
 * Le site publié est 100 % statique : les fichiers .html générés sont versionnés
 * et Vercel les sert tels quels, sans étape de build.
 * Ce script sert uniquement à régénérer les pages après modification des
 * contenus (tools/content/*.mjs) ou du gabarit ci-dessous :
 *
 *   node tools/build.mjs
 *
 * Attention : toute modification faite directement dans un fichier .html
 * généré sera écrasée à la prochaine génération.
 */
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import fr from "./content/fr.mjs";
import en from "./content/en.mjs";
import ar from "./content/ar.mjs";
import { SITE } from "./config.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const CONTENT = { fr, ar, en };
const LANGS = ["fr", "ar", "en"];

/* ---------- Pages et adresses ---------- */
const PAGES = [
  { key: "home", type: "home", slug: { fr: "", en: "", ar: "" } },
  { key: "sejour", type: "service", icon: "id", slug: { fr: "sejour-en-france", en: "residence-permits", ar: "residence-permits" } },
  { key: "naturalisation", type: "service", icon: "seal", slug: { fr: "naturalisation", en: "naturalisation", ar: "naturalisation" } },
  { key: "regroupement", type: "service", icon: "family", slug: { fr: "regroupement-familial", en: "family-reunification", ar: "family-reunification" } },
  { key: "cafcpam", type: "service", icon: "shield", slug: { fr: "caf-cpam", en: "caf-cpam", ar: "caf-cpam" } },
  { key: "logement", type: "service", icon: "home", slug: { fr: "logement", en: "housing", ar: "housing" } },
  { key: "emploi", type: "service", icon: "briefcase", slug: { fr: "emploi-integration", en: "employment-integration", ar: "employment-integration" } },
  { key: "traduction", type: "service", icon: "languages", slug: { fr: "traduction-interpretariat", en: "translation-interpreting", ar: "translation-interpreting" } },
  { key: "tarifs", type: "tarifs", slug: { fr: "tarifs", en: "pricing", ar: "pricing" } },
  { key: "about", type: "about", slug: { fr: "qui-sommes-nous", en: "about", ar: "about" } },
  { key: "rdv", type: "rdv", slug: { fr: "rendez-vous", en: "appointment", ar: "appointment" } },
  { key: "contact", type: "contact", slug: { fr: "contact", en: "contact", ar: "contact" } },
  { key: "mentions", type: "legal", slug: { fr: "mentions-legales", en: "legal-notice", ar: "legal-notice" } },
  { key: "confidentialite", type: "legal", slug: { fr: "confidentialite", en: "privacy", ar: "privacy" } },
  { key: "cgv", type: "legal", slug: { fr: "cgv", en: "terms", ar: "terms" } },
];
const SERVICES = PAGES.filter((p) => p.type === "service");
const page = (key) => PAGES.find((p) => p.key === key);

/** Chemin public (cleanUrls) d'une page dans une langue. */
function path(key, lang) {
  const slug = page(key).slug[lang];
  const prefix = lang === "fr" ? "" : `/${lang}`;
  if (!slug) return prefix || "/";
  return `${prefix}/${slug}`;
}
/** Fichier de sortie correspondant. */
function file(key, lang) {
  const slug = page(key).slug[lang] || "index";
  return lang === "fr" ? `${slug}.html` : `${lang}/${slug}.html`;
}
const abs = (p) => SITE.url + (p === "/" ? "/" : p);

/* ---------- Utilitaires ---------- */
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const list = (items, cls = "rule-list") => `<ul class="${cls}">${items.map((i) => `<li>${i}</li>`).join("")}</ul>`;
const stripTags = (s) => String(s).replace(/<[^>]+>/g, "");

/* ---------- Icônes (traits, 24×24) ---------- */
const ICON_PATHS = {
  id: '<rect x="3" y="5" width="18" height="14" rx="1.5"/><circle cx="9" cy="11" r="2.2"/><path d="M5.8 16c.6-1.6 1.8-2.4 3.2-2.4s2.6.8 3.2 2.4M14.5 10h4M14.5 13h3"/>',
  seal: '<circle cx="12" cy="9.5" r="5.5"/><path d="M9 14.2 7.5 21l4.5-2.4L16.5 21 15 14.2"/><path d="m9.8 9.6 1.6 1.6 2.9-3"/>',
  family: '<circle cx="8" cy="7.5" r="2.5"/><circle cx="16.5" cy="9" r="2"/><path d="M3.5 19c.4-3.4 2.2-5.3 4.5-5.3s4.1 1.9 4.5 5.3M13 19c.3-2.6 1.6-4.1 3.5-4.1s3.2 1.5 3.5 4.1"/>',
  shield: '<path d="M12 3 5 6v5.5c0 4.3 3 7.7 7 9.5 4-1.8 7-5.2 7-9.5V6l-7-3Z"/><path d="M12 9v6M9 12h6"/>',
  home: '<path d="m3.5 11 8.5-7 8.5 7"/><path d="M5.5 9.5V20h13V9.5"/><path d="M10 20v-5.5h4V20"/>',
  briefcase: '<rect x="3" y="7" width="18" height="12.5" rx="1.5"/><path d="M8.5 7V5.5A1.5 1.5 0 0 1 10 4h4a1.5 1.5 0 0 1 1.5 1.5V7M3 12.5h18"/>',
  languages: '<path d="M4 5h9v7H8l-3 2.5V12H4z"/><path d="M11 15h5l3 2.5V15h1V8h-4"/><path d="M6.5 8.5h4"/>',
  phone: '<path d="M6.6 3.5h2.6l1.3 4-1.9 1.3a11 11 0 0 0 6.6 6.6l1.3-1.9 4 1.3v2.6a2 2 0 0 1-2.2 2A16.6 16.6 0 0 1 4.6 5.7a2 2 0 0 1 2-2.2Z"/>',
  chat: '<path d="M20.5 11.6a8.4 8.4 0 0 1-12.4 7.4L3.5 20.5 5 16.1a8.4 8.4 0 1 1 15.5-4.5Z"/><path d="M9 9.2c0 3 2.6 5.6 5.6 5.6l1-1.6-2-1-.9.9a4 4 0 0 1-2-2l.9-.9-1-2-1.6 1Z"/>',
  calendar: '<rect x="3.5" y="5" width="17" height="15" rx="1.5"/><path d="M3.5 9.5h17M8 3v4M16 3v4"/>',
  mail: '<rect x="3" y="5.5" width="18" height="13" rx="1.5"/><path d="m3.5 6.5 8.5 6.5 8.5-6.5"/>',
  check: '<circle cx="12" cy="12" r="9"/><path d="m8 12.3 2.7 2.7L16.2 9.5"/>',
  cross: '<circle cx="12" cy="12" r="9"/><path d="m9 9 6 6M15 9l-6 6"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
  pin: '<path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11Z"/><circle cx="12" cy="10" r="2.3"/>',
  lock: '<rect x="5" y="10.5" width="14" height="10" rx="1.5"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/>',
  eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="2.8"/>',
  book: '<path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H11v16H5.5A1.5 1.5 0 0 1 4 18.5Z"/><path d="M20 5.5A1.5 1.5 0 0 0 18.5 4H13v16h5.5a1.5 1.5 0 0 0 1.5-1.5Z"/>',
  scale: '<path d="M12 4v16M7 20h10M5 7h14"/><path d="m5 7-2.5 6a2.5 2.5 0 0 0 5 0Zm14 0-2.5 6a2.5 2.5 0 0 0 5 0Z"/>',
};
const icon = (name, cls = "") =>
  `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${ICON_PATHS[name]}</svg>`;


/* ---------- Photographies (Unsplash, licence Unsplash — voir mentions légales) ---------- */
const PHOTOS = {
  "pont-paris": { w: 1600, h: 1132, alt: { fr: "Le pont Alexandre-III à Paris, au crépuscule", en: "The Pont Alexandre III in Paris at dusk", ar: "جسر ألكسندر الثالث في باريس عند الغروب" } },
  signature: { w: 1600, h: 1068, alt: { fr: "Mains remplissant un document papier", en: "Hands filling in a paper document", ar: "يدان تملآن وثيقة ورقية" } },
  dossier: { w: 1600, h: 1067, alt: { fr: "Formulaire de demande sur un porte-documents, à côté d'un ordinateur", en: "Application form on a clipboard next to a laptop", ar: "استمارة طلب على حامل أوراق بجانب حاسوب" } },
  formulaires: { w: 1600, h: 918, alt: { fr: "Formulaires, calculatrice et téléphone sur un bureau", en: "Forms, calculator and phone on a desk", ar: "استمارات وآلة حاسبة وهاتف على مكتب" } },
  appartement: { w: 1600, h: 1068, alt: { fr: "Salon lumineux d'un appartement", en: "Bright living room in a flat", ar: "غرفة جلوس مضيئة في شقة" } },
  famille: { w: 1600, h: 1067, alt: { fr: "Une famille au bord de la mer, au coucher du soleil", en: "A family by the sea at sunset", ar: "عائلة على شاطئ البحر عند الغروب" } },
  reunion: { w: 1600, h: 1067, alt: { fr: "Personnes échangeant autour d'une table de travail", en: "People talking around a work table", ar: "أشخاص يتحاورون حول طاولة عمل" } },
  "bureau-notes": { w: 1600, h: 1067, alt: { fr: "Prise de notes sur un bureau, avec carnet et ordinateur", en: "Taking notes at a desk with a notebook and laptop", ar: "تدوين ملاحظات على مكتب مع دفتر وحاسوب" } },
  bibliotheque: { w: 1600, h: 1067, alt: { fr: "Bibliothèque ancienne avec bustes en marbre", en: "Old library with marble busts", ar: "مكتبة عريقة بتماثيل نصفية من الرخام" } },
  ecriture: { w: 1600, h: 1067, alt: { fr: "Rédaction d'un courrier à la main", en: "Writing a letter by hand", ar: "كتابة رسالة باليد" } },
};
const PAGE_PHOTO = { sejour: "dossier", naturalisation: "bibliotheque", regroupement: "famille", cafcpam: "formulaires", logement: "appartement", emploi: "reunion", traduction: "bureau-notes", about: "ecriture" };
function photo(name, lang, { sizes = "(max-width: 60rem) 100vw, 50vw", eager = false, cls = "" } = {}) {
  const ph = PHOTOS[name];
  const base = `/assets/img/photos/${name}`;
  return `<img${cls ? ` class="${cls}"` : ""} src="${base}-1600.webp" srcset="${base}-800.webp 800w, ${base}-1600.webp 1600w" sizes="${sizes}" width="${ph.w}" height="${ph.h}" alt="${esc(ph.alt[lang])}"${eager ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async">`;
}

/* ---------- Coordonnées factices (à remplacer) ---------- */
function phoneLink(c, cls = "") {
  return `<a class="${cls}" href="tel:${SITE.phoneE164}"><span class="todo" dir="ltr">${SITE.phoneDisplay}</span></a>`;
}

/* ---------- Gabarit ---------- */
function head(lang, key, meta) {
  const c = CONTENT[lang];
  const alts = LANGS.map((l) => `<link rel="alternate" hreflang="${l}" href="${abs(path(key, l))}">`).join("\n  ");
  const jsonld = key === "home" ? structuredData(lang) : "";
  return `<!doctype html>
<html lang="${lang}" dir="${c.meta.dir}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(meta.title)}</title>
  <meta name="description" content="${esc(meta.description)}">
  <link rel="canonical" href="${abs(path(key, lang))}">
  ${alts}
  <link rel="alternate" hreflang="x-default" href="${abs(path(key, "fr"))}">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="${esc(SITE.name)}">
  <meta property="og:title" content="${esc(meta.title)}">
  <meta property="og:description" content="${esc(meta.description)}">
  <meta property="og:url" content="${abs(path(key, lang))}">
  <meta property="og:locale" content="${c.meta.locale}">
  <meta name="theme-color" content="#0b1a30">
  <link rel="icon" href="/favicon.ico" sizes="32x32">
  <link rel="icon" href="/assets/img/favicon.svg" type="image/svg+xml">
  <link rel="apple-touch-icon" href="/assets/img/apple-touch-icon.png">
  <link rel="preload" href="/assets/fonts/${lang === "ar" ? "ibm-plex-sans-arabic-arabic-400-normal" : "ibm-plex-sans-latin-400-normal"}.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="/assets/css/style.css">
  <script src="/assets/js/main.js" defer></script>${jsonld}
</head>`;
}

function structuredData(lang) {
  const c = CONTENT[lang];
  const data = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: SITE.name,
    slogan: c.meta.slogan,
    description: c.pages.home.description,
    url: abs(path("home", lang)),
    inLanguage: lang,
    availableLanguage: ["fr", "ar", "en"],
    areaServed: { "@type": "Country", name: "France" },
    knowsAbout: SERVICES.map((s) => c.pages[s.key].h1),
    // Adresse, téléphone, SIRET, horaires : volontairement absents tant qu'ils ne sont pas définis.
  };
  return `\n  <script type="application/ld+json">${JSON.stringify(data)}</script>`;
}

const wordmark = (lang, u, cls = "") => `<a class="wordmark ${cls}" href="${path("home", lang)}" aria-label="${esc(SITE.name)} — ${esc(u.home)}"><span class="wordmark-name">France <span>Accompagnement</span></span><span class="wordmark-tag">${u.brandTag}</span></a>`;
const LANG_SHORT = { fr: "FR", ar: "عربي", en: "EN" };

function header(lang, key) {
  const c = CONTENT[lang];
  const u = c.ui;
  const cur = (k) => (k === key ? ' aria-current="page"' : "");
  const serviceItems = SERVICES.map((s) => `<li><a href="${path(s.key, lang)}"${cur(s.key)}>${c.pages[s.key].h1}</a></li>`).join("");
  const langLinks = LANGS.map((l) => {
    const isCur = l === lang;
    return `<li><a href="${path(key, l)}" hreflang="${l}" lang="${l}" aria-label="${esc(CONTENT[l].meta.langName)}"${isCur ? ' aria-current="true"' : ""}>${LANG_SHORT[l]}</a></li>`;
  }).join("");
  return `
<a class="skip-link" href="#contenu">${u.skip}</a>
<div class="topbar" role="note" aria-label="${esc(u.noticeLabel)}">
  <div class="container"><p>${u.privateNotice}</p></div>
</div>
<header class="site-header">
  <div class="container header-inner">
    ${wordmark(lang, u)}
    <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="primary-nav">${u.menu}<span class="nav-toggle-bars" aria-hidden="true"></span></button>
    <div class="primary-nav" id="primary-nav">
      <nav aria-label="${esc(u.navLabel)}">
        <ul class="nav-list">
          <li><details class="nav-services"><summary>${u.navServices}</summary><ul>${serviceItems}</ul></details></li>
          <li><a href="${path("tarifs", lang)}"${cur("tarifs")}>${c.pages.tarifs.h1}</a></li>
          <li><a href="${path("about", lang)}"${cur("about")}>${c.pages.about.h1}</a></li>
          <li><a href="${path("contact", lang)}"${cur("contact")}>${c.pages.contact.h1}</a></li>
        </ul>
      </nav>
      <ul class="lang-switch" aria-label="${esc(u.langLabel)}">${langLinks}</ul>
      <a class="btn btn-primary btn-sm header-cta" href="${path("rdv", lang)}">${u.ctaRdv}</a>
    </div>
  </div>
</header>`;
}
function footer(lang) {
  const c = CONTENT[lang];
  const u = c.ui;
  const year = new Date().getFullYear();
  return `
<footer class="site-footer">
  <div class="container">
    <div class="footer-grid">
      <div class="footer-brand">
        ${wordmark(lang, u)}
        <p>${c.meta.slogan}</p>
        <div class="contact-methods">
          <div class="contact-line">${icon("phone")}${phoneLink(c)}</div>
          <div class="contact-line">${icon("chat")}<a href="${SITE.whatsapp}" rel="noopener">WhatsApp</a>&nbsp;<span class="todo">${u.toReplace}</span></div>
        </div>
      </div>
      <div>
        <h2>${u.navServices}</h2>
        <ul>${SERVICES.map((s) => `<li><a href="${path(s.key, lang)}">${c.pages[s.key].h1}</a></li>`).join("")}</ul>
      </div>
      <div>
        <h2>${u.footerFirm}</h2>
        <ul>${["tarifs", "about", "rdv", "contact"].map((k) => `<li><a href="${path(k, lang)}">${c.pages[k].h1}</a></li>`).join("")}</ul>
      </div>
      <div>
        <h2>${u.footerLegal}</h2>
        <ul>${["mentions", "confidentialite", "cgv"].map((k) => `<li><a href="${path(k, lang)}">${c.pages[k].h1}</a></li>`).join("")}</ul>
      </div>
    </div>
    <div class="footer-legal">
      <p>${u.privateNotice}</p>
      <p>${u.noLegalAdvice}</p>
      <p>© ${year} ${SITE.name} — <span class="todo">${u.legalEntityTodo}</span></p>
    </div>
  </div>
</footer>
<nav class="mobile-actions" aria-label="${esc(u.quickActions)}">
  <a href="tel:${SITE.phoneE164}">${icon("phone")}${u.call}</a>
  <a href="${SITE.whatsapp}" rel="noopener">${icon("chat")}WhatsApp</a>
  <a href="${path("rdv", lang)}">${icon("calendar")}${u.rdvShort}</a>
</nav>`;
}

function ctaBand(lang) {
  const u = CONTENT[lang].ui;
  return `
<section class="cta-band on-dark" aria-labelledby="cta-title">
  <div class="container">
    <h2 id="cta-title">${u.ctaTitle}</h2>
    <div>
      <p>${u.ctaText}</p>
      <div class="btn-row">
        <a class="btn btn-light" href="${path("rdv", lang)}">${u.ctaRdv}</a>
        <a class="link-arrow" href="${path("contact", lang)}">${u.ctaContact}</a>
      </div>
    </div>
  </div>
</section>`;
}
function pageHero(lang, key, p, crumbs = []) {
  const u = CONTENT[lang].ui;
  const items = [`<li><a href="${path("home", lang)}">${u.home}</a></li>`, ...crumbs, `<li aria-current="page">${p.h1}</li>`];
  return `
<div class="page-hero${PAGE_PHOTO[key] ? " has-photo" : ""}">
  <div class="container page-hero-grid">
    <div>
      <nav class="breadcrumb" aria-label="${esc(u.breadcrumb)}"><ol>${items.join("")}</ol></nav>
      <h1>${p.h1}</h1>
      ${p.lead ? `<p class="lead">${p.lead}</p>` : ""}
    </div>
    ${PAGE_PHOTO[key] ? `<figure class="page-hero-photo">${photo(PAGE_PHOTO[key], lang, { eager: true, sizes: "(max-width: 52rem) 100vw, 40vw" })}</figure>` : ""}
  </div>
</div>`;
}

function layout(lang, key, meta, body, { cta = true } = {}) {
  return `${head(lang, key, meta)}
<body>
${header(lang, key)}
<main id="contenu" tabindex="-1">
${body}
</main>
${cta ? ctaBand(lang) : ""}
${footer(lang)}
</body>
</html>
`;
}

/* ---------- Formulaires ---------- */
function form(lang, kind) {
  const c = CONTENT[lang];
  const f = c.ui.form;
  const id = (n) => `${kind}-${n}`;
  const req = ` <span class="req" aria-hidden="true">*</span>`;
  const input = (name, label, type = "text", { required = false, autocomplete = "", hint = "", full = false } = {}) => `
      <div class="field${full ? " full" : ""}">
        <label for="${id(name)}">${label}${required ? req : ""}${hint ? `<span class="hint" id="${id(name)}-hint">${hint}</span>` : ""}</label>
        <input id="${id(name)}" name="${name}" type="${type}"${required ? " required" : ""}${autocomplete ? ` autocomplete="${autocomplete}"` : ""}${hint ? ` aria-describedby="${id(name)}-hint"` : ""}${type === "tel" ? ' dir="ltr" inputmode="tel"' : ""}${type === "email" ? ' dir="ltr"' : ""}>
      </div>`;
  const select = (name, label, options, { required = false, full = false } = {}) => `
      <div class="field${full ? " full" : ""}">
        <label for="${id(name)}">${label}${required ? req : ""}</label>
        <select id="${id(name)}" name="${name}"${required ? " required" : ""}>
          <option value="">${f.choose}</option>
          ${options.map((o) => `<option>${o}</option>`).join("")}
        </select>
      </div>`;
  const textarea = (name, label, { required = false, hint = "" } = {}) => `
      <div class="field full">
        <label for="${id(name)}">${label}${required ? req : ""}${hint ? `<span class="hint" id="${id(name)}-hint">${hint}</span>` : ""}</label>
        <textarea id="${id(name)}" name="${name}"${required ? " required" : ""}${hint ? ` aria-describedby="${id(name)}-hint"` : ""}></textarea>
      </div>`;
  const services = [...SERVICES.map((s) => c.pages[s.key].h1), f.other];

  let fields = "";
  if (kind === "contact") {
    fields =
      input("nom", f.name, "text", { required: true, autocomplete: "name" }) +
      input("email", f.email, "email", { required: true, autocomplete: "email" }) +
      input("telephone", f.phone, "tel", { autocomplete: "tel", hint: f.optional }) +
      select("langue", f.language, f.languages) +
      textarea("message", f.message, { required: true, hint: f.messageHint });
  } else if (kind === "rdv") {
    fields =
      input("nom", f.name, "text", { required: true, autocomplete: "name" }) +
      input("email", f.email, "email", { required: true, autocomplete: "email" }) +
      input("telephone", f.phone, "tel", { required: true, autocomplete: "tel" }) +
      select("demarche", f.procedure, services, { required: true }) +
      `
      <fieldset class="field full">
        <legend>${f.mode}</legend>
        <div class="choices">${f.modes.map((m, i) => `<label class="choice"><input type="radio" name="mode" value="${esc(m)}"${i === f.modes.length - 1 ? " checked" : ""}> ${m}</label>`).join("")}</div>
      </fieldset>` +
      select("langue", f.language, f.languages) +
      input("disponibilites", f.availability, "text", { hint: f.availabilityHint }) +
      textarea("message", f.situation, { hint: f.messageHint });
  } else if (kind === "devis") {
    fields =
      input("nom", f.name, "text", { required: true, autocomplete: "name" }) +
      input("email", f.email, "email", { required: true, autocomplete: "email" }) +
      input("telephone", f.phone, "tel", { autocomplete: "tel", hint: f.optional }) +
      select("demarche", f.procedure, services, { required: true }) +
      textarea("message", f.quoteDescription, { required: true, hint: f.messageHint });
  }

  return `
<form class="form-wrap" action="https://api.web3forms.com/submit" method="POST" data-web3forms novalidate>
  <input type="hidden" name="access_key" value="${SITE.web3formsKey}">
  <input type="hidden" name="subject" value="${esc(f.subjects[kind])} — ${esc(SITE.name)} (${lang.toUpperCase()})">
  <input type="hidden" name="from_name" value="${esc(SITE.name)} — site web">
  <input type="hidden" name="formulaire" value="${kind}">
  <input type="hidden" name="langue_page" value="${lang}">
  <div class="hp" aria-hidden="true"><label>Ne pas remplir <input type="checkbox" name="botcheck" tabindex="-1" autocomplete="off"></label></div>
  <p class="form-note">${f.requiredNote}</p>
  <div class="form-grid">${fields}
    <div class="full notice">
      <p class="notice-title">${f.sensitiveTitle}</p>
      <p>${f.sensitiveText}</p>
    </div>
    <div class="full consent">
      <input type="checkbox" id="${id("consentement")}" name="consentement" value="oui" required>
      <label for="${id("consentement")}">${f.consent.replace("{privacy}", path("confidentialite", lang))}${req}</label>
    </div>
    <div class="full form-actions">
      <button class="btn btn-primary" type="submit">${f.submit[kind]}</button>
    </div>
  </div>
  <p class="form-status" role="status" aria-live="polite" tabindex="-1"></p>
</form>`;
}

/* ---------- Pages ---------- */
function renderHome(lang) {
  const c = CONTENT[lang];
  const p = c.pages.home;
  const u = c.ui;
  const index = SERVICES.map(
    (s, i) => `
          <li><a href="${path(s.key, lang)}">
            <span class="index-num">${String(i + 1).padStart(2, "0")}</span>
            <span class="index-body"><span class="index-title">${c.pages[s.key].h1}</span><span class="index-text">${c.pages[s.key].summary}</span></span>
          </a></li>`
  ).join("");
  const row = (id, title, intro, content, cls = "") => `
<section class="row${cls}" aria-labelledby="${id}">
  <div class="container row-grid">
    <div class="row-head"><h2 id="${id}">${title}</h2>${intro ? `<p>${intro}</p>` : ""}</div>
    <div class="row-body">${content}</div>
  </div>
</section>`;
  const steps = `<ol class="steps">${p.steps.map((s, i) => `<li><span class="step-label">${u.step} ${i + 1}</span><h3>${s.title}</h3><p>${s.text}</p></li>`).join("")}</ol>`;
  const scope = `<div class="scope">
        <div><h3 class="col-label">${u.svc.do}</h3>${list(p.do)}</div>
        <div><h3 class="col-label">${u.svc.dont}</h3>${list(p.dont, "rule-list is-no")}</div>
      </div>`;
  const values = `<dl class="values">${p.values.map((v) => `<div><dt>${v.title}</dt><dd>${v.text}</dd></div>`).join("")}</dl>`;
  const langs = `<p class="trio"><span lang="fr">Français</span><span lang="ar">العربية</span><span lang="en">English</span></p><p>${p.langText}</p><p><a class="link-arrow" href="${path("traduction", lang)}">${p.langLink}</a></p>`;
  const body = `
<section class="hero">
  <div class="hero-grid">
    <div class="hero-main">
      <p class="kicker">${p.eyebrow}</p>
      <h1>${p.h1}</h1>
      <p class="lead">${p.lead}</p>
      <div class="btn-row">
        <a class="btn btn-primary" href="${path("rdv", lang)}">${u.ctaRdv}</a>
        <a class="link-arrow" href="#demarches">${p.ctaServices}</a>
      </div>
    </div>
    <figure class="hero-photo">${photo("pont-paris", lang, { eager: true, sizes: "(max-width: 60rem) 100vw, 50vw" })}</figure>
  </div>
</section>

<section class="row row-index" id="demarches" aria-labelledby="index-title">
  <div class="container row-grid">
    <div class="row-head"><h2 id="index-title">${p.servicesTitle}</h2><p>${p.servicesText}</p></div>
    <ol class="index">${index}
    </ol>
  </div>
</section>

<section class="statement on-dark" aria-labelledby="free-title">
  <figure class="statement-photo">${photo("signature", lang, { sizes: "(max-width: 52rem) 100vw, 50vw" })}</figure>
  <div class="statement-text">
    <h2 id="free-title">${p.freeTitle}</h2>
    <p>${p.freeText}</p>
  </div>
</section>
${row("steps-title", p.stepsTitle, "", steps)}
${row("scope-title", p.scopeTitle, p.scopeText, scope)}
${row("values-title", p.valuesTitle, "", values)}
<section class="row row-photo" aria-labelledby="lang-title">
  <div class="container row-grid">
    <figure class="row-figure">${photo("bureau-notes", lang, { sizes: "(max-width: 52rem) 100vw, 33vw" })}</figure>
    <div class="row-body"><h2 id="lang-title">${p.langTitle}</h2>${langs}</div>
  </div>
</section>`;
  return layout(lang, "home", p, body);
}
function renderService(lang, key) {
  const c = CONTENT[lang];
  const p = c.pages[key];
  const u = c.ui;
  const s = u.svc;
  const sources = p.sources
    .map((src) => `<li><a href="${src.url}" rel="noopener" target="_blank">${src.label}<span class="visually-hidden"> ${u.newTab}</span></a> <span class="host">${new URL(src.url).hostname}</span></li>`)
    .join("");
  const crumbs = [`<li><a href="${path("home", lang)}#demarches">${u.navServices}</a></li>`];
  const body = `
${pageHero(lang, key, p, crumbs)}
<div class="section">
  <div class="container service-layout">
    <div class="prose">
      ${p.intro ? `<div class="notice notice-legal"><p>${p.intro}</p></div>` : ""}
      <h2>${s.audience}</h2>
      ${list(p.audience, "doc-list")}
      ${p.cases ? `<h2>${p.casesTitle || s.cases}</h2><div class="cases">${p.cases.map((cs) => `<div class="case"><h3>${cs.title}</h3><p>${cs.text}</p></div>`).join("")}</div>` : ""}
      ${p.partner ? partnerBlock(lang, p.partner) : ""}
      <h2>${s.scope}</h2>
      <div class="split">
        <div><h3>${s.do}</h3>${list(p.do)}</div>
        <div><h3>${s.dont}</h3>${list(p.dont, "rule-list is-no")}</div>
      </div>
      <h2>${p.docsTitle || s.docs}</h2>
      ${list(p.docs, "doc-list")}
      <div class="notice"><p class="notice-title">${s.docsNoteTitle}</p><p>${p.docsNote || s.docsNote}</p></div>
      <h2>${s.sources}</h2>
      <p>${s.sourcesText}</p>
      <ul class="source-links">${sources}</ul>
      <div class="notice notice-legal"><p>${u.noLegalAdvice}</p></div>
    </div>
    <aside class="service-aside" aria-label="${esc(u.asideLabel)}">
      <div class="aside-box aside-dark on-dark">
        <h2>${s.asideTitle}</h2>
        <p>${s.asideText}</p>
        <a class="btn btn-gold" href="${path("rdv", lang)}">${u.ctaRdv}</a>
        <a class="btn btn-outline" href="${path("tarifs", lang)}#devis">${u.ctaQuote}</a>
      </div>
      <div class="aside-box">
        <h2>${s.freeTitle}</h2>
        <p>${s.freeText}</p>
      </div>
      <div class="aside-box contact-methods">
        <div class="contact-line">${icon("phone")}${phoneLink(c)}</div>
        <div class="contact-line">${icon("chat")}<a href="${SITE.whatsapp}" rel="noopener">WhatsApp</a></div>
      </div>
    </aside>
  </div>
</div>`;
  return layout(lang, key, p, body);
}

function partnerBlock(lang, pt) {
  return `
      <h2>${pt.title}</h2>
      <div class="partner">
        <div>
          <h3 lang="fr" dir="ltr">${pt.name}</h3>
          <p>${pt.text}</p>
          <p><a href="${pt.url}" rel="noopener" target="_blank"><span dir="ltr">${new URL(pt.url).hostname}</span><span class="visually-hidden"> ${CONTENT[lang].ui.newTab}</span></a></p>
          <p class="form-note">${pt.note}</p>
        </div>
      </div>`;
}

function renderTarifs(lang) {
  const c = CONTENT[lang];
  const p = c.pages.tarifs;
  const u = c.ui;
  const plans = p.plans
    .map(
      (pl, i) => `
      <article class="price-card${i === 2 ? " price-card-featured" : ""}">
        <h3>${pl.title}</h3>
        <p>${pl.text}</p>
        <p class="price"><span class="todo">${p.priceTodo}</span></p>
        ${list(pl.features)}
        <a class="btn ${i === 2 ? "btn-primary" : "btn-outline"}" href="#devis">${u.ctaQuote}</a>
      </article>`
    )
    .join("");
  const body = `
${pageHero(lang, "tarifs", p)}
<section class="section" aria-labelledby="plans-title">
  <div class="container">
    <p class="todo todo-block measure">${p.todoNotice}</p>
    <h2 id="plans-title" class="visually-hidden">${p.plansTitle}</h2>
    <div class="pricing">${plans}</div>
  </div>
</section>
<section class="section section-grey" aria-labelledby="good-title">
  <div class="container prose">
    <h2 id="good-title">${p.goodTitle}</h2>
    ${list(p.good)}
  </div>
</section>
<section class="section" id="devis" aria-labelledby="quote-title">
  <div class="container">
    <div class="section-head"><h2 id="quote-title">${p.quoteTitle}</h2><p>${p.quoteText}</p></div>
    ${form(lang, "devis")}
  </div>
</section>`;
  return layout(lang, "tarifs", p, body);
}

function renderAbout(lang) {
  const c = CONTENT[lang];
  const p = c.pages.about;
  const values = c.pages.home.values.map((v) => `<article><h3>${v.title}</h3><p>${v.text}</p></article>`).join("");
  const body = `
${pageHero(lang, "about", p)}
<section class="section">
  <div class="container prose">
    ${p.sections.map((s) => `<h2>${s.title}</h2>${s.html}`).join("\n")}
  </div>
</section>
<section class="section section-grey" aria-labelledby="values-title">
  <div class="container">
    <div class="section-head"><h2 id="values-title">${c.pages.home.valuesTitle}</h2></div>
    <div class="values">${values}</div>
  </div>
</section>`;
  return layout(lang, "about", p, body);
}

function contactAside(lang) {
  const c = CONTENT[lang];
  const u = c.ui;
  return `
      <div class="aside-box contact-methods">
        <h2>${u.directContact}</h2>
        <div class="contact-line">${icon("phone")}${phoneLink(c)}</div>
        <div class="contact-line">${icon("chat")}<a href="${SITE.whatsapp}" rel="noopener">WhatsApp</a>&nbsp;<span class="todo">${u.toReplace}</span></div>
        <div class="contact-line">${icon("mail")}<span class="todo">${u.emailTodo}</span></div>
        <div class="contact-line">${icon("clock")}<span class="todo">${u.hoursTodo}</span></div>
        <div class="contact-line">${icon("pin")}<span class="todo">${u.addressTodo}</span></div>
      </div>`;
}

function renderRdv(lang) {
  const c = CONTENT[lang];
  const p = c.pages.rdv;
  const body = `
${pageHero(lang, "rdv", p)}
<section class="section">
  <div class="container service-layout">
    <div>${form(lang, "rdv")}</div>
    <aside class="service-aside" aria-label="${esc(c.ui.asideLabel)}">
      <div class="aside-box">
        <h2>${p.howTitle}</h2>
        <ol>${p.how.map((h) => `<li>${h}</li>`).join("")}</ol>
        <p><span class="todo">${p.howTodo}</span></p>
      </div>
      ${contactAside(lang)}
    </aside>
  </div>
</section>`;
  return layout(lang, "rdv", p, body, { cta: false });
}

function renderContact(lang) {
  const c = CONTENT[lang];
  const p = c.pages.contact;
  const body = `
${pageHero(lang, "contact", p)}
<section class="section">
  <div class="container service-layout">
    <div>${form(lang, "contact")}</div>
    <aside class="service-aside" aria-label="${esc(c.ui.asideLabel)}">
      ${contactAside(lang)}
      <div class="aside-box">
        <h2>${p.rdvTitle}</h2>
        <p>${p.rdvText}</p>
        <a class="btn btn-primary" href="${path("rdv", lang)}">${c.ui.ctaRdv}</a>
      </div>
    </aside>
  </div>
</section>`;
  return layout(lang, "contact", p, body, { cta: false });
}

function renderLegal(lang, key) {
  const c = CONTENT[lang];
  const p = c.pages[key];
  const body = `
${pageHero(lang, key, p)}
<section class="section">
  <div class="container prose">
    <p class="draft-banner">${c.ui.draftBanner}</p>
    ${c.ui.frenchPrevails ? `<p class="notice">${c.ui.frenchPrevails}</p>` : ""}
    ${p.body}
    ${key === "mentions" ? `<h2>${c.ui.photoCreditTitle}</h2><p>${c.ui.photoCredit}</p>` : ""}
  </div>
</section>`;
  return layout(lang, key, p, body, { cta: false });
}

const RENDER = {
  home: (l) => renderHome(l),
  service: (l, k) => renderService(l, k),
  tarifs: (l) => renderTarifs(l),
  about: (l) => renderAbout(l),
  rdv: (l) => renderRdv(l),
  contact: (l) => renderContact(l),
  legal: (l, k) => renderLegal(l, k),
};

/* ---------- 404 ---------- */
function render404() {
  const blocks = LANGS.map((l) => {
    const c = CONTENT[l];
    return `<div lang="${l}" dir="${c.meta.dir}" class="case"><h2>${c.ui.notFoundTitle}</h2><p>${c.ui.notFoundText}</p><p><a href="${path("home", l)}">${c.ui.backHome}</a></p></div>`;
  }).join("");
  const meta = { title: `Page introuvable — ${SITE.name}`, description: "Page introuvable." };
  return `${head("fr", "home", meta).replace(/<link rel="canonical"[^>]*>\n\s*/, "").replace(/<link rel="alternate"[^>]*>\n\s*/g, "")}
<body>
${header("fr", "home")}
<main id="contenu" tabindex="-1">
<div class="page-hero"><div class="container"><p class="label">404</p><h1>Page introuvable</h1></div></div>
<section class="section"><div class="container cases">${blocks}</div></section>
</main>
${footer("fr")}
</body>
</html>
`.replace('<meta name="viewport"', '<meta name="robots" content="noindex">\n  <meta name="viewport"');
}

/* ---------- Sitemap ---------- */
function sitemap() {
  const urls = PAGES.flatMap((p) =>
    LANGS.map((l) => {
      const alts = LANGS.map((a) => `    <xhtml:link rel="alternate" hreflang="${a}" href="${abs(path(p.key, a))}"/>`).join("\n");
      return `  <url>\n    <loc>${abs(path(p.key, l))}</loc>\n${alts}\n    <xhtml:link rel="alternate" hreflang="x-default" href="${abs(path(p.key, "fr"))}"/>\n  </url>`;
    })
  );
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join("\n")}\n</urlset>\n`;
}

/* ---------- Écriture ---------- */
function write(rel, content) {
  const target = join(ROOT, rel);
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, content);
}

let count = 0;
for (const lang of LANGS) {
  for (const p of PAGES) {
    const c = CONTENT[lang].pages[p.key];
    if (!c) throw new Error(`Contenu manquant : ${lang}/${p.key}`);
    if (stripTags(c.title).length > 70) console.warn(`⚠ title long (${stripTags(c.title).length}) : ${lang}/${p.key}`);
    write(file(p.key, lang), RENDER[p.type](lang, p.key));
    count++;
  }
}
write("404.html", render404());
write("sitemap.xml", sitemap());
write("robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${SITE.url}/sitemap.xml\n`);
console.log(`${count} pages générées + 404.html, sitemap.xml, robots.txt (domaine : ${SITE.url})`);
