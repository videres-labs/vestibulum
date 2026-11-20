import type { NextConfig } from "next";

// A static site: `next build` writes plain HTML to out/, which Vercel (or any web server) serves.
// The changelog is read from content/ at build time; nothing runs on a server.
const nextConfig: NextConfig = {
  output: "export",
};

export default nextConfig;
