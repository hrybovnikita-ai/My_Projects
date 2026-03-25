import { useState } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import Navbar from '../components/Navbar';
import { videoApi } from '../services/api';
import { useAuth } from '../hooks/useAuth';
import '../styles/globals.css';

export default function Upload() {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const [file, setFile] = useState(null);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [uploading, setUploading] = useState(false);

  if (authLoading) return null;
  if (!user) {
    router.push('/profile');
    return null;
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!file || !title.trim()) return;
    setUploading(true);
    const formData = new FormData();
    formData.append('video', file);
    formData.append('title', title);
    formData.append('description', description);
    videoApi
      .upload(formData)
      .then(() => router.push('/'))
      .catch(alert)
      .finally(() => setUploading(false));
  };

  return (
    <>
      <Head>
        <title>Загрузить видео</title>
      </Head>
      <Navbar />
      <main className="container" style={{ paddingTop: 32, maxWidth: 600 }}>
        <h1 style={{ marginBottom: 24 }}>Загрузить видео</h1>
        <form onSubmit={handleSubmit}>
          <input
            type="file"
            accept="video/*"
            onChange={(e) => setFile(e.target.files[0])}
            style={inputStyle}
            required
          />
          <input
            type="text"
            placeholder="Название"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            style={inputStyle}
            required
          />
          <textarea
            placeholder="Описание"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={4}
            style={{ ...inputStyle, resize: 'vertical' }}
          />
          <button
            type="submit"
            disabled={uploading}
            style={{
              background: '#ff0050',
              color: '#fff',
              padding: '12px 24px',
              borderRadius: 6,
              marginTop: 8,
            }}
          >
            {uploading ? 'Загрузка...' : 'Загрузить'}
          </button>
        </form>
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
