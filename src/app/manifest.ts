import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.brandName,
    short_name: "Nandi Nursery",
    description: siteConfig.seo.defaultDescription,
    start_url: "/",
    display: "standalone",
    background_color: "#faf9f5",
    theme_color: "#0c1f17",
    icons: [
      {
        src: siteConfig.images.logo,
        sizes: "512x512",
        type: "image/jpeg",
      },
    ],
  };
}
