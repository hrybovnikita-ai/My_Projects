// Запуск: node tests/backend.test.js (из корня проекта, после npm install в backend/)
const assert = require('assert');
const path = require('path');
const backendModules = path.join(__dirname, '..', 'backend', 'node_modules');

function describe(name, fn) {
  console.log('\n' + name);
  fn();
}
function it(name, fn) {
  try {
    fn();
    console.log('  ✓', name);
  } catch (e) {
    console.error('  ✗', name, e.message);
    throw e;
  }
}

describe('Backend logic', () => {
  it('formatDuration: seconds to MM:SS', () => {
    const formatDuration = (s) => {
      if (!s || isNaN(s)) return '0:00';
      const m = Math.floor(s / 60);
      const sec = Math.floor(s % 60);
      return `${m}:${sec.toString().padStart(2, '0')}`;
    };
    assert.strictEqual(formatDuration(65), '1:05');
    assert.strictEqual(formatDuration(0), '0:00');
  });

  it('auth: password hashing', async () => {
    const bcrypt = require(path.join(backendModules, 'bcryptjs'));
    const hash = await bcrypt.hash('test123', 10);
    const ok = await bcrypt.compare('test123', hash);
    assert.strictEqual(ok, true);
  });

  it('auth: jwt sign/verify', () => {
    const jwt = require(path.join(backendModules, 'jsonwebtoken'));
    const secret = 'test-secret';
    const token = jwt.sign({ userId: 1 }, secret, { expiresIn: '1h' });
    const decoded = jwt.verify(token, secret);
    assert.strictEqual(decoded.userId, 1);
  });
});
