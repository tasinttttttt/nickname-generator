import assert from 'node:assert/strict';
import test from 'node:test';

import NicknameGenerator, {
  NicknameGenerator as NamedNicknameGenerator,
} from '../dist/index.js';

test('exports the generator as default and named exports', () => {
  assert.equal(NicknameGenerator, NamedNicknameGenerator);
});

test('generates a nickname using the configured separator and style', () => {
  const generator = new NicknameGenerator({
    separator: '_',
    style: 'uppercase',
    dictionary: 'fruits',
  });

  const nickname = generator.generate();
  assert.match(nickname, /^[A-Z]+_[A-Z]+_[A-Z-]+$/);
  assert.equal(nickname.split('_').length, 3);
});
