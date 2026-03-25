export const CONDITION_ORDER = {
  'B (1)': 1,
  'F (2)': 2,
  'G (3)': 3,
  'VG (4)': 4,
  'EX (5)': 5,
  'M (5+)': 6,
};

export function getConditionRank(condition) {
  return CONDITION_ORDER[condition] ?? 0;
}