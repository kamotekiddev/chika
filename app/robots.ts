import type { MetadataRoute } from "next";
import { SITE_URL } from "@/libs/site";

// The app itself is behind a sign-in, so crawlers only need the two public
// pages. Keeping them out of the rest saves them from the redirect loop.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: ["/", "/sign-up"],
      disallow: ["/api/", "/chats", "/people"],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
