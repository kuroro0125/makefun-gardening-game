// achievements.js — Achievement definitions for SUNPATCH; check is a string key mapped to a predicate in the sim. Pure data only.
export const ACHIEVEMENTS = [
  { id: 'ach_first', name: 'First Harvest', desc: 'Harvest your first ripe crop.', check: 'firstHarvest' },
  { id: 'ach_harvest10', name: 'Basket Brimming', desc: 'Harvest 10 crops in total.', check: 'harvest10' },
  { id: 'ach_orders5', name: 'Neighbourhood Favourite', desc: 'Fulfil 5 customer orders.', check: 'orders5' },
  { id: 'ach_coins500', name: 'Purse of Sunshine', desc: 'Hold 500 coins at once.', check: 'coins500' },
  { id: 'ach_full', name: 'Every Bed Busy', desc: 'Have every unlocked bed planted at the same time.', check: 'fullGarden' },
  { id: 'ach_pumpkin', name: 'Giant Grower', desc: 'Grow and harvest a pumpkin.', check: 'pumpkinGrown' },
  { id: 'ach_spray5', name: 'Garden Guardian', desc: 'Spray pests off crops 5 times.', check: 'pestSpray5' },
  { id: 'ach_rain', name: 'Rainy Day Picker', desc: 'Harvest a crop on a day after rain or a downpour.', check: 'rainHarvest' },
  { id: 'ach_seasons', name: 'Both Seasons', desc: 'Harvest at least one crop in spring and one in summer.', check: 'allSeasons' },
  { id: 'ach_richday', name: 'Golden Takings', desc: 'Earn 100 coins in a single day from sales and orders.', check: 'richDay' },
  { id: 'ach_wiltfree', name: 'Tender Hands', desc: 'Reach day 8 without any crop wilting.', check: 'wiltFree' },
  { id: 'ach_freeweek', name: 'A Full Fortnight', desc: 'Play through to festival day, day 14.', check: 'freeWeek' },
];
export function achievementByCheck(key) { return ACHIEVEMENTS.find(a => a.check === key) || null; }
