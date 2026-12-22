const assert = require('node:assert/strict');
const test = require('node:test');
const { createAnimationClock, getAnimationState, getMarkerPosition } = require('../public/animation-timeline.cjs');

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

test('the marker uses the expected hold and landing coordinates in both renderers', () => {
  assert.deepEqual(getMarkerPosition('2d', 0), { x: -66, y: -5 });
  assert.deepEqual(getMarkerPosition('2d', 1), { x: -228, y: 146 });
  assert.deepEqual(getMarkerPosition('webgl', 0), {
    x: -0.66,
    y: (0.17 + Math.sin(32 * Math.PI / 180) * 3.18) / Math.cos(32 * Math.PI / 180),
    z: 3.18
  });
  const webglLanding = getMarkerPosition('webgl', 1);
  assert.equal(webglLanding.x, -2.279);
  assert.ok(Math.abs(webglLanding.y -
    (-1.356 + Math.sin(32 * Math.PI / 180) * 3.235) / Math.cos(32 * Math.PI / 180)) < 1e-12);
  assert.equal(webglLanding.z, 3.235);
});
