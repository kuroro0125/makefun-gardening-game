// crops.js — Crop roster for SUNPATCH: 18 crops with costs, growth, water bands, seasons and visuals. Pure data only.
export const CROPS = [
  { id: 'radish', name: 'Radish', seedCost: 4, sellPrice: 9, growDays: 2, water: [45, 75], season: 'spring', yield: 2, shape: 'root', color: '#e94f6a', leaf: '#3a9d4e', blurb: 'Peppery and quick — ready before you miss it.' },
  { id: 'lettuce', name: 'Lettuce', seedCost: 5, sellPrice: 11, growDays: 3, water: [55, 85], season: 'spring', yield: 2, shape: 'leafy', color: '#8fd14f', leaf: '#5cb85c', blurb: 'Crisp leaves that love a damp morning.' },
  { id: 'basil', name: 'Basil', seedCost: 6, sellPrice: 13, growDays: 3, water: [50, 80], season: 'all', yield: 2, shape: 'leafy', color: '#4caf50', leaf: '#2e7d32', blurb: 'Fragrant handfuls for every summer plate.' },
  { id: 'carrot', name: 'Carrot', seedCost: 5, sellPrice: 12, growDays: 4, water: [40, 70], season: 'spring', yield: 2, shape: 'root', color: '#ff8c42', leaf: '#4caf50', blurb: 'Sweet roots hiding under feathery tops.' },
  { id: 'pea', name: 'Pea', seedCost: 7, sellPrice: 15, growDays: 4, water: [50, 80], season: 'spring', yield: 3, shape: 'vine', color: '#7ed957', leaf: '#3a9d4e', blurb: 'Climbing vines bursting with green pearls.' },
  { id: 'cabbage', name: 'Cabbage', seedCost: 8, sellPrice: 18, growDays: 5, water: [55, 85], season: 'spring', yield: 1, shape: 'leafy', color: '#a8d5a2', leaf: '#6abf69', blurb: 'A slow, heavy head worth the wait.' },
  { id: 'cucumber', name: 'Cucumber', seedCost: 9, sellPrice: 20, growDays: 4, water: [60, 90], season: 'summer', yield: 2, shape: 'vine', color: '#43a047', leaf: '#388e3c', blurb: 'Cool and thirsty — keep the soil wet.' },
  { id: 'tomato', name: 'Tomato', seedCost: 10, sellPrice: 24, growDays: 5, water: [55, 85], season: 'summer', yield: 3, shape: 'vine', color: '#e53935', leaf: '#43a047', blurb: 'Sun-warmed jewels on a tangled vine.' },
  { id: 'corn', name: 'Corn', seedCost: 11, sellPrice: 26, growDays: 5, water: [45, 75], season: 'summer', yield: 2, shape: 'stalk', color: '#ffd54f', leaf: '#66bb6a', blurb: 'Tall stalks that whisper in the breeze.' },
  { id: 'potato', name: 'Potato', seedCost: 8, sellPrice: 19, growDays: 5, water: [35, 65], season: 'all', yield: 3, shape: 'root', color: '#c19a6b', leaf: '#689f38', blurb: 'Humble, hearty, and happy in drier soil.' },
  { id: 'beet', name: 'Beet', seedCost: 7, sellPrice: 16, growDays: 4, water: [40, 70], season: 'all', yield: 2, shape: 'root', color: '#8e244d', leaf: '#7cb342', blurb: 'Ruby roots that stain your fingers pink.' },
  { id: 'strawberry', name: 'Strawberry', seedCost: 12, sellPrice: 28, growDays: 5, water: [55, 80], season: 'spring', yield: 3, shape: 'bush', color: '#ff3b5c', leaf: '#43a047', blurb: 'Tiny hearts, sweetest in spring sun.' },
  { id: 'pepper', name: 'Pepper', seedCost: 11, sellPrice: 25, growDays: 5, water: [50, 80], season: 'summer', yield: 2, shape: 'bush', color: '#ff5722', leaf: '#43a047', blurb: 'Glossy and warm with a gentle kick.' },
  { id: 'eggplant', name: 'Eggplant', seedCost: 12, sellPrice: 27, growDays: 5, water: [55, 85], season: 'summer', yield: 2, shape: 'bush', color: '#6a1b9a', leaf: '#558b2f', blurb: 'Deep purple lanterns on sturdy stems.' },
  { id: 'sunflower', name: 'Sunflower', seedCost: 9, sellPrice: 22, growDays: 6, water: [40, 70], season: 'summer', yield: 2, shape: 'flower', color: '#ffca28', leaf: '#66bb6a', blurb: 'Turns its face to follow the sun.' },
  { id: 'pumpkin', name: 'Pumpkin', seedCost: 16, sellPrice: 42, growDays: 6, water: [45, 75], season: 'summer', yield: 1, shape: 'vine', color: '#ff8f00', leaf: '#43a047', blurb: 'A slow giant for the festival table.' },
  { id: 'melon', name: 'Melon', seedCost: 18, sellPrice: 48, growDays: 6, water: [60, 90], season: 'summer', yield: 1, shape: 'vine', color: '#aed581', leaf: '#7cb342', blurb: 'The priciest prize — sweet, heavy, thirsty.' },
  { id: 'lavender', name: 'Lavender', seedCost: 10, sellPrice: 23, growDays: 4, water: [30, 60], season: 'all', yield: 2, shape: 'flower', color: '#9575cd', leaf: '#81c784', blurb: 'Calm purple spikes that prefer it dry.' },
];
export const CROP = {};
for (const c of CROPS) CROP[c.id] = c;
export function cropById(id) { return CROP[id] || null; }
