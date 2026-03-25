// Запуск: node tests/api.test.js (backend должен быть запущен на localhost:5000)
const API = process.env.API_URL || 'http://localhost:5000/api';

async function request(method, path, body, token) {
  const opts = { method, headers: { 'Content-Type': 'application/json' } };
  if (body) opts.body = JSON.stringify(body);
  if (token) opts.headers.Authorization = `Bearer ${token}`;
  const res = await fetch(`${API}${path}`, opts);
  const data = res.ok ? await res.json().catch(() => ({})) : null;
  return { status: res.status, data };
}

async function run() {
  console.log('API Tests\n');
  let token = null;

  const health = await fetch(API.replace('/api', '') + '/api/health').then((r) => r.json());
  console.log(health.ok ? '✓ Health OK' : '✗ Health failed');
  if (!health.ok) return;

  const reg = await request('POST', '/auth/register', {
    name: 'ApiTest',
    email: 'apitest@test.com',
    password: 'test123456',
  });
  if (reg.status === 201) {
    token = reg.data.token;
    console.log('✓ Register OK');
  } else {
    const login = await request('POST', '/auth/login', {
      email: 'apitest@test.com',
      password: 'test123456',
    });
    if (login.status === 200) {
      token = login.data.token;
      console.log('✓ Login OK');
    } else {
      console.log('✗ Auth failed:', reg.data?.message || login.data?.message);
    }
  }

  const videos = await request('GET', '/videos');
  console.log(videos.status === 200 ? '✓ GET /videos OK' : '✗ GET /videos failed');

  if (token) {
    const me = await request('GET', '/auth/me', null, token);
    console.log(me.status === 200 ? '✓ GET /auth/me OK' : '✗ GET /auth/me failed');
  }

  console.log('\nDone');
}

run().catch((e) => {
  console.error(e.message);
  process.exit(1);
});
