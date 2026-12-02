// upgrades.js — Permanent garden upgrades for SUNPATCH, bought once with coins. Pure data only.
export const UPGRADES = [
  { id: 'can2', name: 'Copper Can', price: 80, blurb: 'A heavier pour: watering power rises from 45 to 65.' },
  { id: 'sprinkler', name: 'Dawn Sprinkler', price: 150, blurb: 'Waters the first two rows for you every night.' },
  { id: 'scarecrow', name: 'Old Coat Scarecrow', price: 90, blurb: 'His borrowed coat halves pest trouble in the beds.' },
  { id: 'extraBeds', name: 'New Beds', price: 120, blurb: 'Fresh timber and soil: unlocks plots 32-47.' },
  { id: 'compost', name: 'Compost Bin', price: 70, blurb: 'Rich compost holds water — moisture dries slower.' },
  { id: 'greenhouse', name: 'Cold Frame', price: 180, blurb: 'Frost does no harm, and spring crops grow in summer at full rate.' },
];
export const UPGRADE = {};
for (const u of UPGRADES) UPGRADE[u.id] = u;
