const assert = require('node:assert/strict');
const test = require('node:test');
const { createAnimationClock, getAnimationState } = require('../public/animation-timeline.cjs');

test('the marker drop, release, and arm retreat follow the expected timeline', () => {
  assert.deepEqual(getAnimationState(2), { drop: 0, retract: 0, release: 0 });

  const approach = getAnimationState(5);
  assert.ok(approach.drop > 0 && approach.drop < 1);
  assert.equal(approach.retract, 0);
  assert.equal(approach.release, 0);

  const placed = getAnimationState(8.6);
  assert.deepEqual(placed, { drop: 1, retract: 1, release: 1 });

  assert.deepEqual(getAnimationState(11.5), { drop: 1, retract: 0, release: 0 });
  assert.deepEqual(getAnimationState(14), { drop: 0, retract: 0, release: 0 });
});

test('the animation repeats every 16 seconds and stays within normalized bounds', () => {
  for (let elapsed = 0; elapsed <= 32; elapsed += 0.05) {
    const state = getAnimationState(elapsed);
    for (const value of Object.values(state)) {
      assert.ok(value >= 0 && value <= 1, `${value} at ${elapsed}s`);
    }
  }

  assert.deepEqual(getAnimationState(18), getAnimationState(2));
});

test('reduced motion holds the initial frame while normal playback advances', () => {
  const reducedMotionClock = createAnimationClock(true);
  assert.equal(reducedMotionClock.advance(0.25), 2);
  assert.equal(reducedMotionClock.advance(1), 2);

  const normalClock = createAnimationClock(false);
  assert.equal(normalClock.advance(0.25), 0.25);
});
