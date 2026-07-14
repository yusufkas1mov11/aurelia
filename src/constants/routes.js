export const ROUTES = {
  home: '/',
  catalog: '/catalog',
  favorites: '/favorites',
  cart: '/cart',
  compare: '/compare',
  faq: '/faq',
  contact: '/contact',
};

export const NAV_ITEMS = [
  { label: 'Collection', to: ROUTES.catalog },
  { label: 'Brands', to: '/brands/aurelia' },
  { label: 'Compare', to: ROUTES.compare },
  { label: 'FAQ', to: ROUTES.faq },
  { label: 'Contact', to: ROUTES.contact },
];
