import Link from 'next/link';
import { formatDuration, formatRelativeTime } from '../utils/helpers';

export default function VideoCard({ video }) {
  return (
    <Link href={`/video/${video.id}`} style={styles.card}>
      <div style={styles.thumbnail}>
        {video.thumbnailUrl ? (
          <img src={video.thumbnailUrl} alt={video.title} style={styles.img} />
        ) : (
          <div style={{ ...styles.img, background: '#333', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            ▶
          </div>
        )}
        <span style={styles.duration}>{formatDuration(video.duration)}</span>
      </div>
      <div style={styles.info}>
        <h3 style={styles.title}>{video.title}</h3>
        <p style={styles.meta}>
          {video.User?.name || 'Автор'} • {formatRelativeTime(video.createdAt)}
        </p>
      </div>
    </Link>
  );
}

const styles = {
  card: {
    display: 'block',
    textDecoration: 'none',
    color: 'inherit',
    background: '#1a1a1a',
    borderRadius: 8,
    overflow: 'hidden',
  },
  thumbnail: { position: 'relative', aspectRatio: '16/9' },
  img: { width: '100%', height: 'auto', display: 'block' },
  duration: {
    position: 'absolute',
    bottom: 8,
    right: 8,
    background: 'rgba(0,0,0,0.8)',
    padding: '2px 6px',
    borderRadius: 4,
    fontSize: 12,
  },
  info: { padding: 12 },
  title: { fontSize: 16, marginBottom: 4, lineHeight: 1.3 },
  meta: { fontSize: 12, color: '#aaa' },
};
