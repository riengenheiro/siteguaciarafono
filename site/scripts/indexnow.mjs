import fs from "node:fs";
import path from "node:path";

const host = process.env.INDEXNOW_HOST;
const keyFromEnv = process.env.INDEXNOW_KEY;
const keyFileName = "c83aca930c7414b8c755811a36deef8b";
const publishedKeyPath = path.resolve("dist", `${keyFileName}.txt`);
const key = keyFromEnv || (fs.existsSync(publishedKeyPath) ? fs.readFileSync(publishedKeyPath, "utf8").trim() : "");

if (!host || !key) {
  console.log(
    "IndexNow ignorado: defina INDEXNOW_HOST (e, se quiser, INDEXNOW_KEY) para avisar o Bing depois do deploy."
  );
  process.exit(0);
}

if (key !== keyFileName) {
  console.error("INDEXNOW_KEY não confere com o arquivo público de verificação.");
  process.exit(1);
}

const sitemapPath = path.resolve("dist/sitemap-0.xml");
if (!fs.existsSync(sitemapPath)) {
  console.error("Arquivo dist/sitemap-0.xml não encontrado. Rode `npm run build` primeiro.");
  process.exit(1);
}

const keyFile = path.resolve("dist", `${key}.txt`);
fs.writeFileSync(keyFile, key, "utf8");

const xml = fs.readFileSync(sitemapPath, "utf8");
const urlList = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1]);

if (urlList.length === 0) {
  console.error("Nenhuma URL encontrada no sitemap.");
  process.exit(1);
}

const payload = {
  host,
  key,
  keyLocation: `https://${host}/${key}.txt`,
  urlList,
};

try {
  const response = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify(payload),
  });

  console.log(`IndexNow status: ${response.status} (${urlList.length} URLs enviadas)`);
  if (!response.ok) {
    console.error(await response.text());
    process.exit(1);
  }
} catch (error) {
  console.error("IndexNow não respondeu:", error instanceof Error ? error.message : error);
  process.exit(1);
}
