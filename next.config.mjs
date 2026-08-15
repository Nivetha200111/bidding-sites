/** @type {import('next').NextConfig} */
const nextConfig = {
  // ServiceNow (and any other server-side consumer) reads these pages cross-origin.
  // The content is public mock data, so allow it from anywhere.
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'Access-Control-Allow-Origin', value: '*' },
          { key: 'Access-Control-Allow-Methods', value: 'GET,OPTIONS' },
          { key: 'Access-Control-Allow-Headers', value: '*' },
        ],
      },
    ];
  },
};

export default nextConfig;
