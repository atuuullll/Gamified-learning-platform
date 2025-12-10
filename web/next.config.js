import path from 'path';
import { fileURLToPath } from 'url';

// Convert import.meta.url to __dirname equivalent in ESM
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/** @type {import('next').NextConfig} */
const nextConfig = {
  // experimental: {
  //   turbopack: {
  //     // Force Turbopack to treat this app folder as the workspace root.
  //     // This prevents Turbopack from incorrectly selecting a parent folder
  //     // that contains a different package.json (and a different "type").
  //     root: path.resolve(__dirname),
  //   },
  // },
};

export default nextConfig;
