import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import Navbar from '../../components/Navbar';
import Comment from '../../components/Comment';
import { videoApi, commentApi } from '../../services/api';
import { useAuth } from '../../hooks/useAuth';
import { formatRelativeTime } from '../../utils/helpers';
import '../../styles/globals.css';

export default function VideoPage() {
  const router = useRouter();
  const { id } = router.query;
  const { user } = useAuth();
  const [video, setVideo] = useState(null);
  const [comments, setComments] = useState([]);
  const [commentText, setCommentText] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    Promise.all([videoApi.getById(id), commentApi.getByVideoId(id)])
      .then(([vRes, cRes]) => {
        setVideo(vRes.data.video);
        setComments(cRes.data.comments || []);
      })
      .catch(() => setVideo(null))
      .finally(() => setLoading(false));
  }, [id]);

  const handleComment = (e) => {
    e.preventDefault();
    if (!commentText.trim() || !user) return;
    commentApi.create(id, commentText.trim()).then((res) => {
      setComments([res.data.comment, ...comments]);
      setCommentText('');
    });
  };

  if (loading) return <div>Загрузка...</div>;
  if (!video) return <div>Видео не найдено</div>;

  return (
    <>
      <Head>
        <title>{video.title}</title>
      </Head>
      <Navbar />
      <main className="container" style={{ paddingTop: 32 }}>
        <div style={{ maxWidth: 900 }}>
          <video
            controls
            width="100%"
            style={{ background: '#000', borderRadius: 8 }}
            src={video.videoUrl}
            poster={video.thumbnailUrl}
          />
          <h1 style={{ marginTop: 16 }}>{video.title}</h1>
          <p style={{ color: '#aaa', marginBottom: 24 }}>
            {video.User?.name} • {formatRelativeTime(video.createdAt)}
          </p>
          <p style={{ marginBottom: 32 }}>{video.description || ''}</p>

          <h2 style={{ marginBottom: 16 }}>Комментарии ({comments.length})</h2>
          {user && (
            <form onSubmit={handleComment} style={{ marginBottom: 24 }}>
              <textarea
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                placeholder="Написать комментарий..."
                rows={3}
                style={{
                  width: '100%',
                  padding: 12,
                  background: '#1a1a1a',
                  border: '1px solid #333',
                  borderRadius: 8,
                  color: '#fff',
                  marginBottom: 8,
                }}
              />
              <button
                type="submit"
                style={{
                  background: '#ff0050',
                  color: '#fff',
                  padding: '8px 20px',
                  borderRadius: 6,
                }}
              >
                Отправить
              </button>
            </form>
          )}
          {comments.map((c) => (
            <Comment key={c.id} comment={c} />
          ))}
        </div>
      </main>
    </>
  );
}
