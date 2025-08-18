import React from 'react';
import { EXPERTISE_PARTS, EXPERTISE_STATUSES } from '../constants/expertiseParts';

export default function ExpertiseForm({ parts, setParts }) {
  // Parça statüsünü güncelle
  const handleChange = (idx, field, value) => {
    setParts(prev => prev.map((p, i) => i === idx ? { ...p, [field]: value } : p));
  };

  return (
    <div style={{border:'1px solid #ccc', padding:16, margin:'16px 0'}}>
      <h3>Araç Ekspertiz Bilgileri</h3>
      {parts.map((part, idx) => (
        <div key={part.part_name} style={{marginBottom:8}}>
          <strong>{part.part_name}:</strong>
          <select
            value={part.status}
            onChange={e => handleChange(idx, 'status', e.target.value)}
            style={{marginLeft:8}}
          >
            <option value="">Seçiniz</option>
            {EXPERTISE_STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
          <input
            type="text"
            placeholder="Not (opsiyonel)"
            value={part.note || ''}
            onChange={e => handleChange(idx, 'note', e.target.value)}
            style={{marginLeft:8, width:200}}
          />
        </div>
      ))}
    </div>
  );
}
