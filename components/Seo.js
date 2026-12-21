import Head from 'next/head';

export default function Seo({ title, description, path = '/' }) {
  const fullTitle = title ? `${title} · Sujyoth Karkera` : 'Sujyoth Karkera';
  const url = process.env.SITE_URL + path;
  return (
    <Head>
      <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      <meta property="og:type" content="website" />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={`${process.env.SITE_URL}/images/home.png`} />
      <meta property="og:image:width" content="1920" />
      <meta property="og:image:height" content="1080" />
      <meta name="twitter:card" content="summary_large_image" />
    </Head>
  );
}
