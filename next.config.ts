import type { NextConfig } from 'next';
import { projects } from './src/lib/data/projects';

const nextConfig: NextConfig = {
  turbopack: { root: process.cwd() },
  async redirects() {
    return projects.flatMap(({ id, liveUrl }) => {
      if (!liveUrl || !['recommendation-engine', 'voyage-estimation'].includes(id)) return [];
      return [{ source: '/demos/' + id + '.html', destination: liveUrl, permanent: false }];
    });
  },
};

export default nextConfig;
