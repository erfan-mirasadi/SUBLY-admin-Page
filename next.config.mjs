/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Column and form definitions live next to their page as .js files, so only .jsx is a page.
  pageExtensions: ["jsx"],
  // Some product images are files of the shop itself, stored as relative paths.
  rewrites: async () => [
    {
      source: "/catalog/:path*",
      destination: `${process.env.NEXT_PUBLIC_SHOP_URL}/catalog/:path*`,
    },
  ],
  headers: async () => [
    {
      source: "/:path*",
      headers: [
        { key: "X-Robots-Tag", value: "noindex" },
        { key: "X-Frame-Options", value: "DENY" },
        { key: "Referrer-Policy", value: "no-referrer" },
      ],
    },
  ],
};

export default nextConfig;
