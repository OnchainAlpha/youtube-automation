function calculate(text, budget, ending = false) {
  if (!Number.isInteger(budget) || budget < 1)
    throw new RangeError("Choose a positive time budget.");
  const rows = text
    .split(/\r\n?|\n/)
    .flatMap((line, index) => {
      if (!line.trim()) return [];
      const m = line.trim().match(/^(\d{1,5})\s*[-–]\s*(\d{1,5})\s+(.+)$/);
      if (!m || Number(m[1]) >= Number(m[2]))
        throw new RangeError("Check timestamps and title on line " + (index + 1) + ".");
      return [{ start: +m[1], end: +m[2], title: m[3] }];
    })
    .sort((a, b) => a.start - b.start);
  if (rows.length > 60) throw new RangeError("Preview up to 60 highlights.");
  const included = [];
  let used = 0;
  const order = ending && rows.length ? [rows.at(-1), ...rows.slice(0, -1)] : rows;
  for (const row of order) {
    const duration = row.end - row.start;
    if (included.some((other) => row.start < other.end && row.end > other.start))
      row.reason = "Overlaps a selected clip";
    else if (used + duration > budget) row.reason = "Exceeds budget";
    else {
      included.push(row);
      used += duration;
    }
  }
  return { rows, selected: included.length, used };
}
if (typeof module !== "undefined") module.exports = { calculate };
