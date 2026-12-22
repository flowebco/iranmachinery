(function (root, factory) {
  const animationTimeline = factory();
  if (typeof module === 'object' && module.exports) module.exports = animationTimeline;
  if (root) root.iranMachineryAnimation = animationTimeline;
})(typeof globalThis === 'undefined' ? null : globalThis, function () {
  function ease(t) {
    t = Math.min(1, Math.max(0, t));
    return t * t * (3 - 2 * t);
  }

  function getAnimationState(elapsed) {
    const time = elapsed % 16;
    return {
      drop: ease((time - 3.9) / 2.35) - ease((time - 11.5) / 2.4),
      retract: ease((time - 6.7) / 1.9) - ease((time - 9.2) / 1.8),
      release: ease((time - 6.23) / 0.55) - ease((time - 10.96) / 0.54)
    };
  }

  function createAnimationClock(reducedMotion) {
    let elapsed = reducedMotion ? 2 : 0;
    return {
      advance(delta) {
        if (!reducedMotion) elapsed += delta;
        return elapsed;
      }
    };
  }

  return { ease, getAnimationState, createAnimationClock };
});
