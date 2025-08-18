import React, { useState, useEffect } from 'react';
import ExpertiseForm from '../components/ExpertiseForm';
import { EXPERTISE_PARTS } from '../constants/expertiseParts';
import { createListing } from '../services/listingService';
import { upload3DModel } from '../services/uploadService';
import { estimatePrice } from '../services/estimateService';
import { getCarBrands, getCarModels } from '../services/carService';
import { getPriceRange } from '../services/priceRangeService';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function ListingCreatePage() {
  // Form state, hata ve yüklenme state'leri
  const [form, setForm] = useState({
    title: '',
    description: '',
    price: '',
    category: 'vehicle',
    brand_id: '',
    model_id: ''
  });
  const [brands, setBrands] = useState([]);
  const [models, setModels] = useState([]);
  const [model3DFile, setModel3DFile] = useState(null);
  const [model3DUploading, setModel3DUploading] = useState(false);
  const [autoPrice, setAutoPrice] = useState(null);
  const [autoPriceLoading, setAutoPriceLoading] = useState(false);
  // Araç markalarını çek
  useEffect(() => {
    getCarBrands().then(setBrands);
  }, []);

  // Marka değişince modelleri çek
  useEffect(() => {
    if (form.brand_id) {
      getCarModels(form.brand_id).then(setModels);
    } else {
      setModels([]);
    }
  }, [form.brand_id]);
  // Otomatik fiyat tahmini
  const handleEstimatePrice = async e => {
    e.preventDefault();
    setAutoPriceLoading(true);
    setError('');
    try {
      const data = {
        land_value: Number(form.land_value) || 0,
        fault_distance: Number(form.fault_distance) || 0,
        important_distance: Number(form.important_distance) || 0,
        model_3d_url: form.model_3d_url || ''
      };
      const price = await estimatePrice(data, token);
      setAutoPrice(price);
      setForm(f => ({ ...f, price: price }));
    } catch {
      setError('Fiyat tahmini alınamadı');
    } finally {
      setAutoPriceLoading(false);
    }
  };
  const [priceRange, setPriceRange] = useState({ min_price: null, max_price: null });
  const [priceRangeLoading, setPriceRangeLoading] = useState(false);
  const [expertiseParts, setExpertiseParts] = useState(EXPERTISE_PARTS.map(part => ({ part_name: part, status: '', note: '' })));
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { token } = useAuth();
  const navigate = useNavigate();

  // Fiyat aralığı önerisini al
  useEffect(() => {
    const fetchRange = async () => {
      setPriceRangeLoading(true);
      let data = { category: form.category };
      if (form.category === 'real_estate') {
        data = {
          ...data,
          land_value: Number(form.land_value) || 0,
          fault_distance: Number(form.fault_distance) || 0,
          important_distance: Number(form.important_distance) || 0,
          model_3d_url: form.model_3d_url || ''
        };
      } else if (form.category === 'vehicle') {
        data = {
          ...data,
          brand_id: Number(form.brand_id) || 0,
          model_id: Number(form.model_id) || 0
        };
      }
      try {
        const range = await getPriceRange(data, token);
        setPriceRange(range);
      } catch {
        setPriceRange({ min_price: null, max_price: null });
      } finally {
        setPriceRangeLoading(false);
      }
    };
    // Sadece fiyatı etkileyen alanlar değişince tetikle
    if (form.category === 'real_estate') {
      fetchRange();
    } else if (form.category === 'vehicle' && form.brand_id && form.model_id) {
      fetchRange();
    }
  }, [form.category, form.land_value, form.fault_distance, form.important_distance, form.model_3d_url, form.brand_id, form.model_id, token]);

  // Form input değişikliği
  const handleChange = e => {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
    // Marka değişirse modeli sıfırla
    if (name === 'brand_id') {
      setForm(f => ({ ...f, brand_id: value, model_id: '' }));
    }
  };

  // 3D model dosyası seçildiğinde yükle
  const handle3DModelChange = async e => {
    const file = e.target.files[0];
    if (!file) return;
    setModel3DFile(file);
    setModel3DUploading(true);
    try {
      const url = await upload3DModel(file, token);
      setForm(f => ({ ...f, model_3d_url: url }));
    } catch {
      setError('3D model yüklenemedi');
    } finally {
      setModel3DUploading(false);
    }
  };

  // Form submit işlemi
  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      // Ekspertiz verilerini de ekle (araç ise)
      let payload = { ...form, price: Number(form.price) };
      if (form.category === 'vehicle') {
        payload.expertise_parts = expertiseParts;
      }
      await createListing(payload, token);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.error || 'İlan oluşturulamadı');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>Yeni İlan Oluştur</h2>
      {/* İlan oluşturma formu */}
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
          <input
            name="price"
            type="number"
            value={form.price}
            onChange={handleChange}
            required
            min={priceRange.min_price ?? undefined}
            max={priceRange.max_price ?? undefined}
            disabled={priceRangeLoading}
          />
          {priceRange.min_price !== null && priceRange.max_price !== null && (
            <span style={{marginLeft:8, color:'gray'}}>
              (Önerilen: {priceRange.min_price.toLocaleString()} ₺ - {priceRange.max_price.toLocaleString()} ₺)
            </span>
          )}
        </div>
        {/* Fiyat aralığı dışında girişte uyarı */}
        {form.price && priceRange.min_price !== null && priceRange.max_price !== null &&
          (Number(form.price) < priceRange.min_price || Number(form.price) > priceRange.max_price) && (
            <div style={{color:'red', marginBottom:8}}>
              Fiyat, önerilen aralık dışında! Lütfen {priceRange.min_price.toLocaleString()} ₺ ile {priceRange.max_price.toLocaleString()} ₺ arasında bir değer girin.
            </div>
        )}
        <div>
          <label>Kategori</label>
          <select name="category" value={form.category} onChange={handleChange}>
            <option value="vehicle">Araç</option>
            <option value="real_estate">Emlak</option>
          </select>
        </div>
        {form.category === 'vehicle' && (
          <>
            <div>
              <label>Marka</label>
              <select name="brand_id" value={form.brand_id} onChange={handleChange} required>
                <option value="">Seçiniz</option>
                {brands.map(b => <option key={b.id} value={b.id}>{b.name}</option>)}
              </select>
            </div>
            <div>
              <label>Model</label>
              <select name="model_id" value={form.model_id} onChange={handleChange} required>
                <option value="">Seçiniz</option>
                {models.map(m => <option key={m.id} value={m.id}>{m.name}</option>)}
              </select>
            </div>
            {/* Ekspertiz formu */}
            <ExpertiseForm parts={expertiseParts} setParts={setExpertiseParts} />
          </>
        )}
        {/* Emlak için ek alanlar */}
        {form.category === 'real_estate' && (
          <>
            <div>
              <label>Arsa Değeri (₺)</label>
              <input name="land_value" type="number" value={form.land_value || ''} onChange={handleChange} />
            </div>
            <div>
              <label>Fay Hattına Uzaklık (km)</label>
              <input name="fault_distance" type="number" value={form.fault_distance || ''} onChange={handleChange} />
            </div>
            <div>
              <label>Önemli Yerlere Uzaklık (km)</label>
              <input name="important_distance" type="number" value={form.important_distance || ''} onChange={handleChange} />
            </div>
            <div>
              <label>3D Model Yükle</label>
              <input type="file" accept=".glb,.gltf,.obj,.fbx,.zip" onChange={handle3DModelChange} disabled={model3DUploading} />
              {model3DUploading && <span>Yükleniyor...</span>}
              {form.model_3d_url && <span style={{color:'green'}}>Yüklendi</span>}
            </div>
            <div style={{marginTop:8}}>
              <button type="button" onClick={handleEstimatePrice} disabled={autoPriceLoading || model3DUploading}>
                {autoPriceLoading ? 'Hesaplanıyor...' : 'Fiyatı Otomatik Hesapla'}
              </button>
              {autoPrice !== null && (
                <span style={{marginLeft:12, color:'blue'}}>Tahmini Fiyat: {autoPrice} ₺</span>
              )}
            </div>
          </>
        )}
        <button type="submit" disabled={loading}>Oluştur</button>
      </form>
      {error && <div style={{color:'red'}}>{error}</div>}
    </div>
  );
}
