import { Helmet } from 'react-helmet';

const siteUrl = 'https://aurelia.local';

export function Seo({ title = 'AURÉLIA - The Art of Fragrance', description, image = '/favicon.svg' }) {
  const metaDescription =
    description ||
    'AURÉLIA is a premium digital boutique for niche and luxury fragrances, curated with modern editorial elegance.';

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={metaDescription} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={metaDescription} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={siteUrl} />
      <meta property="og:image" content={image} />
      <meta name="twitter:card" content="summary_large_image" />
      <link rel="canonical" href={siteUrl} />
    </Helmet>
  );
}
