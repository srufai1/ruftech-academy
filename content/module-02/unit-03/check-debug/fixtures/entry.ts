// Reads marks typed on the score sheet, and adds up a row.
export type Mark = number | null;

export function readMark(text: string, max: number): Mark {
  const value = Number(text.trim());
  if (Number.isNaN(value)) return null;
  if (value < 0 || value > max) throw new RangeError(`a mark must be from 0 to ${max}`);
  return value;
}

export function sheetTotal(row: Mark[]): number | null {
  let sum = 0;
  for (const mark of row) {
    if (!mark) return null;
    sum += mark;
  }
  return sum;
}
