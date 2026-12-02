// pests.js — Pest definitions for SUNPATCH: nightly health damage and journal lines. Pure data only.
export const PESTS = {
  aphids: { name: 'Aphids', damage: 12, line: 'Aphids clustered under the leaves, sipping sap.' },
  caterpillar: { name: 'Caterpillar', damage: 18, line: 'A fat caterpillar munched neat holes overnight.' },
  crow: { name: 'Crow', damage: 22, line: 'A crow strutted the rows and pecked at the best fruit.' },
  mole: { name: 'Mole', damage: 15, line: 'A mole tunnelled under the bed and worried the roots.' },
};
export const PEST_IDS = Object.keys(PESTS);
export function pestById(id) { return PESTS[id] || null; }
