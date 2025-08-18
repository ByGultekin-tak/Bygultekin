// Admin servisleri: ilan onay, reddetme ve kullanıcı yönetimi API çağrıları
import axios from 'axios';

// Onay bekleyen ilanları getir
export const getPendingListings = async (token) => {
  const res = await axios.get('/api/admin/listings/pending', {
    headers: { Authorization: `Bearer ${token}` }
  });
  return res.data;
};

// İlanı onayla
export const approveListing = async (id, token) => {
  const res = await axios.post(`/api/admin/listings/${id}/approve`, {}, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return res.data;
};

// İlanı reddet
export const rejectListing = async (id, token) => {
  const res = await axios.post(`/api/admin/listings/${id}/reject`, {}, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return res.data;
};

// Tüm kullanıcıları getir
export const getUsers = async (token) => {
  const res = await axios.get('/api/admin/users', {
    headers: { Authorization: `Bearer ${token}` }
  });
  return res.data;
};

// Kullanıcı rolünü güncelle
export const updateUserRole = async (id, role, token) => {
  const res = await axios.put(`/api/admin/users/${id}/role`, { role }, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return res.data;
};
