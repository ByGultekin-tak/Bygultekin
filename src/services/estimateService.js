// Otomatik fiyat tahmini servisi
import axios from 'axios';

export const estimatePrice = async (data, token) => {
  const res = await axios.post('/api/listings/estimate-price', data, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return res.data.estimated_price;
};
