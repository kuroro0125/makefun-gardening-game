// orders.js — Customer order templates and names for SUNPATCH, scaled from early spring to the festival. Pure data only.
export const ORDER_TEMPLATES = [
  { id: 'ord01', title: 'First Salad', wants: { radish: 2 }, bonus: 5 },
  { id: 'ord02', title: 'Crunchy Greens', wants: { lettuce: 2 }, bonus: 5 },
  { id: 'ord03', title: 'Spring Bowl', wants: { radish: 2, lettuce: 1 }, bonus: 6 },
  { id: 'ord04', title: 'Bunny Basket', wants: { carrot: 3 }, bonus: 7 },
  { id: 'ord05', title: 'Herb & Pod Supper', wants: { pea: 2, basil: 2 }, bonus: 8 },
  { id: 'ord06', title: 'Slaw Day', wants: { cabbage: 2, carrot: 2 }, bonus: 10 },
  { id: 'ord07', title: 'Berry Jam Pot', wants: { strawberry: 3 }, bonus: 12 },
  { id: 'ord08', title: 'Summer Salsa', wants: { cucumber: 3, tomato: 2 }, bonus: 14 },
  { id: 'ord09', title: 'Grill Night', wants: { corn: 3, pepper: 2 }, bonus: 15 },
  { id: 'ord10', title: 'Root Cellar Restock', wants: { potato: 4, beet: 3 }, bonus: 16 },
  { id: 'ord11', title: 'Giants for the Fair', wants: { pumpkin: 2, melon: 1, sunflower: 2 }, bonus: 20 },
  { id: 'ord12', title: 'Festival Feast', wants: { tomato: 3, corn: 2, pumpkin: 1, melon: 1 }, bonus: 30 },
];
export const ORDER_NAMES = [
  'Mina the Baker',
  'Old Fern',
  'Pip the Beekeeper',
  'Sana of the Tea Stall',
  'Toma the Schoolcook',
  'Auntie Moss',
  'Ren the Florist',
  'Hina the Pickler',
  'Grandpa Sedge',
  'Lio the Soup Seller',
  'Mabel Marketkeeper',
  'Yuki the Jam Maker',
];
export function orderTotalWants(t) { return Object.values(t.wants).reduce((a, b) => a + b, 0); }
