// Fiyat öneri servisi: API'ye istek atıp fiyat tahmini döner
import axios from 'axios';

// Fiyat önerisi almak için API çağrısı
export const getPriceSuggestion = async (data) => {
  const res = await axios.post('/api/price-suggestion', data);
  return res.data;
};
