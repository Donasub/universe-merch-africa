import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  serverExternalPackages: ["@libsql/client", "libsql"],
  // Legal pages read their text from /content at request time.
  outputFileTracingIncludes: { "/*": ["./content/**/*"] },
};

export default nextConfig;
