// Admin paneli: Kullanıcı yönetimi sayfası
import React, { useEffect, useState } from 'react';
import { getUsers, updateUserRole } from '../services/adminService';
import { useAuth } from '../context/AuthContext';

export default function AdminUsersPage() {
  // State ve context
  const { token, user } = useAuth();
  const [users, setUsers] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  // Sayfa yüklendiğinde kullanıcıları çek
  useEffect(() => {
    if (!user || user.role !== 'admin') return;
    getUsers(token)
      .then(setUsers)
      .catch(() => setError('Kullanıcılar yüklenemedi'))
      .finally(() => setLoading(false));
  }, [token, user]);

  // Rol değiştirme işlemi
  const handleRoleChange = async (id, role) => {
    await updateUserRole(id, role, token);
    setUsers(users => users.map(u => u.id === id ? { ...u, role } : u));
  };

  if (!user || user.role !== 'admin') return <div>Yetkisiz erişim</div>;
  if (loading) return <div>Yükleniyor...</div>;
  if (error) return <div style={{color:'red'}}>{error}</div>;

  return (
    <div>
      <h2>Kullanıcılar</h2>
      <table>
        <thead>
          <tr>
            <th>ID</th><th>Kullanıcı Adı</th><th>Email</th><th>Rol</th><th>İşlem</th>
          </tr>
        </thead>
        <tbody>
          {users.map(u => (
            <tr key={u.id}>
              <td>{u.id}</td>
              <td>{u.username}</td>
              <td>{u.email}</td>
              <td>{u.role}</td>
              <td>
                <select value={u.role} onChange={e => handleRoleChange(u.id, e.target.value)}>
                  <option value="user">user</option>
                  <option value="admin">admin</option>
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
