// Auth servisleri: Kayıt ve giriş işlemleri için API çağrıları
import axios from 'axios';

// Kullanıcı kaydı için API çağrısı
export const registerUser = async (data) => {
  return axios.post('/api/auth/register', data);
};

// Kullanıcı girişi için API çağrısı
export const loginUser = async (data) => {
  const res = await axios.post('/api/auth/login', data);
  return res.data;
};
