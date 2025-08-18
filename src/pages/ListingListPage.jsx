import React, { useEffect, useState } from 'react';
import { getListings, deleteListing } from '../services/listingService';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function ListingListPage() {
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const { token } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    fetchListings();
  }, []);

  const fetchListings = async () => {
    setLoading(true);
    try {
      const data = await getListings();
      setListings(data);
    } catch {
      setListings([]);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Bu ilanı silmek istediğinize emin misiniz?')) return;
    try {
      await deleteListing(id, token);
      setListings(listings.filter(l => l.id !== id));
    } catch {
      alert('Silme işlemi başarısız!');
    }
  };

  const handleEdit = (id) => {
    navigate(`/ilanlar/duzenle/${id}`);
  };

  if (loading) return <div>Yükleniyor...</div>;

  return (
    <div>
      <h2>İlanlarım</h2>
      <button onClick={() => navigate('/ilanlar/yeni')}>Yeni İlan Ekle</button>
      <table border="1" cellPadding={8} style={{marginTop:16}}>
        <thead>
          <tr>
            <th>Başlık</th>
            <th>Kategori</th>
            <th>Fiyat</th>
            <th>İşlemler</th>
          </tr>
        </thead>
        <tbody>
          {listings.map(listing => (
            <tr key={listing.id}>
              <td>{listing.title}</td>
              <td>{listing.category}</td>
              <td>{listing.price}</td>
              <td>
                <button onClick={() => handleEdit(listing.id)}>Düzenle</button>
                <button onClick={() => handleDelete(listing.id)} style={{marginLeft:8}}>Sil</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
