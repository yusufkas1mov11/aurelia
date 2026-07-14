import { normalizeText } from './formatters';

export function filterFragrances(products, filters) {
  const query = normalizeText(filters.query || '');

  return products.filter((product) => {
    const searchable = normalizeText(
      [
        product.name,
        product.brand,
        product.family,
        product.gender,
        product.season,
        product.occasion,
        ...product.topNotes,
        ...product.middleNotes,
        ...product.baseNotes,
      ].join(' '),
    );

    const matchesQuery = !query || searchable.includes(query);
    const matchesBrand = !filters.brand || product.brand === filters.brand;
    const matchesGender = !filters.gender || product.gender === filters.gender;
    const matchesFamily = !filters.family || product.family === filters.family;
    const matchesSeason = !filters.season || product.season === filters.season;
    const matchesOccasion = !filters.occasion || product.occasion === filters.occasion;
    const matchesVolume = !filters.volume || product.volume === Number(filters.volume);
    const matchesRating = product.rating >= Number(filters.rating || 0);
    const matchesPrice = product.price >= filters.price[0] && product.price <= filters.price[1];

    const notes = [...product.topNotes, ...product.middleNotes, ...product.baseNotes].map(normalizeText);
    const matchesTopNote = !filters.topNote || product.topNotes.map(normalizeText).includes(normalizeText(filters.topNote));
    const matchesMiddleNote =
      !filters.middleNote || product.middleNotes.map(normalizeText).includes(normalizeText(filters.middleNote));
    const matchesBaseNote =
      !filters.baseNote || product.baseNotes.map(normalizeText).includes(normalizeText(filters.baseNote));
    const matchesAnyNote = !filters.note || notes.includes(normalizeText(filters.note));

    return (
      matchesQuery &&
      matchesBrand &&
      matchesGender &&
      matchesFamily &&
      matchesSeason &&
      matchesOccasion &&
      matchesVolume &&
      matchesRating &&
      matchesPrice &&
      matchesTopNote &&
      matchesMiddleNote &&
      matchesBaseNote &&
      matchesAnyNote
    );
  });
}

export function sortFragrances(products, sortBy) {
  const sorted = [...products];

  if (sortBy === 'price-asc') return sorted.sort((a, b) => a.price - b.price);
  if (sortBy === 'price-desc') return sorted.sort((a, b) => b.price - a.price);
  if (sortBy === 'rating') return sorted.sort((a, b) => b.rating - a.rating);
  if (sortBy === 'new') return sorted.sort((a, b) => Number(b.isNew) - Number(a.isNew));
  return sorted.sort((a, b) => b.popularity - a.popularity);
}
