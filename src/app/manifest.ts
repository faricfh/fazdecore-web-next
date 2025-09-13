import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Fazdecore",
    short_name: "Fazdecore",
    id: "/",
    start_url: "/",
    scope: "/",
    lang: "id",
    dir: "auto",
    description:
      "Fazdecore menyediakan layanan dekorasi profesional untuk akad, ulang tahun, khitanan, aqiqah, dan berbagai acara lainnya.",
    display: "standalone",
    theme_color: "#ffffff",
    background_color: "#ffffff",
    orientation: "portrait-primary",
    icons: [
      // Point to existing public image to avoid 404s
      { src: "/images/logo/logo-square.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/images/logo/logo-square.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/images/logo/logo-square.png", sizes: "180x180", type: "image/png", purpose: "any" },
    ],
  };
}
