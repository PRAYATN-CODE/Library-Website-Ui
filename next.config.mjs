const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "covers.openlibrary.org",
        pathname: "/b/id/**",
      },
    ],
  },
  reactStrictMode: true,
  optimizeFonts: false,
};

export default nextConfig;
