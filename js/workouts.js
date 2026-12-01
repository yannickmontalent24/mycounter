// Gym programme reference data. This is fixed content, not user data — identical for both
// accounts and never edited in the app — so it ships with the build rather than living in
// Firestore. That keeps it instantly available offline and costs no reads.
//
// Adding a later phase: append another object to PHASES with its own startDate and weeks.
// The active phase and week are worked out from the date, so nothing else needs changing.
//
// `image` is a path relative to the app root (e.g. 'images/exercises/back-squat.svg'), left
// null until artwork exists. It must stay relative — the app is served from a GitHub Pages
// subpath, where a leading slash would resolve to the domain root and 404.

export const PHASES = [
  {
    id: 'phase-1-build',
    name: 'Phase 1 — Build',
    startDate: '2026-08-24',
    weeks: 3,
    days: [
      {
        weekday: 'tue',
        dayLabel: 'Tuesday',
        label: 'Leg day',
        exercises: [
          {
            name: 'Back squat',
            instructions: 'Bar on upper back, feet shoulder-width, squat down until thighs are at least parallel to floor, drive back up.',
            weeks: { 1: '3x8', 2: '3x6', 3: '3x5 (heavier)' },
            image: 'images/exercises/back-squat.svg',
            link: 'https://www.muscleandstrength.com/exercises/squat.html',
          },
          {
            name: 'Leg press',
            instructions: 'Seated on machine, feet shoulder-width on platform, lower until knees at ~90°, press back up without locking knees.',
            weeks: { 1: '3x10', 2: '3x8', 3: '3x6' },
            image: 'images/exercises/leg-press.svg',
            link: 'https://www.muscleandstrength.com/exercises/45-degree-leg-press.html',
          },
          {
            name: 'Bulgarian split squat',
            instructions: 'Rear foot elevated on bench, front foot forward, lower back knee toward floor, drive up through front leg.',
            weeks: { 1: '3x10/leg', 2: '3x10/leg', 3: '3x8/leg' },
            image: 'images/exercises/bulgarian-split-squat.svg',
            link: 'https://www.muscleandstrength.com/exercises/one-leg-dumbbell-squat-aka-bulgarian-squat.html',
          },
          {
            name: 'Romanian deadlift',
            instructions: 'Slight knee bend, hinge at hips lowering bar/dumbbells along legs, keep back flat, return to standing.',
            weeks: { 1: '3x8', 2: '3x8', 3: '3x6' },
            image: 'images/exercises/romanian-deadlift.svg',
            link: 'https://www.muscleandstrength.com/exercises/romanian-deadlift',
          },
          {
            name: 'Calf raises',
            instructions: 'Standing, rise onto toes, pause, lower under control.',
            weeks: { 1: '3x15', 2: '3x15', 3: '3x15' },
            image: 'images/exercises/calf-raises.svg',
            link: 'https://www.muscleandstrength.com/exercises/standing-calf-raise.html',
          },
        ],
      },
      {
        weekday: 'thu',
        dayLabel: 'Thursday',
        label: 'Core day',
        exercises: [
          {
            name: 'Plank',
            instructions: 'Forearms and toes on floor, body in a straight line head to heels, hold.',
            weeks: { 1: '3x45-60s', 2: '3x45-60s', 3: '3x45-60s' },
            image: 'images/exercises/plank.svg',
            link: 'https://www.muscleandstrength.com/exercises/hover.html',
          },
          {
            name: 'Side plank',
            instructions: 'Lie on side, prop up on forearm, hips lifted so body forms a straight line, hold, switch sides.',
            weeks: { 1: '3x30-45s/side', 2: '3x30-45s/side', 3: '3x30-45s/side' },
            image: 'images/exercises/side-plank.svg',
            link: 'https://www.muscleandstrength.com/exercises/side-hover.html',
          },
          {
            name: 'Dead bug (bodyweight)',
            instructions: 'Lie on back, arms up and knees bent 90°, lower one arm and opposite leg toward floor keeping lower back flat, return, alternate.',
            weeks: { 1: '3x10/side', 2: '3x10/side', 3: '3x10/side' },
            image: 'images/exercises/dead-bug.svg',
            link: 'https://www.muscleandstrength.com/exercises/dead-bug',
          },
          {
            name: 'Russian twist (one dumbbell)',
            instructions: 'Sit with knees bent, lean back slightly, feet lifted or planted, hold one dumbbell with both hands, rotate side to side tapping floor near hip.',
            weeks: { 1: '3x15/side', 2: '3x15/side', 3: '3x15/side' },
            image: 'images/exercises/russian-twist.svg',
            link: 'https://www.muscleandstrength.com/exercises/russian-twist.html',
          },
        ],
      },
    ],
  },
  {
    id: 'phase-2-bodyweight',
    name: 'Phase 2 — Bodyweight',
    startDate: '2026-09-14',
    weeks: 3,
    days: [
      {
        weekday: 'tue',
        dayLabel: 'Tuesday',
        label: 'Leg/power',
        exercises: [
          {
            name: 'Goblet squat',
            instructions: 'Hold one dumbbell vertically against your chest, feet shoulder-width, squat down until thighs are at least parallel to floor, drive back up.',
            weeks: { 1: '3x10', 2: '3x10', 3: '3x10' },
            image: 'images/exercises/goblet-squat.svg',
            link: 'https://www.muscleandstrength.com/exercises/dumbbell-goblet-squat',
          },
          {
            name: 'Bulgarian split squat',
            instructions: 'Rear foot elevated on bench, front foot forward, lower back knee toward floor, drive up through front leg.',
            weeks: { 1: '3x8/leg', 2: '3x8/leg', 3: '3x8/leg' },
            image: 'images/exercises/bulgarian-split-squat.svg',
            link: 'https://www.muscleandstrength.com/exercises/one-leg-dumbbell-squat-aka-bulgarian-squat.html',
          },
          {
            name: 'Single-leg RDL',
            instructions: 'Stand on one leg holding a dumbbell in the opposite hand, hinge at the hip while extending the free leg back, keep back flat, return to standing.',
            weeks: { 1: '3x8/leg', 2: '3x8/leg', 3: '3x8/leg' },
            image: 'images/exercises/single-leg-rdl.svg',
            link: 'https://www.muscleandstrength.com/exercises/single-leg-one-dumbbell-deadlift',
          },
          {
            name: 'Standing calf raises',
            instructions: 'Standing, rise onto toes, pause, lower under control.',
            weeks: { 1: '3x15', 2: '3x15', 3: '3x15' },
            image: 'images/exercises/calf-raises.svg',
            link: 'https://www.muscleandstrength.com/exercises/standing-calf-raise.html',
          },
          {
            name: 'Plank',
            instructions: 'Forearms and toes on floor, body in a straight line head to heels, hold.',
            weeks: { 1: '3x30-40s', 2: '3x30-40s', 3: '3x30-40s' },
            image: 'images/exercises/plank.svg',
            link: 'https://www.muscleandstrength.com/exercises/hover.html',
          },
        ],
      },
      {
        weekday: 'thu',
        dayLabel: 'Thursday',
        label: 'Core',
        exercises: [
          {
            name: 'Dead bug',
            instructions: 'Lie on back, arms up and knees bent 90°, lower one arm and opposite leg toward floor keeping lower back flat, return, alternate.',
            weeks: { 1: '3x10/side', 2: '3x10/side', 3: '3x10/side' },
            image: 'images/exercises/dead-bug.svg',
            link: 'https://www.muscleandstrength.com/exercises/dead-bug',
          },
          {
            name: 'Side plank',
            instructions: 'Lie on side, prop up on forearm, hips lifted so body forms a straight line, hold, switch sides.',
            weeks: { 1: '3x20-30s/side', 2: '3x20-30s/side', 3: '3x20-30s/side' },
            image: 'images/exercises/side-plank.svg',
            link: 'https://www.muscleandstrength.com/exercises/side-hover.html',
          },
          {
            name: 'Bird dog',
            instructions: 'On hands and knees, extend one arm and the opposite leg until level with your back, hold briefly, return, alternate.',
            weeks: { 1: '3x10/side', 2: '3x10/side', 3: '3x10/side' },
            image: 'images/exercises/bird-dog.svg',
            link: 'https://www.muscleandstrength.com/exercises/contralateral-bird-dog',
          },
          {
            name: 'Russian twist (one dumbbell)',
            instructions: 'Sit with knees bent, lean back slightly, feet lifted or planted, hold one dumbbell with both hands, rotate side to side tapping floor near hip.',
            weeks: { 1: '3x15', 2: '3x15', 3: '3x15' },
            image: 'images/exercises/russian-twist.svg',
            link: 'https://www.muscleandstrength.com/exercises/russian-twist.html',
          },
          {
            name: 'Glute bridge',
            instructions: 'Lie on back, knees bent, feet flat on floor, drive hips up until body forms a straight line from shoulders to knees, squeeze glutes, lower under control.',
            weeks: { 1: '3x12', 2: '3x12', 3: '3x12' },
            image: 'images/exercises/glute-bridge.svg',
            link: 'https://www.muscleandstrength.com/exercises/bodyweight-glute-bridge',
          },
        ],
      },
    ],
  },
  {
    id: 'phase-3-climb-strength',
    name: 'Phase 3 — Climb strength (shoulder-safe)',
    startDate: '2026-12-01',
    weeks: 4,
    days: [
      {
        weekday: 'tue',
        dayLabel: 'Tuesday',
        label: 'Legs',
        exercises: [
          {
            name: 'Bodyweight squat',
            instructions: 'Feet shoulder-width, arms crossed on your chest (not behind your head), sit back and down until thighs are parallel, drive up through your heels.',
            weeks: { 1: '3x10', 2: '3x12', 3: '3x12 (3 s down)', 4: '2x10' },
            image: 'images/exercises/bodyweight-squat.svg',
            link: 'https://www.muscleandstrength.com/exercises/bodyweight-squat.html',
          },
          {
            name: 'Single-leg RDL (dumbbell in left hand)',
            instructions: 'Stand on your right leg, dumbbell hanging in your LEFT hand only. Hinge at the hip, free leg goes straight back, back flat, then stand tall. Right arm stays relaxed.',
            weeks: { 1: '3x8/leg', 2: '3x8/leg', 3: '3x10/leg', 4: '2x8/leg' },
            image: 'images/exercises/single-leg-rdl-left-hand.svg',
            link: 'https://www.muscleandstrength.com/exercises/single-leg-one-dumbbell-deadlift',
          },
          {
            name: 'Bulgarian split squat (bodyweight)',
            instructions: 'Rear foot on the bench, arms crossed on your chest, lower the back knee toward the floor, drive up through the front heel. Add a dumbbell in your LEFT hand only if it feels easy.',
            weeks: { 1: '3x8/leg', 2: '3x10/leg', 3: '3x10/leg', 4: '2x8/leg' },
            image: 'images/exercises/bulgarian-split-squat-bodyweight.svg',
            link: 'https://www.muscleandstrength.com/exercises/one-leg-bodyweight-squat.html',
          },
          {
            name: 'Step-up (dumbbell in left hand)',
            instructions: 'Knee-height bench or box, dumbbell in your LEFT hand only. Step up, drive through the top heel to stand tall, step down slowly. No jumping.',
            weeks: { 1: '3x8/leg', 2: '3x8/leg', 3: '3x10/leg', 4: '2x8/leg' },
            image: 'images/exercises/step-up-left-hand.svg',
            link: 'https://www.muscleandstrength.com/exercises/1-dumbbell-step-up',
          },
          {
            name: 'Hip thrust (dumbbell on hips)',
            instructions: 'Upper back on the bench, feet flat, dumbbell resting across your hips with hands only steadying it. Drive hips up to a straight line, squeeze glutes, lower slowly.',
            weeks: { 1: '3x10', 2: '3x10', 3: '3x12', 4: '2x10' },
            image: 'images/exercises/hip-thrust-dumbbell-on-hips.svg',
            link: 'https://www.muscleandstrength.com/exercises/bodyweight-hip-thrust',
          },
          {
            name: 'Single-leg calf raise',
            instructions: 'Stand on one foot, hold a pole or wall lightly with your LEFT hand. Rise onto your toes, pause, lower under control. Right arm stays down.',
            weeks: { 1: '3x12/leg', 2: '3x12/leg', 3: '3x15/leg', 4: '2x12/leg' },
            image: 'images/exercises/single-leg-calf-raise.svg',
            link: 'https://www.muscleandstrength.com/exercises/one-leg-standing-calf-raise.html',
          },
        ],
      },
      {
        weekday: 'thu',
        dayLabel: 'Thursday',
        label: 'Core',
        exercises: [
          {
            name: 'Dead bug (legs only)',
            instructions: 'On your back, arms flat on the floor by your sides, knees up at 90°. Lower one leg toward the floor keeping your lower back pressed down, return, alternate. Arms do not move.',
            weeks: { 1: '3x10/side', 2: '3x10/side', 3: '3x12/side', 4: '2x10/side' },
            image: 'images/exercises/dead-bug-legs-only.svg',
            link: 'https://www.muscleandstrength.com/exercises/dead-bug',
          },
          {
            name: 'Side plank (left forearm only)',
            instructions: 'Lie on your left side, left forearm under your shoulder, lift hips into a straight line and hold. Left side only: skip the right side while the right shoulder heals.',
            weeks: { 1: '3x30s', 2: '3x35s', 3: '3x40s', 4: '2x30s' },
            image: 'images/exercises/side-plank-left-forearm.svg',
            link: 'https://www.muscleandstrength.com/exercises/side-hover.html',
          },
          {
            name: 'Side-lying clam (on your left side)',
            instructions: 'Lie on your left side, knees bent, heels together, head resting on your left arm. Open the top (right) knee, pause, close slowly. Left side only, so no weight on the right shoulder.',
            weeks: { 1: '3x15', 2: '3x15', 3: '3x20', 4: '2x15' },
            image: 'images/exercises/side-lying-clam.svg',
            link: 'https://www.muscleandstrength.com/exercises/side-lying-clam',
          },
          {
            name: 'Bird dog (legs only)',
            instructions: 'On knees and forearms, back flat. Extend one leg straight back to hip height, hold 2 s, return, alternate. Arms stay down — no arm lift.',
            weeks: { 1: '3x10/side', 2: '3x10/side', 3: '3x12/side', 4: '2x10/side' },
            image: 'images/exercises/bird-dog-legs-only.svg',
            link: 'https://www.muscleandstrength.com/exercises/contralateral-bird-dog',
          },
          {
            name: 'Single-leg glute bridge',
            instructions: 'On your back, knees bent, arms flat on the floor. Straighten one leg, drive the other heel down to lift hips into a straight line, squeeze, lower slowly.',
            weeks: { 1: '3x10/leg', 2: '3x12/leg', 3: '3x12/leg', 4: '2x10/leg' },
            image: 'images/exercises/single-leg-glute-bridge.svg',
            link: 'https://www.muscleandstrength.com/exercises/single-leg-glute-bridge',
          },
          {
            name: 'Suitcase carry (left hand)',
            instructions: 'Dumbbell in your LEFT hand only, stand tall, shoulders level, walk slowly without leaning. Right arm relaxed.',
            weeks: { 1: '3x30 m', 2: '3x30 m', 3: '3x40 m', 4: '2x30 m' },
            image: 'images/exercises/suitcase-carry-left-hand.svg',
            link: 'https://www.muscleandstrength.com/exercises/dumbbell-suitcase-carry',
          },
        ],
      },
    ],
  },
];

function parseISO(dateStr) {
  const [y, m, d] = dateStr.split('-').map(Number);
  return new Date(y, m - 1, d);
}

function toISO(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

export function phaseEndDate(phase) {
  const end = parseISO(phase.startDate);
  end.setDate(end.getDate() + phase.weeks * 7 - 1);
  return toISO(end);
}

// The phase covering today; otherwise the most recent one to have started, so a finished
// programme still shows rather than the screen going blank.
export function activePhase(phases, todayStr) {
  if (!phases.length) return null;
  const current = phases.find(p => todayStr >= p.startDate && todayStr <= phaseEndDate(p));
  if (current) return current;
  const started = phases.filter(p => todayStr >= p.startDate);
  if (started.length) return started[started.length - 1];
  return phases[0];
}

// Which week of the phase today falls in, clamped so a date before or after the programme
// still lands on a real week rather than 0 or 4.
export function weekNumberFor(phase, todayStr) {
  const days = Math.floor((parseISO(todayStr) - parseISO(phase.startDate)) / 86400000);
  const week = Math.floor(days / 7) + 1;
  return Math.min(Math.max(week, 1), phase.weeks);
}

// Today's session if there is one, otherwise the next one due — what you want on screen when
// you open this in the changing room.
export function defaultDayIndex(phase, todayStr) {
  const order = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
  const todayIdx = parseISO(todayStr).getDay();
  const dayIdxOf = d => order.indexOf(d.weekday);

  const exact = phase.days.findIndex(d => dayIdxOf(d) === todayIdx);
  if (exact !== -1) return exact;

  let best = 0;
  let bestGap = Infinity;
  phase.days.forEach((d, i) => {
    const gap = (dayIdxOf(d) - todayIdx + 7) % 7;
    if (gap < bestGap) { bestGap = gap; best = i; }
  });
  return best;
}
