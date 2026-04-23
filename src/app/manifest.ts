import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "盲盒交易助手",
    short_name: "盲盒助手",
    description: "盲盒二級市場圖鑑與行情追蹤，支援離線瀏覽的 PWA。",
    start_url: "/",
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    theme_color: "#FF4D94",
    background_color: "#0A0A0A",
    icons: [
      {
        src: "/pwa/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
      {
        src: "/pwa/maskable-icon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "maskable",
      },
    ],
  };
}

