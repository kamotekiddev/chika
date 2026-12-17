import type { MetadataRoute } from "next";
import { SITE_URL } from "@/libs/site";

// Only the public pages: everything else needs a sign-in.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_URL}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE_URL}/sign-up`, changeFrequency: "yearly", priority: 0.6 },
  ];
}
