import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "盲盒交易助手",
    short_name: "盲盒助手",
    description: "精準搜尋、行情系統、商品圖鑑",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#FF4D94",
    icons: [
      {
        src: "/icon-192x192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icon-512x512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
