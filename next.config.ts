import type { NextConfig } from "next";

// Static export: the whole site becomes plain files in /out, hostable on any free static host.
const config: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};
export default config;
