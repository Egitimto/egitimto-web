import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "*.supabase.co",
        pathname: "/storage/v1/object/public/**",
      },
      // Panel dışından eklenen haber kapakları (public/images/haberler) DB'de tam URL olarak tutulur.
      {
        protocol: "https",
        hostname: "www.egitimto.org",
        pathname: "/images/haberler/**",
      },
    ],
  },
  experimental: {
    serverActions: {
      bodySizeLimit: "15mb",
    },
  },
};

export default nextConfig;
