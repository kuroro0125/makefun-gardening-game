// weatherTable.js — Weather definitions for SUNPATCH: overnight moisture, growth and pest modifiers plus dawn lines. Pure data only.
export const WEATHERS = {
  sunny: { icon: '☀️', name: 'Sunny', moisture: -10, growthMod: 1.1, pestMod: 1.0, line: 'Sun spills over the fence — the beds will thirst today.' },
  cloudy: { icon: '☁️', name: 'Cloudy', moisture: -5, growthMod: 1.0, pestMod: 1.0, line: 'A soft grey sky; the garden breathes easy.' },
  rain: { icon: '🌧️', name: 'Rain', moisture: 30, growthMod: 1.15, pestMod: 0.8, line: 'Gentle rain all night — every bed drank deep.' },
  downpour: { icon: '⛈️', name: 'Downpour', moisture: 45, growthMod: 0.9, pestMod: 0.6, line: 'A downpour drummed the roof; puddles shine between rows.' },
  drywind: { icon: '💨', name: 'Dry Wind', moisture: -30, growthMod: 0.85, pestMod: 1.2, line: 'A dry wind worried the leaves and stole the moisture.' },
  breeze: { icon: '🍃', name: 'Breeze', moisture: -8, growthMod: 1.05, pestMod: 0.5, line: 'A kind breeze shoos the bugs and stirs the stalks.' },
  frost: { icon: '❄️', name: 'Frost', moisture: -5, growthMod: 0.7, pestMod: 0.5, line: 'Frost silvered the edges — tender crops shiver.' },
  golden: { icon: '🌅', name: 'Golden Day', moisture: 0, growthMod: 1.3, pestMod: 0.7, line: 'A golden day, warm and still — everything grows at once.' },
};
export const WEATHER_IDS = Object.keys(WEATHERS);
export function weatherById(id) { return WEATHERS[id] || WEATHERS.cloudy; }
