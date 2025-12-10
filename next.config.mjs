/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ["avatars.githubusercontent.com"], // ✅ allow GitHub avatar URLs
  },
};

export default nextConfig;
