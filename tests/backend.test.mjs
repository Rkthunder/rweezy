import test from 'node:test';
import assert from 'node:assert';

test('basic health check mock test', () => {
  const status = 'ok';
  assert.strictEqual(status, 'ok');
});
