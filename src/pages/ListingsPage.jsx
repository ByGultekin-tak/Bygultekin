
// Tüm ilanların listelendiği ana sayfa.
import React, { useEffect, useState } from 'react';
import { getListings } from '../services/listingService';
import { Link } from 'react-router-dom';

export default function ListingsPage() {
  // State'ler: ilanlar, yüklenme ve hata
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Sayfa yüklendiğinde ilanları çek
  useEffect(() => {
    getListings()
      .then(setListings)
      .catch(() => setError('İlanlar yüklenemedi'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div>Yükleniyor...</div>;
  if (error) return <div style={{color:'red'}}>{error}</div>;

  return (
    <div>
      <h2>İlanlar</h2>
      {/* Yeni ilan oluşturma linki */}
      <Link to="/listings/new">Yeni İlan Oluştur</Link>
      <ul>
        {Array.isArray(listings) && listings.map(l => (
          <li key={l.id}>
            <Link to={`/listings/${l.id}`}>{l.title} - {l.price} TL</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
