
// Admin paneli: Onay bekleyen ilanlar sayfası
import React, { useEffect, useState } from 'react';
import { getPendingListings, approveListing, rejectListing } from '../services/adminService';
import { useAuth } from '../context/AuthContext';

export default function AdminListingsPage() {
  // State ve context
  const { token, user } = useAuth();
  const [listings, setListings] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  // Sayfa yüklendiğinde ilanları çek
  useEffect(() => {
    if (!user || user.role !== 'admin') return;
    getPendingListings(token)
      .then(setListings)
      .catch(() => setError('Onay bekleyen ilanlar yüklenemedi'))
      .finally(() => setLoading(false));
  }, [token, user]);

  // Onayla işlemi
  const handleApprove = async (id) => {
    await approveListing(id, token);
    setListings(listings => listings.filter(l => l.id !== id));
  };
  // Reddet işlemi
  const handleReject = async (id) => {
    await rejectListing(id, token);
    setListings(listings => listings.filter(l => l.id !== id));
  };

  if (!user || user.role !== 'admin') return <div>Yetkisiz erişim</div>;
  if (loading) return <div>Yükleniyor...</div>;
  if (error) return <div style={{color:'red'}}>{error}</div>;

  return (
    <div>
      <h2>Onay Bekleyen İlanlar</h2>
      <ul>
        {listings.map(l => (
          <li key={l.id}>
            {l.title} - {l.price} TL
            <button onClick={() => handleApprove(l.id)}>Onayla</button>
            <button onClick={() => handleReject(l.id)}>Reddet</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
