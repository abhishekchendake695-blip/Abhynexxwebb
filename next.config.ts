import type { NextConfig } from "next";

// Stock photos from Pexels, shown in place of the local image files.
const photos: Record<string, number> = {
  "images/hero.jpg": 3184356,
  "images/ai.jpg": 3184663,
  "images/industry.jpg": 3182834,
  "images/studio.jpg": 3184359,
  "images/panel.jpg": 3182779,
  "images/careers.jpg": 3184354,
  "visuals/dashboard.svg": 3184361,
  "visuals/network.svg": 3183151,
  "visuals/code.svg": 3183172,
  "visuals/cloud.svg": 3184356,
};

const url = (id: number) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1600`;

const nextConfig: NextConfig = {
  async rewrites() {
    return {
      beforeFiles: Object.entries(photos).flatMap(([file, id]) => [
        { source: `/${file}`, destination: url(id) },
        { source: `/:path+/${file}`, destination: url(id) },
      ]),
      afterFiles: [],
      fallback: [],
    };
  },
};

export default nextConfig;
