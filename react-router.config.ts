
import type { Config } from "@react-router/dev/config";

export default {
  appDirectory: "app",
  ssr: false,
  prerender: [
    "/",
    "/about-us",
    "/products",
    "/herbal-juices",
    "/herbal-syrups",
    "/personal-care-products",
    "/private-label-manufacturing",
    "/manufacturing-facilities",
    "/export",
    "/quality",
    "/contact",
  ],
} satisfies Config;
