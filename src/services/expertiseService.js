import axios from 'axios';

// Ekspertiz kaydı oluştur (ilan ile birlikte veya ayrı)
export const createExpertise = async (listingId, parts) => {
  return axios.post('/api/listings/' + listingId + '/expertise', { parts });
};

// Bir ilanın ekspertizini getir
export const getExpertise = async (listingId) => {
  const res = await axios.get('/api/listings/' + listingId + '/expertise');
  return res.data;
};
