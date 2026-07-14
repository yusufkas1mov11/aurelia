export const formatPrice = (price, currency = '$') => `${currency}${price.toLocaleString('en-US')}`;

export const normalizeText = (value) => value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
