import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Statischer Export: Ergebnis in out/, läuft auf jedem Webhosting
  output: "export",
  trailingSlash: true,
  agentRules: false,
};

export default nextConfig;
