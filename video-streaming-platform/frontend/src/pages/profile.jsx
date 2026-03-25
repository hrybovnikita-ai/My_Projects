import { useState } from 'react';
import Head from 'next/head';
import Navbar from '../components/Navbar';
import { authApi } from '../services/api';
import { useAuth } from '../hooks/useAuth';
import '../styles/globals.css';

export default function Profile() {
  const { user, login } = useAuth();
  const [mode, setMode] = useState('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    setLoading(true);
    authApi
      .login(email, password)
      .then((res) => login(res.data.user, res.data.token))
      .catch((err) => alert(err.response?.data?.message || 'Ошибка входа'))
      .finally(() => setLoading(false));
  };

  const handleRegister = (e) => {
    e.preventDefault();
    setLoading(true);
    authApi
      .register(name, email, password)
      .then((res) => login(res.data.user, res.data.token))
      .catch((err) => alert(err.response?.data?.message || 'Ошибка регистрации'))
      .finally(() => setLoading(false));
  };

  return (
    <>
      <Head>
        <title>Профиль</title>
      </Head>
      <Navbar />
      <main className="container" style={{ paddingTop: 32, maxWidth: 400 }}>
        <h1 style={{ marginBottom: 24 }}>Профиль</h1>
        {user ? (
          <div style={{ background: '#1a1a1a', padding: 24, borderRadius: 8 }}>
            <p><strong>Имя:</strong> {user.name}</p>
            <p><strong>Email:</strong> {user.email}</p>
          </div>
        ) : (
          <>
            <div style={{ display: 'flex', gap: 16, marginBottom: 24 }}>
              <button
                onClick={() => setMode('login')}
                style={{
                  background: mode === 'login' ? '#ff0050' : '#333',
                  color: '#fff',
                  padding: '8px 16px',
                  borderRadius: 6,
                }}
              >
                Вход
              </button>
              <button
                onClick={() => setMode('register')}
                style={{
                  background: mode === 'register' ? '#ff0050' : '#333',
                  color: '#fff',
                  padding: '8px 16px',
                  borderRadius: 6,
                }}
              >
                Регистрация
              </button>
            </div>
            {mode === 'login' ? (
              <form onSubmit={handleLogin}>
                <input
                  type="email"
                  placeholder="Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  style={inputStyle}
                />
                <input
                  type="password"
                  placeholder="Пароль"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  style={inputStyle}
                />
                <button type="submit" disabled={loading} style={btnStyle}>
                  Войти
                </button>
              </form>
            ) : (
              <form onSubmit={handleRegister}>
                <input
                  type="text"
                  placeholder="Имя"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  style={inputStyle}
                />
                <input
                  type="email"
                  placeholder="Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  style={inputStyle}
                />
                <input
                  type="password"
                  placeholder="Пароль"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  minLength={6}
                  style={inputStyle}
                />
                <button type="submit" disabled={loading} style={btnStyle}>
                  Зарегистрироваться
                </button>
              </form>
            )}
          </>
        )}
      </main>
    </>
  );
}

const inputStyle = {
  display: 'block',
  width: '100%',
  padding: 12,
  marginBottom: 16,
  background: '#1a1a1a',
  border: '1px solid #333',
  borderRadius: 8,
  color: '#fff',
};
const btnStyle = {
  background: '#ff0050',
  color: '#fff',
  padding: '12px 24px',
  borderRadius: 6,
};
