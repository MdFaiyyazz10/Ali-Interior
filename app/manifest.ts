import type { MetadataRoute } from "next";
import { business } from "@/data/business";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: business.name,
    short_name: "Ali Interior",
    description: business.tagline,
    start_url: "/",
    display: "browser",
    background_color: "#141210",
    theme_color: "#141210",
    icons: [{ src: "/apple-icon", sizes: "180x180", type: "image/png" }],
  };
}
