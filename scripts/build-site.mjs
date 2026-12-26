// Writes the landing page in every language, sitemap.xml and robots.txt.
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { locales } from "../_site-src/locales.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const template = await readFile(path.join(root, "_site-src", "index.template.html"), "utf8");
const siteUrl = process.env.KEPT_SITE_URL || "https://yunusislegel-kept.github.io/kept-support";
const appStore = "https://apps.apple.com/app/id6772479708";

const languages = {
  en: { name: "English", og: "en_US" },
  tr: { name: "Türkçe", og: "tr_TR" },
  de: { name: "Deutsch", og: "de_DE" },
  fr: { name: "Français", og: "fr_FR" },
  es: { name: "Español", og: "es_ES" },
  "pt-BR": { name: "Português", og: "pt_BR" },
  ja: { name: "日本語", og: "ja_JP" }
};
const codes = Object.keys(languages);

// Width and height of the pictures in assets/pictures, in pixels.
const pictures = JSON.parse(await readFile(path.join(root, "assets", "pictures", "sizes.json"), "utf8"));

const escape = (text) => String(text)
  .replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
const pageUrl = (code) => (code === "en" ? `${siteUrl}/` : `${siteUrl}/${code}/`);

function build(code) {
  const copy = locales[code];
  const base = code === "en" ? "./" : "../";
  const text = (key) => key.split(".").reduce((value, part) => value?.[part], copy)
    ?? (() => { throw new Error(`${code}: no text for ${key}`); })();

  function picture(name, altKey) {
    const [width, height] = pictures[name];
    const file = (size) => `${base}assets/pictures/${code}/${name}${size}.webp`;
    const first = name === "pdf";
    const sizes = first ? "(max-width: 1208px) 95vw, 1160px" : "(max-width: 860px) 95vw, 752px";
    return `<img class="window" src="${file("")}" srcset="${file("-small")} ${width / 2}w, ${file("")} ${width}w" sizes="${sizes}"`
      + ` width="${width / 2}" height="${height / 2}" alt="${escape(text(altKey))}"${first ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async">`;
  }

  const markup = {
    hreflangLinks: [...codes.map((other) => [other, other]), ["x-default", "en"]]
      .map(([label, other]) => `<link rel="alternate" hreflang="${label}" href="${pageUrl(other)}">`).join("\n  "),
    ogLocaleAlternates: codes.filter((other) => other !== code)
      .map((other) => `<meta property="og:locale:alternate" content="${languages[other].og}">`).join("\n  "),
    languageLinks: codes.map((other) => `<li><a href="${base}${other === "en" ? "" : `${other}/`}" lang="${other}" hreflang="${other}"`
      + `${other === code ? ' aria-current="page"' : ""}>${languages[other].name}</a></li>`).join("\n          "),
    structuredData: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: "Retype: PDF Editor & Clipboard",
      alternateName: ["Retype", "Kept"],
      applicationCategory: "ProductivityApplication",
      operatingSystem: "macOS 13.0 or later",
      url: pageUrl(code),
      downloadUrl: appStore,
      image: `${siteUrl}/assets/retype-icon.png`,
      screenshot: `${siteUrl}/assets/pictures/${code}/pdf.webp`,
      description: copy.meta.description,
      inLanguage: code,
      author: { "@type": "Person", name: "Yunus İşlegel" },
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD", category: "Free download with an optional one-time in-app purchase" }
    }).replaceAll("<", "\\u003c")
  };
  const values = { lang: code, base, siteUrl, appStore, canonical: pageUrl(code), ogLocale: languages[code].og, languageName: languages[code].name };

  return template.replace(/^( *)\{\{(\w+):([^}]+)\}\}|\{\{([^}]+)\}\}/gm, (_, indent = "", kind, argument, key) => {
    const lines = (items) => items.map((item) => indent + item).join("\n");
    switch (kind) {
      case "picture": return indent + picture(...argument.split(":"));
      case "list": return lines(text(argument).map((item) => `<li>${escape(item)}</li>`));
      case "facts": return lines(text(argument).map(([title, body]) => `<div><h3>${escape(title)}</h3><p>${escape(body)}</p></div>`));
      case "questions": return lines(text(argument).map(([question, answer]) => `<details><summary>${escape(question)}</summary><p>${escape(answer)}</p></details>`));
    }
    return markup[key] ?? escape(values[key] ?? text(key));
  });
}

for (const code of codes) {
  const folder = code === "en" ? root : path.join(root, code);
  await mkdir(folder, { recursive: true });
  await writeFile(path.join(folder, "index.html"), build(code));
}

const addresses = [...codes.map(pageUrl), `${siteUrl}/support.html`, `${siteUrl}/privacy.html`];
await writeFile(path.join(root, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${addresses.map((url) => `  <url><loc>${url}</loc></url>`).join("\n")}\n</urlset>\n`);
await writeFile(path.join(root, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`);
console.log(`Built the landing page in ${codes.length} languages for ${siteUrl}`);
