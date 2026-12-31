import assert from 'node:assert/strict';
import test from 'node:test';
import { currentEvent } from '../src/events.js';

const maths = { event: 'Quick Maths', timestamp: 1000 };

test('Quick Maths is active for exactly 15 seconds', () => {
  assert.equal(currentEvent([maths], 999), null);
  assert.equal(currentEvent([maths], 1000), maths);
  assert.equal(currentEvent([maths], 15999), maths);
  assert.equal(currentEvent([maths], 16000), null);
});

test('the latest started event takes precedence', () => {
  const egg = { event: 'Dragon Egg', timestamp: 5000 };
  assert.equal(currentEvent([maths, egg], 4999), maths);
  assert.equal(currentEvent([maths, egg], 5000), egg);
  assert.equal(currentEvent([], 5000), null);
});
