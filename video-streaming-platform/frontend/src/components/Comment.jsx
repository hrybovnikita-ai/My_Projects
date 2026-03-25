import { formatRelativeTime } from '../utils/helpers';

export default function Comment({ comment }) {
  return (
    <div style={styles.comment}>
      <div style={styles.avatar}>{comment.User?.name?.[0]?.toUpperCase() || '?'}</div>
      <div style={styles.content}>
        <div style={styles.header}>
          <span style={styles.author}>{comment.User?.name || 'Аноним'}</span>
          <span style={styles.date}>{formatRelativeTime(comment.createdAt)}</span>
        </div>
        <p style={styles.text}>{comment.text}</p>
      </div>
    </div>
  );
}

const styles = {
  comment: { display: 'flex', gap: 12, marginBottom: 16 },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: '50%',
    background: '#333',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  content: { flex: 1 },
  header: { display: 'flex', gap: 8, marginBottom: 4 },
  author: { fontWeight: 600 },
  date: { color: '#888', fontSize: 12 },
  text: { color: '#ccc' },
};
