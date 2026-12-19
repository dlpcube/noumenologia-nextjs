import { getAllPosts } from "@/lib/content";
import { SITE_URL } from "@/lib/site";

function escapeXml(s: string) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

export function GET() {
  const items = getAllPosts()
    .slice(0, 20)
    .map(
      (p) => `<item>
  <title>${escapeXml(p.title)}</title>
  <link>${SITE_URL}${p.url}</link>
  <guid>${SITE_URL}${p.url}</guid>
  <pubDate>${new Date(p.date).toUTCString()}</pubDate>
  <description>${escapeXml(p.summary)}</description>
</item>`,
    )
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
<channel>
  <title>Noumenologia</title>
  <link>${SITE_URL}</link>
  <description>Rigorous guides, essays and problem write-ups in philosophy, logic and mathematics.</description>
${items}
</channel>
</rss>`;

  return new Response(xml, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
}
