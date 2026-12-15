require('dotenv').config();
const express = require('express');
const axios = require('axios');
const app = express();
const key = process.env.YELP_API_KEY;
if (!key) { console.error('Set YELP_API_KEY in server/.env'); process.exit(1); }
const yelp = axios.create({ baseURL: 'https://api.yelp.com/v3', headers: { Authorization: `Bearer ${key}` }, timeout: 10000 });
function handleError(error, res) {
  const status = error.response?.status;
  if (status === 400) return res.status(400).json({ message: 'Check the search location and try again.' });
  if (status === 404) return res.status(404).json({ message: 'Restaurant or location not found.' });
  if (status === 429) return res.status(429).json({ message: 'Search limit reached. Try again later.' });
  return res.status(502).json({ message: 'Yelp is unavailable. Try again later.' });
}
app.get('/api/restaurants', async (req, res) => {
  const { city, food } = req.query;
  if (typeof city !== 'string' || typeof food !== 'string' || !city.trim() || !food.trim()) return res.status(400).json({ message: 'City and food type are required.' });
  try {
    const { data } = await yelp.get('/businesses/search', { params: { location: city.trim(), term: food.trim(), categories: 'restaurants', limit: 10 } });
    res.json({ businesses: data.businesses });
  } catch (error) { handleError(error, res); }
});
app.get('/api/restaurants/:id', async (req, res) => {
  try {
    const { data } = await yelp.get(`/businesses/${encodeURIComponent(req.params.id)}`);
    res.json(data);
  } catch (error) { handleError(error, res); }
});
app.listen(process.env.PORT || 3000, '0.0.0.0', () => console.log('BiteFinder API running'));
