import axios from 'axios';
import { brands } from '../data/brands';
import { fragrances } from '../data/fragrances';

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/',
  timeout: 8000,
});

const delay = (ms) => new Promise((resolve) => window.setTimeout(resolve, ms));

export async function getFragrances() {
  if (import.meta.env.VITE_API_URL) {
    const response = await api.get('/fragrances');
    return response.data;
  }
  await delay(260);
  return fragrances;
}

export async function getBrands() {
  if (import.meta.env.VITE_API_URL) {
    const response = await api.get('/brands');
    return response.data;
  }
  await delay(220);
  return brands;
}
