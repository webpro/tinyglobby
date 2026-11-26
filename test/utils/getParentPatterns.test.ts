import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { getParentPatterns } from '../../src/utils.ts';

describe('getParentPatterns', () => {
  test('returns every parent of a pattern', () => {
    assert.deepEqual(getParentPatterns('a/b/c.txt'), ['a', 'a/b']);
  });

  test('keeps leading globstars in front of the first parent', () => {
    assert.deepEqual(getParentPatterns('**/a/b/c.txt'), ['**/a', '**/a/b']);
  });

  test('keeps globstars after the first parent', () => {
    assert.deepEqual(getParentPatterns('a/**/c.txt'), ['a', 'a/**']);
  });

  test('has no parents with only a globstar in front', () => {
    assert.deepEqual(getParentPatterns('**/c.txt'), []);
  });

  test('has no parents without a directory', () => {
    assert.deepEqual(getParentPatterns('c.txt'), []);
  });
});
