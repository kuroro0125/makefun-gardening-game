// texts.js — All player-facing copy for SUNPATCH: title, how-to, journal flavour, tips and credits. Pure data only.
export const TEXTS = {
  title: 'SUNPATCH',
  subtitle: 'a little garden, grown day by day',
  tagline: 'Fourteen days, two seasons, one festival feast.',
  howTo: [
    'Pick a seed from the seed shelf.',
    'Click a bed to plant the seed there.',
    'Water with the can — each crop likes its own moisture band.',
    'Sleep to end the day and let the garden grow overnight.',
    'Harvest gold, glowing crops for coins.',
    'Fulfil orders from neighbours for bonus coins.',
    'Watch the forecast — rain, frost and dry wind change everything.',
    'Spend coins on upgrades to make the garden kinder.',
  ],
  journal: {
    dawn: [
      'Dew on the fence, hope in the beds.',
      'The garden wakes before you do.',
      'Another page in the little garden book.',
    ],
    harvest: [
      'Into the basket it goes, still warm from the sun.',
      'You grew that. It feels quietly wonderful.',
      'The basket grows heavier and happier.',
    ],
    wilt: [
      'A wilted crop is cleared — the bed is ready to try again.',
      'Not every seed makes it. Plant again, kinder this time.',
    ],
    orderDone: [
      'Delivered with a smile and a little bow.',
      'Another neighbour fed from your beds.',
    ],
    pest: [
      'Something has been nibbling in the night.',
      'Uninvited guests in the rows again.',
    ],
    sleep: [
      'You wash the soil from your hands and sleep early.',
      'The garden keeps growing while you dream.',
    ],
  },
  tips: [
    'Radishes in 2 days are the fastest coins in spring.',
    'Melons want wet soil (60-90) — water them last, water them deep.',
    'Lavender prefers it dry (30-60); do not drown it with the others.',
    'In-season crops sell for 25% more on Market Days (days 5 and 12) — plant with the calendar.',
    'Rain is free watering: save your energy on wet nights.',
    'A crop in its moisture band grows faster and stays healthy.',
    'Pumpkins and melons take 6 days — plant them by day 8 for the festival.',
    'Orders pay a bonus on top of crop value, so grow to order.',
  ],
  credits: 'An original garden, grown for make.fun',
  gameOverTitle: 'The Festival Table',
  gameOverLine: 'Fourteen days of soil, sun and patience — thank you for growing Sunpatch.',
  labels: {
    coins: 'Coins', energy: 'Energy', day: 'Day', sleep: 'Sleep', shop: 'Shop',
    orders: 'Orders', forecast: 'Forecast', journal: 'Journal', help: 'Help',
  },
};
export function randomLine(arr, rng) { const r = typeof rng === 'function' ? rng() : Math.random(); return arr[Math.floor(r * arr.length) % arr.length]; }
