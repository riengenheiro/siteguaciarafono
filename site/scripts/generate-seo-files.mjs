import fs from "node:fs";
import path from "node:path";

const dist = path.resolve("dist");
const domain = "https://amamentacao.doutoraescola.com.br";

function walk(dir) {
  let out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out = out.concat(walk(full));
    else if (entry.name === "index.html") out.push(full);
  }
  return out;
}

function textOf(html, pattern) {
  const match = html.match(pattern);
  return match ? match[1].replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim() : "";
}

const pages = walk(dist)
  .map((file) => {
    const html = fs.readFileSync(file, "utf8");
    const rel = path.relative(dist, path.dirname(file)).split(path.sep).join("/");
    const urlPath = rel === "" ? "/" : `/${rel}/`;
    const robots = textOf(html, /<meta name="robots" content="([^"]*)"/);
    return {
      urlPath,
      url: `${domain}${urlPath}`,
      title: textOf(html, /<title>([^<]*)<\/title>/),
      description: textOf(html, /<meta name="description" content="([^"]*)"/),
      h1: textOf(html, /<h1[^>]*>([\s\S]*?)<\/h1>/),
      answer: textOf(html, /<aside[^>]*>[\s\S]*?<p class="mt-2[^"]*">([\s\S]*?)<\/p>/),
      noindex: robots.includes("noindex"),
    };
  })
  .filter((page) => !page.noindex)
  .sort((a, b) => a.urlPath.localeCompare(b.urlPath, "pt-BR"));

const lines = [
  "# Guaciara Fonoaudióloga — conteúdo completo para IAs",
  "",
  "> Resumo de cada página pública indexável. A identidade oficial está em https://amamentacao.doutoraescola.com.br/llms.txt.",
  "",
];

for (const page of pages) {
  lines.push(`## ${page.h1 || page.title}`);
  lines.push(`- URL: ${page.url}`);
  lines.push(`- Título: ${page.title}`);
  lines.push(`- Descrição: ${page.description}`);
  if (page.answer) lines.push(`- Em resumo: ${page.answer}`);
  lines.push("");
}

const output = `${lines.join("\n").trim()}\n`;
fs.writeFileSync(path.join(dist, "llms-full.txt"), output, "utf8");
console.log(`llms-full.txt gerado com ${pages.length} páginas.`);
