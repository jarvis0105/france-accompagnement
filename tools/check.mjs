#!/usr/bin/env node
/**
 * Vérification automatique du site (Playwright) :
 *  - toutes les pages FR/AR/EN en 1440 px et sur iPhone 13 ;
 *  - absence de débordement horizontal, d'erreur console et de ressource introuvable ;
 *  - liens internes valides ;
 *  - formulaires : envoi simulé vers Web3Forms (succès, erreur, consentement manquant).
 *
 *   node tools/check.mjs [dossier-captures]
 */
import { createServer } from "node:http";
import { readFile, stat, mkdir } from "node:fs/promises";
import { createRequire } from "node:module";
import { dirname, join, extname } from "node:path";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const { chromium, devices } = require("playwright");
const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const SHOTS = process.argv[2] || null;

/* Serveur statique imitant Vercel « cleanUrls » */
const TYPES = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".svg": "image/svg+xml", ".png": "image/png", ".ico": "image/x-icon", ".woff2": "font/woff2", ".xml": "application/xml", ".txt": "text/plain" };
async function resolveFile(urlPath) {
  const clean = decodeURIComponent(urlPath.split("?")[0].split("#")[0]).replace(/\/+$/, "") || "/";
  const candidates = clean === "/" ? ["index.html"] : [clean.slice(1), `${clean.slice(1)}.html`, `${clean.slice(1)}/index.html`];
  for (const c of candidates) {
    const f = join(ROOT, c);
    if (!f.startsWith(ROOT)) return null;
    try { if ((await stat(f)).isFile()) return f; } catch {}
  }
  return null;
}
const server = createServer(async (req, res) => {
  const f = await resolveFile(req.url);
  if (!f) { res.writeHead(404, { "content-type": TYPES[".html"] }); res.end(await readFile(join(ROOT, "404.html"))); return; }
  res.writeHead(200, { "content-type": TYPES[extname(f)] || "application/octet-stream" });
  res.end(await readFile(f));
});
await new Promise((r) => server.listen(0, r));
const BASE = `http://localhost:${server.address().port}`;

/* Liste des pages à partir du sitemap */
const sitemap = await readFile(join(ROOT, "sitemap.xml"), "utf8");
const pages = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);

const problems = [];
const browser = await chromium.launch();
const profiles = [
  { name: "desktop-1440", options: { viewport: { width: 1440, height: 900 } } },
  { name: "iphone-13", options: { ...devices["iPhone 13"] } },
];
const SHOT_PAGES = new Set(["/", "/en", "/ar", "/sejour-en-france", "/en/residence-permits", "/ar/residence-permits", "/tarifs", "/ar/pricing", "/rendez-vous", "/ar/appointment", "/en/contact", "/traduction-interpretariat"]);
if (SHOTS) await mkdir(SHOTS, { recursive: true });

const internalLinks = new Set();
for (const profile of profiles) {
  const context = await browser.newContext(profile.options);
  // Aucun appel réseau externe pendant les tests
  await context.route(/^https?:\/\/(?!localhost)/, (route) => route.abort());
  for (const p of pages) {
    const page = await context.newPage();
    const errors = [];
    page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("response", (r) => { if (r.url().startsWith(BASE) && r.status() >= 400) errors.push(`${r.status()} ${r.url()}`); });
    await page.goto(BASE + p, { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    const m = await page.evaluate(() => ({
      sw: document.documentElement.scrollWidth,
      cw: document.documentElement.clientWidth,
      lang: document.documentElement.lang,
      dir: document.documentElement.dir,
      h1: document.querySelectorAll("h1").length,
      title: document.title,
      canonical: document.querySelector('link[rel="canonical"]')?.href,
      hreflang: document.querySelectorAll('link[rel="alternate"][hreflang]').length,
      links: [...document.querySelectorAll("a[href^='/']")].map((a) => a.getAttribute("href")),
    }));
    m.links.forEach((l) => internalLinks.add(l.split("#")[0]));
    if (m.sw > m.cw) problems.push(`[${profile.name}] ${p} : débordement horizontal (${m.sw} > ${m.cw})`);
    if (m.h1 !== 1) problems.push(`[${profile.name}] ${p} : ${m.h1} balises h1`);
    if (m.hreflang !== 4) problems.push(`[${profile.name}] ${p} : ${m.hreflang} liens hreflang`);
    const expectedLang = p.startsWith("/ar") ? "ar" : p.startsWith("/en") ? "en" : "fr";
    if (m.lang !== expectedLang || m.dir !== (expectedLang === "ar" ? "rtl" : "ltr")) problems.push(`${p} : lang/dir incorrects (${m.lang}/${m.dir})`);
    errors.forEach((e) => problems.push(`[${profile.name}] ${p} : ${e}`));
    if (SHOTS && SHOT_PAGES.has(p)) {
      const name = (p === "/" ? "fr-accueil" : p.slice(1).replace(/\//g, "-")) + `--${profile.name}.png`;
      await page.screenshot({ path: join(SHOTS, name), fullPage: true });
    }
    await page.close();
  }
  await context.close();
}

/* Liens internes */
for (const l of internalLinks) {
  if (!(await resolveFile(l))) problems.push(`Lien interne cassé : ${l}`);
}

/* Formulaires */
async function formTest(path, { response, consent = true, expect }) {
  const context = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  await context.route(/^https?:\/\/(?!localhost)/, (route) => route.abort());
  let payload = null;
  await context.route("https://api.web3forms.com/submit", (route) => {
    payload = JSON.parse(route.request().postData());
    route.fulfill(response);
  });
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto(BASE + path);
  const form = page.locator("form[data-web3forms]");
  await form.locator('input[name="nom"]').fill("Test Automatique");
  await form.locator('input[name="email"]').fill("test@example.com");
  if (await form.locator('input[name="telephone"]').count()) await form.locator('input[name="telephone"]').fill("+33 1 99 00 00 00");
  if (await form.locator('select[name="demarche"]').count()) await form.locator('select[name="demarche"]').selectOption({ index: 1 });
  await form.locator('textarea[name="message"]').fill("Message de test, sans données sensibles.");
  if (consent) await form.locator('input[name="consentement"]').check();
  await form.locator('button[type="submit"]').click();
  const status = form.locator(".form-status");
  await page.waitForFunction((el) => el.textContent.trim() && !el.textContent.includes("…"), await status.elementHandle(), { timeout: 5000 }).catch(() => {});
  const text = (await status.textContent()).trim();
  const cls = await status.getAttribute("class");
  const ok = cls.includes(expect.cls) && text.includes(expect.text);
  console.log(`${ok ? "✔" : "✘"} formulaire ${path} (${expect.label}) → « ${text} »`);
  if (!ok) problems.push(`Formulaire ${path} (${expect.label}) : résultat inattendu « ${text} »`);
  if (expect.cls === "is-success") {
    if (!payload || payload.access_key !== "A_REMPLACER_PAR_LA_CLE_WEB3FORMS" || payload.botcheck) problems.push(`Formulaire ${path} : charge utile incorrecte`);
    if (payload && payload.consentement !== "oui") problems.push(`Formulaire ${path} : consentement absent de la charge utile`);
  }
  if (!consent && payload) problems.push(`Formulaire ${path} : envoyé sans consentement`);
  errors.forEach((e) => problems.push(`Formulaire ${path} : ${e}`));
  await context.close();
}
const okResponse = { status: 200, contentType: "application/json", body: JSON.stringify({ success: true, message: "Email sent successfully!" }) };
const koResponse = { status: 500, contentType: "application/json", body: JSON.stringify({ success: false, message: "Server error" }) };
await formTest("/rendez-vous", { response: okResponse, expect: { label: "succès FR", cls: "is-success", text: "Merci" } });
await formTest("/contact", { response: koResponse, expect: { label: "erreur FR", cls: "is-error", text: "L'envoi a échoué" } });
await formTest("/tarifs", { response: okResponse, consent: false, expect: { label: "sans consentement FR", cls: "is-error", text: "consentement" } });
await formTest("/ar/appointment", { response: okResponse, expect: { label: "succès AR", cls: "is-success", text: "شكرًا" } });
await formTest("/ar/contact", { response: koResponse, expect: { label: "erreur AR", cls: "is-error", text: "تعذّر الإرسال" } });
await formTest("/en/pricing", { response: okResponse, expect: { label: "succès EN", cls: "is-success", text: "Thank you" } });

/* Menu mobile */
{
  const context = await browser.newContext({ ...devices["iPhone 13"] });
  await context.route(/^https?:\/\/(?!localhost)/, (route) => route.abort());
  const page = await context.newPage();
  await page.goto(BASE + "/ar");
  await page.click(".nav-toggle");
  const visible = await page.isVisible("#primary-nav .lang-switch");
  const expanded = await page.getAttribute(".nav-toggle", "aria-expanded");
  if (!visible || expanded !== "true") problems.push("Menu mobile : ouverture défaillante");
  else console.log("✔ menu mobile (AR)");
  if (SHOTS) await page.screenshot({ path: join(SHOTS, "ar-menu-ouvert--iphone-13.png") });
  await context.close();
}

await browser.close();
server.close();

console.log(`\n${pages.length} pages × ${profiles.length} profils vérifiées, ${internalLinks.size} liens internes.`);
if (problems.length) {
  console.log(`\n${problems.length} problème(s) :\n- ` + problems.join("\n- "));
  process.exit(1);
}
console.log("Aucun problème détecté.");
