const path = require('path');

/** @type {import('next').NextConfig} */
module.exports = {
  experimental: {
    turbopack: {
      // Force Turbopack to treat this app folder as the workspace root.
      // This prevents Turbopack from incorrectly selecting a parent folder
      // that contains a different package.json (and a different "type").
      root: path.resolve(__dirname),
    },
  },
};
