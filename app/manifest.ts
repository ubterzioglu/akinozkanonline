import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Akın Özkan",
    short_name: "Akın Özkan",
    description: "Portfolio of Akın Özkan, strategy execution manager in Istanbul.",
    start_url: "/",
    display: "browser",
    background_color: "#0A0A0A",
    theme_color: "#0A0A0A",
    lang: "en",
    icons: [{ src: "/apple-icon", sizes: "180x180", type: "image/png", purpose: "any" }]
  };
}
