import fs from "node:fs";
import path from "node:path";

const dist = path.resolve("dist");
const domain = "https://amamentacao.doutoraescola.com.br";
const indexNowKey = "c83aca930c7414b8c755811a36deef8b";

function walk(dir) {
  let out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out = out.concat(walk(full));
    else if (entry.name === "index.html") out.push(full);
  }
  return out;
}

function attr(html, pattern) {
  return (html.match(pattern) || [])[1] || "";
}

const files = walk(dist);
const rows = [];
let problems = 0;

function report(condition, message) {
  if (!condition) return;
  console.log(message);
  problems += 1;
}

for (const file of files) {
  const html = fs.readFileSync(file, "utf8");
  const rel = path.relative(dist, path.dirname(file)).split(path.sep).join("/");
  const url = rel === "" ? "/" : `/${rel}/`;
  const title = attr(html, /<title>([^<]*)<\/title>/);
  const desc = attr(html, /<meta name="description" content="([^"]*)"/);
  const robots = attr(html, /<meta name="robots" content="([^"]*)"/);
  const h1s = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/g)].map((match) =>
    match[1].replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim()
  );
  const canonical = attr(html, /<link rel="canonical" href="([^"]*)"/);
  const noindex = robots.includes("noindex");
  let schemaOk = false;
  let schemaTypes = [];
  const schemaMatch = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  if (schemaMatch) {
    try {
      const parsed = JSON.parse(schemaMatch[1]);
      schemaOk = parsed["@context"] === "https://schema.org" && Array.isArray(parsed["@graph"]);
      schemaTypes = parsed["@graph"].flatMap((node) => (Array.isArray(node["@type"]) ? node["@type"] : [node["@type"]]));
    } catch {
      schemaOk = false;
    }
  }

  rows.push({
    url,
    title,
    tlen: [...title].length,
    desc,
    dlen: [...desc].length,
    h1Count: h1s.length,
    h1: h1s[0] || "",
    canonicalOk: canonical === `${domain}${url}`,
    noindex,
    ogImage: html.includes('property="og:image"'),
    ogTitle: html.includes('property="og:title"'),
    twitterCard: html.includes('name="twitter:card"'),
    hreflang: html.includes('hreflang="pt-BR"'),
    schemaOk,
    hasMedical: schemaTypes.includes("MedicalBusiness"),
    hasPerson: schemaTypes.includes("Person"),
    hasWebPage: schemaTypes.includes("WebPage") || schemaTypes.includes("MedicalWebPage"),
    hasFaqSchema: schemaTypes.includes("FAQPage"),
    hasBreadcrumbSchema: schemaTypes.includes("BreadcrumbList"),
    hasArticleSchema: schemaTypes.includes("Article"),
    hasAggregateRating: html.includes("AggregateRating"),
    waCount: (html.match(/data-wa-origem/g) || []).length,
    htmlLang: html.includes('lang="pt-BR"'),
    viewport: html.includes('name="viewport"'),
    html,
  });
}

console.log(`Páginas auditadas: ${rows.length}`);
console.log("\n=== PROBLEMAS ===");

for (const row of rows) {
  report(row.tlen > 60, `[title>60] ${row.tlen} ${row.url} :: ${row.title}`);
  report(row.tlen === 0, `[sem title] ${row.url}`);
  report(row.dlen > 155, `[desc>155] ${row.dlen} ${row.url} :: ${row.desc}`);
  report(row.dlen < 70, `[desc<70] ${row.dlen} ${row.url} :: ${row.desc}`);
  report(row.h1Count !== 1, `[h1!=1] ${row.h1Count} ${row.url}`);
  report(!row.canonicalOk, `[canonical] ${row.url}`);
  report(!row.ogImage, `[sem og:image] ${row.url}`);
  report(!row.ogTitle, `[sem og:title] ${row.url}`);
  report(!row.twitterCard, `[sem twitter:card] ${row.url}`);
  report(!row.hreflang, `[sem hreflang] ${row.url}`);
  report(!row.schemaOk, `[schema invalido] ${row.url}`);
  report(!row.hasMedical, `[sem MedicalBusiness] ${row.url}`);
  report(!row.hasPerson, `[sem Person] ${row.url}`);
  report(!row.hasWebPage, `[sem WebPage] ${row.url}`);
  report(row.hasAggregateRating, `[AggregateRating PROIBIDO] ${row.url}`);
  report(row.waCount === 0, `[sem CTA whatsapp rastreado] ${row.url}`);
  report(!row.htmlLang, `[sem lang pt-BR] ${row.url}`);
  report(!row.viewport, `[sem viewport] ${row.url}`);
  if (row.url === "/404/") report(!row.noindex, "[404 precisa de noindex]");
  else report(row.noindex, `[noindex indevido] ${row.url}`);
  if (row.url !== "/" && row.url !== "/404/") {
    report(!row.hasBreadcrumbSchema, `[sem BreadcrumbList] ${row.url}`);
  }
  if (row.url.startsWith("/blog/") && row.url !== "/blog/") {
    report(!row.hasArticleSchema, `[sem Article] ${row.url}`);
  }
}

const duplicates = (key) => {
  const map = new Map();
  rows
    .filter((row) => !row.noindex)
    .forEach((row) => {
      const value = row[key];
      if (!map.has(value)) map.set(value, []);
      map.get(value).push(row.url);
    });
  return [...map.entries()].filter(([, urls]) => urls.length > 1);
};

duplicates("title").forEach(([value, urls]) => report(true, `[title duplicado] ${value} => ${urls.join(", ")}`));
duplicates("desc").forEach(([, urls]) => report(true, `[desc duplicada] ${urls.join(", ")}`));
duplicates("h1").forEach(([value, urls]) => report(true, `[h1 duplicado] ${value} => ${urls.join(", ")}`));

const requiredFiles = [
  "robots.txt",
  "llms.txt",
  "llms-full.txt",
  "sitemap-index.xml",
  "sitemap-0.xml",
  "rss.xml",
  `${indexNowKey}.txt`,
  "BingSiteAuth.xml",
  "og-default.png",
];
for (const name of requiredFiles) {
  report(!fs.existsSync(path.join(dist, name)), `[arquivo ausente] ${name}`);
}

const robots = fs.readFileSync(path.join(dist, "robots.txt"), "utf8");
for (const bot of ["Googlebot", "Bingbot", "GPTBot", "OAI-SearchBot", "PerplexityBot", "ClaudeBot", "Google-Extended", "Applebot"]) {
  report(!robots.includes(`User-agent: ${bot}`), `[robots sem ${bot}]`);
}
report(!robots.includes(`Sitemap: ${domain}/sitemap-index.xml`), "[robots sem sitemap]");
report(/Disallow:\s*\//.test(robots), "[robots bloqueia o site]");

const keyFile = fs.readFileSync(path.join(dist, `${indexNowKey}.txt`), "utf8").trim();
report(keyFile !== indexNowKey, "[chave IndexNow diferente do nome do arquivo]");

const bingAuth = fs.readFileSync(path.join(dist, "BingSiteAuth.xml"), "utf8");
report(!bingAuth.includes("0BF11D56781B82D19DF5895F625653FB"), "[BingSiteAuth.xml sem o codigo de verificacao]");

const sitemap = fs.readFileSync(path.join(dist, "sitemap-0.xml"), "utf8");
const sitemapUrls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1]);
report(sitemap.includes("/404"), "[sitemap inclui 404]");
report(!sitemap.includes("<lastmod>"), "[sitemap sem lastmod]");

const indexable = new Set(rows.filter((row) => !row.noindex).map((row) => `${domain}${row.url}`));
for (const url of indexable) {
  report(!sitemapUrls.includes(url), `[fora do sitemap] ${url}`);
}
for (const url of sitemapUrls) {
  report(!indexable.has(url), `[sitemap sem pagina] ${url}`);
}

const llms = fs.readFileSync(path.join(dist, "llms.txt"), "utf8");
report(!llms.includes("CRFa 2-6112-6"), "[llms.txt sem CRFa]");
report(!llms.includes(domain), "[llms.txt sem dominio]");

const internal = new Set();
for (const row of rows) {
  for (const match of row.html.matchAll(/href="(\/[^"]*)"/g)) {
    const href = match[1].split("#")[0].split("?")[0];
    if (!href || href.startsWith("//")) continue;
    internal.add(href);
  }
}

function existsPublic(href) {
  if (href === "/") return fs.existsSync(path.join(dist, "index.html"));
  const clean = href.replace(/\/$/, "");
  const candidates = [
    path.join(dist, clean, "index.html"),
    path.join(dist, clean),
    path.join(dist, href),
  ];
  return candidates.some((candidate) => fs.existsSync(candidate));
}

for (const href of [...internal].sort()) {
  if (href.startsWith("/_astro/") || href.startsWith("/logo") || href.startsWith("/og-")) continue;
  report(!existsPublic(href), `[link interno quebrado] ${href}`);
}

console.log(problems === 0 ? "\nNenhum problema estrutural encontrado." : `\nTotal de alertas: ${problems}`);
console.log("\n=== TABELA (url | title len | desc len | FAQ | Artigo) ===");
for (const row of rows) {
  console.log(
    `${row.url} | ${row.tlen} | ${row.dlen} | faq:${row.hasFaqSchema ? "S" : "N"} | art:${row.hasArticleSchema ? "S" : "N"} | ${row.title}`
  );
}

if (problems > 0) process.exit(1);
