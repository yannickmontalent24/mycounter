import assert from 'node:assert/strict';
import {
  PHASES, activePhase, weekNumberFor, defaultDayIndex, phaseEndDate,
} from '../js/workouts.js';

let passed = 0;
function test(name, fn) {
  try {
    fn();
    passed++;
    console.log(`ok - ${name}`);
  } catch (err) {
    console.error(`FAIL - ${name}`);
    console.error(err);
    process.exitCode = 1;
  }
}

const phase1 = PHASES[0];
const phase2 = PHASES[1];
const phase3 = PHASES[2];

test('phase 1 runs the three weeks stated in the brief', () => {
  assert.equal(phase1.startDate, '2026-08-24');
  assert.equal(phase1.weeks, 3);
  assert.equal(phaseEndDate(phase1), '2026-09-13');
});

test('phase 1 carries both sessions with the right exercise counts', () => {
  assert.deepEqual(phase1.days.map(d => d.weekday), ['tue', 'thu']);
  assert.equal(phase1.days[0].exercises.length, 5, 'leg day has five exercises');
  assert.equal(phase1.days[1].exercises.length, 4, 'core day has four');
});

test('every exercise has sets/reps for all three weeks', () => {
  for (const day of phase1.days) {
    for (const ex of day.exercises) {
      for (const week of [1, 2, 3]) {
        assert.ok(ex.weeks[week], `${ex.name} is missing week ${week}`);
      }
      assert.ok(ex.instructions.length > 10, `${ex.name} needs instructions`);
    }
  }
});

test('every exercise links to its own distinct guide over https', () => {
  const links = [];
  for (const day of phase1.days) {
    for (const ex of day.exercises) {
      assert.ok(ex.link, `${ex.name} has no link`);
      assert.ok(ex.link.startsWith('https://'), `${ex.name} link must be https`);
      links.push(ex.link);
    }
  }
  assert.equal(new Set(links).size, links.length, 'each exercise needs its own URL, not a shared one');
});

test('instructions stand alone, since the links need a connection the gym may not have', () => {
  for (const day of phase1.days) {
    for (const ex of day.exercises) {
      assert.ok(ex.instructions.length > 40, `${ex.name} instructions are too thin to use offline`);
    }
  }
});

test('phase 2 starts right after phase 1 ends and runs three weeks', () => {
  assert.equal(phase2.startDate, '2026-09-14');
  assert.equal(phase2.weeks, 3);
  assert.equal(phaseEndDate(phase2), '2026-10-04');
});

test('phase 2 carries both sessions with the right exercise counts', () => {
  assert.deepEqual(phase2.days.map(d => d.weekday), ['tue', 'thu']);
  assert.equal(phase2.days[0].exercises.length, 5, 'leg/power day has five exercises');
  assert.equal(phase2.days[1].exercises.length, 5, 'core day has five');
});

test('phase 2 has no progression week to week, per the brief', () => {
  for (const day of phase2.days) {
    for (const ex of day.exercises) {
      assert.equal(ex.weeks[1], ex.weeks[2], `${ex.name} should be identical across weeks`);
      assert.equal(ex.weeks[2], ex.weeks[3], `${ex.name} should be identical across weeks`);
    }
  }
});

test('phase 2 sticks to bodyweight/single-dumbbell moves, no machines or box jumps', () => {
  const banned = /machine|leg press|box jump/i;
  for (const day of phase2.days) {
    for (const ex of day.exercises) {
      assert.ok(!banned.test(ex.name), `${ex.name} violates the shared-gym/no-box-jump constraint`);
      assert.ok(!banned.test(ex.instructions), `${ex.name} instructions violate the shared-gym constraint`);
    }
  }
});

test('every phase 2 exercise has sets/reps for all three weeks and usable instructions', () => {
  for (const day of phase2.days) {
    for (const ex of day.exercises) {
      for (const week of [1, 2, 3]) {
        assert.ok(ex.weeks[week], `${ex.name} is missing week ${week}`);
      }
      assert.ok(ex.instructions.length > 40, `${ex.name} instructions are too thin to use offline`);
      assert.ok(ex.link, `${ex.name} has no link`);
      assert.ok(ex.link.startsWith('https://'), `${ex.name} link must be https`);
    }
  }
});

test('weekNumberFor: maps dates onto weeks 1-3', () => {
  assert.equal(weekNumberFor(phase1, '2026-08-24'), 1, 'first day');
  assert.equal(weekNumberFor(phase1, '2026-08-30'), 1, 'last day of week 1');
  assert.equal(weekNumberFor(phase1, '2026-08-31'), 2, 'first day of week 2');
  assert.equal(weekNumberFor(phase1, '2026-09-06'), 2);
  assert.equal(weekNumberFor(phase1, '2026-09-07'), 3);
  assert.equal(weekNumberFor(phase1, '2026-09-13'), 3, 'last day');
});

test('weekNumberFor: clamps outside the programme rather than returning 0 or 4', () => {
  assert.equal(weekNumberFor(phase1, '2026-08-01'), 1, 'before the start');
  assert.equal(weekNumberFor(phase1, '2026-10-25'), 3, 'after the end');
});

test('defaultDayIndex: picks today when it is a session day', () => {
  assert.equal(defaultDayIndex(phase1, '2026-08-25'), 0, 'Tuesday -> leg day');
  assert.equal(defaultDayIndex(phase1, '2026-08-27'), 1, 'Thursday -> core day');
});

test('defaultDayIndex: otherwise picks the next session due', () => {
  assert.equal(defaultDayIndex(phase1, '2026-08-24'), 0, 'Monday -> Tuesday next');
  assert.equal(defaultDayIndex(phase1, '2026-08-26'), 1, 'Wednesday -> Thursday next');
  assert.equal(defaultDayIndex(phase1, '2026-08-28'), 0, 'Friday -> Tuesday next');
  assert.equal(defaultDayIndex(phase1, '2026-08-30'), 0, 'Sunday -> Tuesday next');
});

test('activePhase: returns the phase covering today', () => {
  assert.equal(activePhase(PHASES, '2026-09-01').id, 'phase-1-build');
});

test('activePhase: hands off to phase 2 once it starts, phase 1 still resolves for its own dates', () => {
  assert.equal(activePhase(PHASES, '2026-09-13').id, 'phase-1-build', 'last day of phase 1');
  assert.equal(activePhase(PHASES, '2026-09-14').id, 'phase-2-bodyweight', 'first day of phase 2');
  assert.equal(activePhase(PHASES, '2026-09-20').id, 'phase-2-bodyweight');
});

test('activePhase: phase 2 keeps showing in the gap before phase 3 starts', () => {
  assert.equal(activePhase(PHASES, '2026-11-20').id, 'phase-2-bodyweight');
});

test('activePhase: keeps showing the last programme after it ends, not nothing', () => {
  assert.equal(activePhase(PHASES, '2027-03-01').id, 'phase-3-climb-strength');
});

test('phase 3 starts 1 Dec 2026 and runs four weeks', () => {
  assert.equal(phase3.startDate, '2026-12-01');
  assert.equal(phase3.weeks, 4);
  assert.equal(phaseEndDate(phase3), '2026-12-28');
  assert.equal(activePhase(PHASES, '2026-12-01').id, 'phase-3-climb-strength');
});

test('phase 3 carries six exercises on each of Tuesday and Thursday', () => {
  assert.deepEqual(phase3.days.map(d => d.weekday), ['tue', 'thu']);
  for (const day of phase3.days) assert.equal(day.exercises.length, 6);
});

test('phase 3 is right-shoulder safe: no planks on both arms, no overhead, weights left hand only', () => {
  const banned = /machine|box jump|overhead|push.?up|both hands|behind your head|switch sides/i;
  for (const day of phase3.days) {
    for (const ex of day.exercises) {
      assert.ok(!banned.test(ex.name + ' ' + ex.instructions.replace('not behind your head', '')), `${ex.name} loads the right shoulder`);
      if (/dumbbell/i.test(ex.instructions) && !/on your hips|resting across your hips/i.test(ex.instructions)) {
        assert.match(ex.instructions, /LEFT hand/, `${ex.name} must keep the dumbbell in the left hand`);
      }
    }
  }
});

test('every phase 3 exercise has four weeks, offline-usable instructions, its own artwork and an https link', () => {
  const images = new Set();
  for (const day of phase3.days) {
    for (const ex of day.exercises) {
      for (const week of [1, 2, 3, 4]) assert.ok(ex.weeks[week], `${ex.name} is missing week ${week}`);
      assert.ok(ex.instructions.length > 40, `${ex.name} instructions are too thin to use offline`);
      assert.ok(ex.link && ex.link.startsWith('https://'), `${ex.name} needs an https link`);
      assert.ok(ex.image && !ex.image.startsWith('/'), `${ex.name} needs a relative image path`);
      images.add(ex.image);
    }
  }
  assert.equal(images.size, 12, 'each phase 3 exercise has its own illustration');
});

test('activePhase: with several phases, picks the one covering the date', () => {
  const phases = [
    { id: 'p1', startDate: '2026-08-24', weeks: 3, days: [] },
    { id: 'p2', startDate: '2026-09-14', weeks: 4, days: [] },
  ];
  assert.equal(activePhase(phases, '2026-09-01').id, 'p1');
  assert.equal(activePhase(phases, '2026-09-20').id, 'p2');
  assert.equal(activePhase(phases, '2026-08-01').id, 'p1', 'before everything, show the first');
});

console.log(`\n${passed} passed`);
