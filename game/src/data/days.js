// days.js — The 14-day script for SUNPATCH: phases, titles and hints that escalate toward the festival. Pure data only.
export const DAYS = [
  { day: 1, phase: 'Spring', title: 'Welcome to Sunpatch', hint: 'Pick a seed, click a bed to plant, then water it well.' },
  { day: 2, phase: 'Spring', title: 'First Sprouts', hint: 'Radishes grow in just 2 days — a quick first harvest.' },
  { day: 3, phase: 'Spring', title: 'Thirsty Beds', hint: 'Watch the moisture colour: too dry or too soggy both slow growth.' },
  { day: 4, phase: 'Spring', title: 'Spring Showers Near', hint: 'Spring rain may be coming — let the sky water for free, and watch for a cold frosty night too.' },
  { day: 5, phase: 'Spring', title: 'Market Day', hint: 'Market day: in-season crops sell for 25% more. Check your orders!' },
  { day: 6, phase: 'Spring', title: 'Bug Season', hint: 'Pests are stirring. Spray troubled crops before their health fades.' },
  { day: 7, phase: 'Spring', title: 'Last Day of Spring', hint: 'Summer starts tomorrow — summer crops will thrive in the heat.' },
  { day: 8, phase: 'Summer', title: 'Summer Begins', hint: 'Tomatoes, corn and melons love the heat — and pay for patience.' },
  { day: 9, phase: 'Summer', title: 'Long Light', hint: 'Golden days can surge growth. Keep thirsty melons well watered.' },
  { day: 10, phase: 'Summer', title: 'Crow Watch', hint: 'Crows eye ripe fruit. A scarecrow earns its keep now.' },
  { day: 11, phase: 'Summer', title: 'Heat Haze', hint: 'Beds dry faster in summer — the sprinkler waters every planted bed lightly at dawn.' },
  { day: 12, phase: 'Summer', title: 'Festival Orders Grow', hint: 'Big orders pay big bonuses. Plan plantings backwards from day 14.' },
  { day: 13, phase: 'Summer', title: 'Festival Eve', hint: 'Festival eve: harvest everything ripe and fulfil the feast order.' },
  { day: 14, phase: 'Summer', title: 'Festival Day', hint: 'Festival day! Sell, deliver, and see what your little garden became.' },
];
export const PHASES = { spring: [1, 7], summer: [8, 14] };
export function dayInfo(day) { return DAYS[day - 1] || DAYS[DAYS.length - 1]; }
export function phaseForDay(day) { return day <= PHASES.spring[1] ? 'spring' : 'summer'; }
