// Fiyat öneri sistemi sayfası. Kullanıcıdan araç veya emlak bilgisi alıp fiyat tahmini sunar.
import React, { useState } from 'react';
import { getPriceSuggestion } from '../services/priceService';

export default function PriceSuggestionPage() {
  // Form state, sonuç, hata ve yüklenme state'leri
  const [form, setForm] = useState({ category: 'vehicle', brand: '', model: '', year: '', km: '', city: '', sq_meters: '', rooms: '' });
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Form alanı değiştiğinde state güncellenir
  const handleChange = e => {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }));
  };

  // Form submit işlemi
  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setResult(null);
    try {
      const req = { ...form };
      if (form.category === 'vehicle') {
        req.year = Number(form.year);
        req.km = Number(form.km);
      } else {
        req.sq_meters = Number(form.sq_meters);
        req.rooms = Number(form.rooms);
      }
      const res = await getPriceSuggestion(req);
      setResult(res);
    } catch (err) {
      setError(err.response?.data?.error || 'Fiyat önerisi alınamadı');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>Fiyat Öneri Sistemi</h2>
      {/* Fiyat öneri formu */}
      <form onSubmit={handleSubmit}>
        <div>
          <label>Kategori</label>
          <select name="category" value={form.category} onChange={handleChange}>
            <option value="vehicle">Araç</option>
            <option value="real_estate">Emlak</option>
          </select>
        </div>
        {form.category === 'vehicle' ? (
          <>
            <div>
              <label>Marka</label>
              <input name="brand" value={form.brand} onChange={handleChange} required />
            </div>
            <div>
              <label>Model</label>
              <input name="model" value={form.model} onChange={handleChange} required />
            </div>
            <div>
              <label>Yıl</label>
              <input name="year" type="number" value={form.year} onChange={handleChange} required />
            </div>
            <div>
              <label>Kilometre</label>
              <input name="km" type="number" value={form.km} onChange={handleChange} required />
            </div>
          </>
        ) : (
          <>
            <div>
              <label>Şehir</label>
              <input name="city" value={form.city} onChange={handleChange} required />
            </div>
            <div>
              <label>Metrekare</label>
              <input name="sq_meters" type="number" value={form.sq_meters} onChange={handleChange} required />
            </div>
            <div>
              <label>Oda Sayısı</label>
              <input name="rooms" type="number" value={form.rooms} onChange={handleChange} required />
            </div>
          </>
        )}
        <button type="submit" disabled={loading}>Fiyat Önerisi Al</button>
      </form>
      {result && (
        <div>
          <h4>Tahmini Fiyat Aralığı</h4>
          <p>{result.min_price.toLocaleString()} TL - {result.max_price.toLocaleString()} TL</p>
        </div>
      )}
      {error && <div style={{color:'red'}}>{error}</div>}
    </div>
  );
}
