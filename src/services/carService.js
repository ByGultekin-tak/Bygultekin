import axios from 'axios';

// Tüm araç markalarını getirir
export const getCarBrands = async () => {
  const res = await axios.get('/api/cars/brands');
  return res.data;
};

// Bir markanın tüm modellerini getirir
export const getCarModels = async (brandId) => {
  const res = await axios.get(`/api/cars/brands/${brandId}/models`);
  return res.data;
};
