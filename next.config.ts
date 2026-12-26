import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  agentRules: false,
  images: {
    formats: ["image/avif", "image/webp"],
    // 88 nas telas dos sistemas, para o texto miúdo continuar legível.
    qualities: [75, 88],
  },
  // Endereços do currículo no site antigo, que já foram enviados para vagas.
  async redirects() {
    return ["/curriculo.pdf", "/Curriculo%202.0.pdf"].map((source) => ({
      source,
      destination: "/Curriculo_Henrique_Militao.pdf",
      permanent: false,
    }));
  },
};

export default nextConfig;
