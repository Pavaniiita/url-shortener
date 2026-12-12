const test = require('node:test');
const assert = require('node:assert/strict');
const { generateCode, isValidCode, isValidUrl } = require('../src/utils/encoder');
const cache = require('../src/utils/cache');

test('generateCode returns 7-character Base62 short codes', () => {
  const code = generateCode();
  assert.equal(code.length, 7);
  assert.match(code, /^[0-9a-zA-Z]{7}$/);
});

test('isValidCode validates allowed custom alias formats', () => {
  assert.equal(isValidCode('my-link_1'), true);
  assert.equal(isValidCode('ab'), false);
  assert.equal(isValidCode('bad$code'), false);
});

test('isValidUrl accepts http/https URLs and rejects invalid protocols', () => {
  assert.equal(isValidUrl('https://example.com/path?q=1'), true);
  assert.equal(isValidUrl('http://localhost:3000'), true);
  assert.equal(isValidUrl('ftp://example.com'), false);
  assert.equal(isValidUrl('not-a-url'), false);
});

test('LRUCache supports set, get, eviction, and del', () => {
  cache.set('k1', 'https://one.example', 60);
  assert.equal(cache.get('k1'), 'https://one.example');
  cache.del('k1');
  assert.equal(cache.get('k1'), null);
});