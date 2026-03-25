import Link from 'next/link';
import Image from 'next/image';
import { useAuth } from '../hooks/useAuth';

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <nav style={styles.nav}>
      <div style={styles.container}>
        <Link href="/" style={styles.logo}>
          <Image src="/logo.png" alt="Logo" width={120} height={40} />
        </Link>
        <div style={styles.links}>
          <Link href="/" style={styles.link}>Главная</Link>
          {user ? (
            <>
              <Link href="/upload" style={styles.link}>Загрузить</Link>
              <Link href="/profile" style={styles.link}>Профиль</Link>
              <button onClick={logout} style={styles.button}>Выйти</button>
            </>
          ) : (
            <Link href="/profile" style={styles.link}>Войти</Link>
          )}
        </div>
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    background: '#1a1a1a',
    padding: '12px 0',
    borderBottom: '1px solid #333',
  },
  container: {
    maxWidth: 1200,
    margin: '0 auto',
    padding: '0 20px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  logo: { display: 'flex', alignItems: 'center' },
  links: { display: 'flex', gap: 24, alignItems: 'center' },
  link: { color: '#fff', textDecoration: 'none' },
  button: {
    background: '#ff0050',
    color: '#fff',
    padding: '8px 16px',
    borderRadius: 6,
  },
};
