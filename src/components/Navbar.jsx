
// Navigasyon çubuğu bileşeni. Kullanıcıya göre menü ve çıkış/giriş seçenekleri sunar.
import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

// Navbar ana fonksiyonu. Kullanıcı ve logout fonksiyonu context'ten alınır.
export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    // Menüde kullanıcıya göre farklı linkler gösterilir
    <nav style={{padding:8, borderBottom:'1px solid #ccc', marginBottom:16}}>
      <Link to="/">İlanlar</Link> |
      <Link to="/price-suggestion">Fiyat Önerisi</Link> |
      {user ? (
        <>
          <Link to="/listings/new">İlan Ekle</Link> |
          {/* Admin ise ek menüler */}
          {user.role === 'admin' && <><Link to="/admin/listings">Admin İlanlar</Link> | <Link to="/admin/users">Kullanıcılar</Link> |</>}
          <span>Hoşgeldin, {user.role}</span> |
          <button onClick={logout}>Çıkış</button>
        </>
      ) : (
        <>
          <Link to="/login">Giriş</Link> |
          <Link to="/register">Kayıt</Link>
        </>
      )}
    </nav>
  );
}
