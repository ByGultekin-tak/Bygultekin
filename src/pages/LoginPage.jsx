
// Kullanıcı giriş sayfası. Form submit işlemi ve hata yönetimi burada yapılır.
import React, { useState } from 'react';
import AuthForm from '../components/AuthForm';
import { loginUser } from '../services/authService';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  // Yüklenme ve hata state'leri
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { login } = useAuth();

  // Form submit fonksiyonu
  const onSubmit = async (data) => {
    setLoading(true);
    setError('');
    try {
      const res = await loginUser(data);
      login(res); // Auth context'e login işlemini bildir
      navigate('/'); // Başarılıysa ana sayfaya yönlendir
    } catch (err) {
      setError(err.response?.data?.error || 'Giriş başarısız');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>Giriş Yap</h2>
      {/* Ortak AuthForm bileşeni kullanılır */}
      <AuthForm onSubmit={onSubmit} loading={loading} />
      {error && <div style={{color:'red'}}>{error}</div>}
    </div>
  );
}
