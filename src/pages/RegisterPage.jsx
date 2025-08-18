
// Kullanıcı kayıt sayfası. Form submit işlemi ve hata yönetimi burada yapılır.
import React, { useState } from 'react';
import AuthForm from '../components/AuthForm';
import { registerUser } from '../services/authService';
import { useNavigate } from 'react-router-dom';

export default function RegisterPage() {
  // Yüklenme ve hata state'leri
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  // Form submit fonksiyonu
  const onSubmit = async (data) => {
    setLoading(true);
    setError('');
    try {
      await registerUser(data);
      navigate('/login'); // Başarılıysa login sayfasına yönlendir
    } catch (err) {
      setError(err.response?.data?.error || 'Kayıt başarısız');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>Kayıt Ol</h2>
      {/* Ortak AuthForm bileşeni kullanılır */}
      <AuthForm onSubmit={onSubmit} isRegister loading={loading} />
      {error && <div style={{color:'red'}}>{error}</div>}
    </div>
  );
}
