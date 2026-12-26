import type { APIRoute } from "astro";
import { getBlogs } from "../libs/microcms";

const SITE = "https://maki-k-codestock.netlify.app";

export const GET: APIRoute = async () => {
  const response = await getBlogs({ fields: ["id", "revisedAt"], limit: 100 });

  const urls = [
    `  <url><loc>${SITE}/</loc></url>`,
    ...response.contents.map((blog: any) => {
      const lastmod = blog.revisedAt
        ? `<lastmod>${new Date(blog.revisedAt).toISOString()}</lastmod>`
        : "";
      return `  <url><loc>${SITE}/${blog.id}/</loc>${lastmod}</url>`;
    }),
  ].join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`;

  return new Response(xml, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
};
