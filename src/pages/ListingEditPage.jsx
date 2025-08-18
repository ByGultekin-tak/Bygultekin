
// İlan düzenleme sayfası. Form state ve submit işlemleri burada yönetilir.
import React, { useEffect, useState } from 'react';
import { getListing, updateListing } from '../services/listingService';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function ListingEditPage() {
  // Parametre, form state, hata ve yüklenme state'leri
  const { id } = useParams();
  const [form, setForm] = useState({ title: '', description: '', price: '', category: 'vehicle' });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { token } = useAuth();
  const navigate = useNavigate();

  // Sayfa yüklendiğinde ilanı çek ve formu doldur
  useEffect(() => {
    getListing(id)
      .then(l => setForm({ ...l, price: l.price.toString() }))
      .catch(() => setError('İlan bulunamadı'))
      .finally(() => setLoading(false));
  }, [id]);

  // Form alanı değiştiğinde state güncellenir
  const handleChange = e => {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }));
  };

  // Form submit işlemi
  const handleSubmit = async e => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await updateListing(id, { ...form, price: Number(form.price) }, token);
      navigate(`/listings/${id}`);
    } catch (err) {
      setError(err.response?.data?.error || 'Güncelleme başarısız');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div>Yükleniyor...</div>;
  if (error) return <div style={{color:'red'}}>{error}</div>;

  return (
    <div>
      <h2>İlanı Düzenle</h2>
      {/* İlan düzenleme formu */}
      <form onSubmit={handleSubmit}>
        <div>
          <label>Başlık</label>
          <input name="title" value={form.title} onChange={handleChange} required />
        </div>
        <div>
          <label>Açıklama</label>
          <textarea name="description" value={form.description} onChange={handleChange} />
        </div>
        <div>
          <label>Fiyat</label>
          <input name="price" type="number" value={form.price} onChange={handleChange} required />
        </div>
        <div>
          <label>Kategori</label>
          <select name="category" value={form.category} onChange={handleChange}>
            <option value="vehicle">Araç</option>
            <option value="real_estate">Emlak</option>
          </select>
        </div>
        <button type="submit" disabled={loading}>Kaydet</button>
      </form>
      {error && <div style={{color:'red'}}>{error}</div>}
    </div>
  );
}
