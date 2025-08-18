// İlan servisleri: CRUD işlemleri için API çağrıları
import axios from 'axios';

// Tüm ilanları getir
export const getListings = async () => {
  const res = await axios.get('/api/listings');
  return res.data;
};

// Tek bir ilanı getir
export const getListing = async (id) => {
  const res = await axios.get(`/api/listings/${id}`);
  return res.data;
};

// Yeni ilan oluştur
export const createListing = async (data, token) => {
  const res = await axios.post('/api/listings', data, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return res.data;
};

// İlanı güncelle
export const updateListing = async (id, data, token) => {
  const res = await axios.put(`/api/listings/${id}`, data, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return res.data;
};

// İlanı sil
export const deleteListing = async (id, token) => {
  const res = await axios.delete(`/api/listings/${id}`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return res.data;
};
