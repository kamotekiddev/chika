/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Profile photos from Google sign-in. Avatars without a photo are
    // initials drawn in CSS, so no SVG images are served.
    remotePatterns: [
      { protocol: "https", hostname: "lh3.googleusercontent.com" },
    ],
  },
};

module.exports = nextConfig;
