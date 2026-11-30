import type { MetadataRoute } from "next";

// Everyone, including AI assistants (ChatGPT, Claude, Gemini, Perplexity...),
// may read the site. Only the assistant API is off-limits to crawlers.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/api/"] }],
    sitemap: "https://agenticai.theskilltek.com/sitemap.xml",
  };
}
