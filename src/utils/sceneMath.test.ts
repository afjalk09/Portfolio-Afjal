import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computePose,
  computeHeroFit,
  computePlaybackRate,
  formatCounter,
  nextCaseIndex,
  prevCaseIndex,
  computeViewportUnit,
} from './sceneMath';

test('desktop hero pose covers 1440x900 viewport and is top-anchored', () => {
  const pose = computePose('hero', 1440, 900);
  assert.equal(pose.isMobile, false);
  assert.equal(pose.y, 0);
  assert.ok(pose.s >= 900 / 810 - 1e-6);
  assert.ok(Math.abs(pose.x - (1440 - 1440 * pose.s) / 2) < 1e-6);
});

test('desktop case pose keeps laptop vertical bounds inside nav and bottom margin', () => {
  const pose = computePose('case', 1440, 900);
  const laptopTop = pose.y + 79 * pose.s;
  const laptopBottom = pose.y + 762 * pose.s;
  assert.ok(laptopTop >= 60, `Expected laptop top >= 60, got ${laptopTop}`);
  assert.ok(laptopBottom <= 900 - 20, `Expected laptop bottom <= 880, got ${laptopBottom}`);
});

test('mobile hero and case poses switch cleanly below 820px', () => {
  const hero = computePose('hero', 390, 844);
  assert.equal(hero.isMobile, true);
  assert.ok(hero.s > 0.4 && hero.s < 0.7);

  const casePose = computePose('case', 390, 844, 150, 100);
  assert.equal(casePose.isMobile, true);
  assert.ok(casePose.s >= 0.2);
  assert.ok(casePose.x < 390 / 2);
});

test('computeHeroFit keeps wordmark and badge inside visible desktop frame', () => {
  const pose = computePose('hero', 1440, 900);
  const fit = computeHeroFit(pose, 1440, 900);
  assert.ok(fit.wmWidth > 800 && fit.wmWidth <= 1440);
  assert.ok(fit.badgeLeft <= 986);
  assert.ok(fit.badgeTop <= -165);
  assert.ok(fit.scriptLeft > fit.wmLeft);
});

test('computePlaybackRate peaks mid-transition and stays >= 1.2', () => {
  const start = computePlaybackRate(0, 5.2);
  const mid = computePlaybackRate(2.4, 5.2);
  const end = computePlaybackRate(5.2, 5.2);
  assert.ok(start >= 1.2);
  assert.ok(mid > start);
  assert.ok(mid > end);
  assert.ok(mid <= 4.21);
  assert.ok(end >= 1.2);
});

test('case navigation and counter formatting handle wrap and hero return', () => {
  assert.equal(formatCounter(0, 6), '01 / 06');
  assert.equal(formatCounter(5, 6), '06 / 06');
  assert.equal(nextCaseIndex(0, 6), 1);
  assert.equal(nextCaseIndex(5, 6), 0);
  assert.equal(prevCaseIndex(0), 'hero');
  assert.equal(prevCaseIndex(3), 2);
});

test('viewport unit scales smoothly on desktop and mobile', () => {
  assert.equal(computeViewportUnit(1440, 900), 1);
  assert.ok(Math.abs(computeViewportUnit(430, 900) - 1) < 1e-6);
});
