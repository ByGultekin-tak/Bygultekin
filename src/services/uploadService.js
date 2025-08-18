// 3D model dosyası yükleme servisi
import axios from 'axios';

export const upload3DModel = async (file, token) => {
  const formData = new FormData();
  formData.append('file', file);
  const res = await axios.post('/api/listings/upload-3d', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
      Authorization: `Bearer ${token}`
    }
  });
  return res.data.url;
};
