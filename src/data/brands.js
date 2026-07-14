import seasonalImage from '../assets/images/seasonal-collection.svg';

export const brands = [
  {
    name: 'AURÉLIA',
    slug: 'aurelia',
    origin: 'Paris / New York',
    since: '2026',
    image: seasonalImage,
    description:
      'A modern fragrance house built around editorial elegance, exact formulas, and intimate luxury.',
    story:
      'AURÉLIA works with rare naturals and precise contemporary molecules to create scents that feel quiet, memorable, and exceptionally polished.',
    facts: ['Small-batch maceration', 'Refill-ready glass bottles', 'Cruelty-free formulas'],
  },
  {
    name: 'Atelier Vermeil',
    slug: 'atelier-vermeil',
    origin: 'Grasse',
    since: '1988',
    image: seasonalImage,
    description: 'Floral compositions with couture discipline and modern radiance.',
    story: 'The house is known for rose, iris, and white musk compositions that feel romantic without becoming nostalgic.',
    facts: ['Rose centifolia sourcing', 'Hand-finished caps', 'Solar floral signature'],
  },
  {
    name: 'Maison Elan',
    slug: 'maison-elan',
    origin: 'London',
    since: '2004',
    image: seasonalImage,
    description: 'Architectural woods, amber, and everyday luxury for a precise wardrobe.',
    story: 'Maison Elan treats perfumery as interior design: proportion, texture, and atmosphere.',
    facts: ['Low-waste packaging', 'Woody amber expertise', 'Independent perfumers'],
  },
  {
    name: 'Maison Céleste',
    slug: 'maison-celeste',
    origin: 'Milan',
    since: '2016',
    image: seasonalImage,
    description: 'Polished musks, airy florals, and luminous aquatic signatures.',
    story: 'The studio explores the point where skin, fabric, and light meet.',
    facts: ['Transparent musks', 'Gender-fluid portfolio', 'Mediterranean inspiration'],
  },
  {
    name: 'Noir District',
    slug: 'noir-district',
    origin: 'Dubai',
    since: '2011',
    image: seasonalImage,
    description: 'Dense oud, tobacco, spice, and evening perfumes with collector-level presence.',
    story: 'Noir District creates bold extrait-style fragrances for people who prefer a definitive signature.',
    facts: ['Oud reserve blends', 'Extrait concentration', 'Limited seasonal drops'],
  },
  {
    name: 'Herbier Privé',
    slug: 'herbier-prive',
    origin: 'Provence',
    since: '1997',
    image: seasonalImage,
    description: 'Green citrus, herbal notes, and relaxed summer precision.',
    story: 'Herbier Privé translates Mediterranean gardens into crisp, wearable perfumes.',
    facts: ['Botanical inspiration', 'Clean citrus palette', 'Travel-friendly formats'],
  },
];

export const getBrandBySlug = (slug) => brands.find((brand) => brand.slug === slug);
