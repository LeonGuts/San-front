import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
	images: {
		remotePatterns: [
			{
				hostname: 'sanatorium-booking.com',
			},
		],
	},
	allowedDevOrigins: ['local.sanatorium.rit'],
};

export default nextConfig;
