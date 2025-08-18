// Fiyat aralığı öneri servisi
import axios from 'axios';

export const getPriceRange = async (data, token) => {
  const res = await axios.post('/api/listings/price-range', data, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return res.data;
};
