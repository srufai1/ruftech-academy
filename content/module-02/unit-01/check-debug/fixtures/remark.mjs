// Gives the remark for a total, using the school's scale.
const BANDS = [
  { low: 80, high: 100, label: "Highest" },
  { low: 70, high: 79, label: "Higher" },
  { low: 65, high: 69, label: "High" },
  { low: 60, high: 64, label: "High Average" },
  { low: 55, high: 59, label: "Average" },
  { low: 50, high: 54, label: "Low Average" },
  { low: 45, high: 49, label: "Low" },
  { low: 40, high: 44, label: "Lower" },
  { low: 0, high: 39, label: "Lowest" },
];

export function remark(total) {
  for (const band of BANDS) {
    if (total > band.low && total <= band.high) return band.label;
  }
}
