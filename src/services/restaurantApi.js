import axios from 'axios';
const api = axios.create({ baseURL: process.env.EXPO_PUBLIC_API_URL, timeout: 15000 });
export async function searchRestaurants(city, food, signal) {
  const { data } = await api.get('/restaurants', { params: { city, food }, signal });
  return data.businesses;
}
export async function getRestaurant(id, signal) {
  const { data } = await api.get(`/restaurants/${encodeURIComponent(id)}`, { signal });
  return data;
}
