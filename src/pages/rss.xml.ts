import type { APIRoute } from "astro";
import { site } from "../constants/site";
import { getPublishedWritings } from "../lib/writings";

/* Static by design: the feed is generated at build time with the writing routes. */
export const prerender = true;

const escapeXml = (value: string) =>
  value.replace(/[<>&'"]/g, (char) => {
    switch (char) {
      case "<":
        return "&lt;";
      case ">":
        return "&gt;";
      case "&":
        return "&amp;";
      case "'":
        return "&apos;";
      default:
        return "&quot;";
    }
  });

export const GET: APIRoute = async () => {
  const posts = await getPublishedWritings();
  const feedUrl = new URL("/rss.xml", site.origin).href;
  const writingUrl = new URL("/writing/", site.origin).href;

  const items = posts
    .map((post) => {
      const url = new URL(`/writing/${post.id}/`, site.origin).href;
      return [
        "    <item>",
        `      <title>${escapeXml(post.data.title)}</title>`,
        `      <link>${url}</link>`,
        `      <guid isPermaLink="true">${url}</guid>`,
        `      <pubDate>${post.data.date.toUTCString()}</pubDate>`,
        `      <description>${escapeXml(post.data.description)}</description>`,
        "    </item>",
      ].join("\n");
    })
    .join("\n");

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(site.name)} — Writing</title>
    <link>${writingUrl}</link>
    <description>${escapeXml(`Essays and notes by ${site.name}, ${site.jobTitle}.`)}</description>
    <language>en</language>
    <atom:link href="${feedUrl}" rel="self" type="application/rss+xml" />
${posts[0] ? `    <lastBuildDate>${posts[0].data.date.toUTCString()}</lastBuildDate>\n` : ""}${items}
  </channel>
</rss>
`;

  return new Response(body, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
};
