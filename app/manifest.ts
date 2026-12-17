import type { MetadataRoute } from "next";
import { SITE_DESCRIPTION, SITE_NAME } from "@/libs/site";

// Lets Chika be added to a phone's home screen with its own name and colors.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_NAME,
    short_name: SITE_NAME,
    description: SITE_DESCRIPTION,
    start_url: "/chats",
    display: "standalone",
    background_color: "#FBF8FD",
    theme_color: "#4A1F73",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
