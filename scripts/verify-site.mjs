// Checks the built pages: languages, links to files in this repository, pictures and fixed addresses.
import { readFile, access } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const locales = ["en", "tr", "de", "fr", "es", "pt-BR", "ja"];
const failures = [];
let links = 0;

function check(condition, message) {
  if (!condition) failures.push(message);
}

const exists = (file) => access(file).then(() => true, () => false);

async function checkFiles(name, folder, html) {
  const single = [...html.matchAll(/(?:href|src)="([^"]+)"/g)].map((match) => match[1]);
  const sets = [...html.matchAll(/srcset="([^"]+)"/g)].flatMap((match) => match[1].split(",").map((item) => item.trim().split(" ")[0]));
  for (const address of [...single, ...sets]) {
    if (/^(https?:|mailto:)/.test(address)) continue;
    const [target, anchor] = address.replace(/^\/kept-support\//, `${root}/`).split("#");
    let file = target ? path.resolve(folder, target) : path.join(folder, name);
    if (target.endsWith("/")) file = path.join(file, "index.html");
    links += 1;
    if (!(await exists(file))) { failures.push(`${name}: nothing at ${address}`); continue; }
    if (anchor) check((await readFile(file, "utf8")).includes(`id="${anchor}"`), `${name}: no place called ${anchor} in ${address}`);
  }
  for (const [tag] of html.matchAll(/<img [^>]+>/g)) {
    check(/ alt="/.test(tag) && / width="\d+"/.test(tag) && / height="\d+"/.test(tag), `${name}: picture without alt or size: ${tag.slice(0, 80)}`);
  }
}

for (const locale of locales) {
  const folder = locale === "en" ? root : path.join(root, locale);
  const html = await readFile(path.join(folder, "index.html"), "utf8");
  check(html.includes(`<html lang="${locale}"`), `${locale}: incorrect lang attribute`);
  check(!html.includes("{{"), `${locale}: unresolved template placeholder`);
  check((html.match(/rel="alternate" hreflang=/g) || []).length === 8, `${locale}: incomplete hreflang set`);
  try { JSON.parse(html.match(/<script type="application\/ld\+json">(.+?)<\/script>/s)[1]); }
  catch { failures.push(`${locale}: structured data missing or broken`); }
  await checkFiles("index.html", folder, html);
}

const pages = {};
for (const name of ["support.html", "privacy.html", "404.html"]) {
  pages[name] = await readFile(path.join(root, name), "utf8");
  await checkFiles(name, root, pages[name]);
}
for (const file of ["robots.txt", "sitemap.xml", "assets/retype-social-preview.png"]) {
  check(await exists(path.join(root, file)), `missing required file: ${file}`);
}

// The app and the App Store link to these two pages.
check(pages["support.html"].includes('href="./support.html"'), "support page lacks stable self-link");
check(pages["privacy.html"].includes('href="./support.html"'), "privacy page does not link to Support");
check(pages["privacy.html"].includes("GitHub Pages"), "privacy page does not name the web host");

if (failures.length) {
  console.error(failures.map((failure) => `FAIL ${failure}`).join("\n"));
  process.exit(1);
}

console.log(`Verified ${locales.length} languages, 3 more pages and ${links} links to local files.`);
