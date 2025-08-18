
// İlan detay sayfası. Silme ve düzenleme işlemleri burada yapılır.
import React, { useEffect, useState } from 'react';
import { getListing, deleteListing } from '../services/listingService';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function ListingDetailPage() {
  // Parametre, state ve context
  const { id } = useParams();
  const [listing, setListing] = useState(null);
  const [error, setError] = useState('');
  const { user, token } = useAuth();
  const navigate = useNavigate();

  // Sayfa yüklendiğinde ilanı çek
  useEffect(() => {
    getListing(id)
      .then(setListing)
      .catch(() => setError('İlan bulunamadı'));
  }, [id]);

  // Silme işlemi
  const handleDelete = async () => {
    if (!window.confirm('Silmek istediğinize emin misiniz?')) return;
    try {
      await deleteListing(id, token);
      navigate('/');
    } catch {
      setError('Silme işlemi başarısız');
    }
  };

  if (error) return <div style={{color:'red'}}>{error}</div>;
  if (!listing) return <div>Yükleniyor...</div>;

  // Sadece ilan sahibi veya admin düzenleyebilir/silebilir
  const isOwnerOrAdmin = user && (user.id === listing.user_id || user.role === 'admin');

  return (
    <div>
      <h2>{listing.title}</h2>
      <p>{listing.description}</p>
      <p>Fiyat: {listing.price} TL</p>
      <p>Kategori: {listing.category}</p>
      {isOwnerOrAdmin && (
        <>
          <Link to={`/listings/${id}/edit`}>Düzenle</Link>
          <button onClick={handleDelete}>Sil</button>
        </>
      )}
      <br />
      <Link to="/">Tüm ilanlara dön</Link>
    </div>
  );
}
