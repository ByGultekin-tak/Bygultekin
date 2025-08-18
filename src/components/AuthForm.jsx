
// Kayıt ve giriş için ortak form bileşeni. React Hook Form ile validation sağlar.
import React from 'react';
import { useForm } from 'react-hook-form';

export default function AuthForm({ onSubmit, isRegister = false, loading }) {
  // useForm ile form state ve validasyon yönetimi
  const { register, handleSubmit, formState: { errors } } = useForm();

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      {/* Kullanıcı adı alanı sadece kayıt ekranında aktif */}
      <div>
        <label>Kullanıcı Adı</label>
        <input {...register('username', {
          required: isRegister,
          minLength: isRegister ? 3 : undefined,
          maxLength: isRegister ? 32 : undefined
        })} disabled={!isRegister} />
        {isRegister && errors.username && <span>3-32 karakter olmalı</span>}
      </div>
      {/* Email alanı, validasyon kuralları ile */}
      <div>
        <label>Email</label>
        <input type="email" {...register('email', {
          required: true,
          minLength: 5,
          maxLength: 100,
          pattern: {
            value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
            message: 'Geçerli email girin'
          }
        })} />
        {errors.email && <span>{errors.email.message || 'Geçerli email girin'}</span>}
      </div>
      {/* Şifre alanı, minimum uzunluk kontrolü ile */}
      <div>
        <label>Şifre</label>
        <input type="password" {...register('password', {
          required: true,
          minLength: 6,
          maxLength: 64
        })} />
        {errors.password && <span>6-64 karakter olmalı</span>}
      </div>
      <button type="submit" disabled={loading}>{isRegister ? 'Kayıt Ol' : 'Giriş Yap'}</button>
    </form>
  );
}
