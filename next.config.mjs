const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export default {
  reactStrictMode: true,
  env: {
    // Used for link previews. Vercel sets the host; override with SITE_URL elsewhere.
    SITE_URL: process.env.SITE_URL || (host ? `https://${host}` : 'https://sujyoth.vercel.app'),
  },
};
