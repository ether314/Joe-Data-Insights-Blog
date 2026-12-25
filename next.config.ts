import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";

// The internal social outreach desk is a page.dev.tsx file. Only `next dev`
// routes that extension, so the static export never contains /ops/.
export default function nextConfig(phase: string): NextConfig {
  const isDev = phase === PHASE_DEVELOPMENT_SERVER;
  return {
    pageExtensions: isDev ? ["dev.tsx", "tsx", "jsx", "ts", "js"] : ["tsx", "jsx", "ts", "js"],
    output: "export",
    images: {
      unoptimized: true,
    },
    // Large post pages can exceed the 60s default when 11 workers share a machine.
    staticPageGenerationTimeout: 180,
    // Parallel post workers can leave the viz union briefly out of sync; Docker
    // builds may set DOCKER_IGNORE_TS_ERRORS=1 so the static export still ships.
    typescript: {
      ignoreBuildErrors: process.env.DOCKER_IGNORE_TS_ERRORS === "1",
    },
    async redirects() {
      return [
        {
          source: "/politics/global-refugee-hosting-burden-2024",
          destination: "/blog/global-refugee-hosting-burden-2024",
          permanent: true,
        },
        {
          source: "/technology/ai-gpu-packaging-memory-bottleneck-2025",
          destination: "/blog/ai-gpu-packaging-memory-bottleneck-2025",
          permanent: true,
        },
        {
          source: "/technology/major-ai-brands-token-consumption-2022-2026",
          destination: "/blog/major-ai-brands-token-consumption-2022-2026",
          permanent: true,
        },
        {
          source: "/economics/deflationary-growth-economies-2025",
          destination: "/blog/deflationary-growth-economies-2025",
          permanent: true,
        },
      ];
    },
  };
}
