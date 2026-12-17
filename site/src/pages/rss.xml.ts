import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { siteConfig } from "../data/site";

function escapeXml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

export const GET: APIRoute = async () => {
  const posts = (await getCollection("blog", ({ data }) => !data.draft)).sort(
    (a, b) => new Date(b.data.pubDate).getTime() - new Date(a.data.pubDate).getTime()
  );

  const items = posts
    .map((post) => {
      const url = `${siteConfig.domain}/blog/${post.id}/`;
      const date = new Date(`${post.data.updatedDate ?? post.data.pubDate}T12:00:00-03:00`).toUTCString();
      return `    <item>
      <title>${escapeXml(post.data.title)}</title>
      <link>${url}</link>
      <guid>${url}</guid>
      <pubDate>${date}</pubDate>
      <description>${escapeXml(post.data.description)}</description>
    </item>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>Guia de Amamentação | ${escapeXml(siteConfig.brandName)}</title>
    <link>${siteConfig.domain}/blog/</link>
    <description>Artigos do ${escapeXml(siteConfig.brandName)} sobre amamentação, Teste da Linguinha e cuidados com o bebê em Campinas.</description>
    <language>pt-BR</language>
${items}
  </channel>
</rss>
`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
    },
  });
};
