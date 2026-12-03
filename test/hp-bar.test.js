const test = require('node:test');
const assert = require('node:assert/strict');
const { loadScript } = require('./helpers/load-script');

test('HPバーのドット数は実機と同じく切り捨てで、HPが残っていれば最低1ドット', () => {
  const script = loadScript();

  assert.equal(script.evaluate('calcHPBarDots(267, 267)'), 48);
  // 切り上げだと 37 になる（267 × 36.5 / 48 = 203.0 付近）
  assert.equal(script.evaluate('calcHPBarDots(203, 267)'), 36);
  assert.equal(script.evaluate('calcHPBarDots(1, 267)'), 1);
  assert.equal(script.evaluate('calcHPBarDots(5, 267)'), 1);
  assert.equal(script.evaluate('calcHPBarDots(6, 267)'), 1);
  assert.equal(script.evaluate('calcHPBarDots(0, 267)'), 0);
  // 最大HPが48より小さいとき（みがわり等）も同じ式
  assert.equal(script.evaluate('calcHPBarDots(20, 41)'), 23);
});
