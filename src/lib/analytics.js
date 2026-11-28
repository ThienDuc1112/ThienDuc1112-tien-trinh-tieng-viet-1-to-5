export const SKILLS = ["Đọc", "Viết", "Nói", "Nghe"];
export const COLORS = {
  Đọc: "#2563eb",
  Viết: "#15803d",
  Nói: "#c65d10",
  Nghe: "#7c3aed",
};
export const INDICATORS = {
  T: "Tạo lập thông tin",
  P: "Phức tạp văn bản",
  A: "Mức tự chủ",
};
export function filterRows(
  rows,
  { grade = "all", skill = "all", query = "", status = "all" } = {},
) {
  const q = query.trim().toLocaleLowerCase("vi");
  return rows.filter(
    (r) =>
      (grade === "all" || r.grade === Number(grade)) &&
      (skill === "all" || r.skill === skill) &&
      (status === "all" ||
        (status === "valid"
          ? ["P", "A", "T"].some((i) => r.codes[i] !== null)
          : ["P", "A", "T"].every((i) => r.codes[i] === null))) &&
      (!q ||
        `${r.id} ${r.text} ${r.section}`.toLocaleLowerCase("vi").includes(q)),
  );
}
export function summarize(rows, indicator) {
  const valid = rows.filter((r) => Number.isInteger(r.codes[indicator]));
  const high = valid.filter((r) => r.codes[indicator] >= 3).length;
  return {
    total: rows.length,
    valid: valid.length,
    high,
    pct: valid.length ? Math.round((1000 * high) / valid.length) / 10 : null,
    coverage: rows.length ? Math.round((100 * valid.length) / rows.length) : 0,
    counts: [1, 2, 3, 4].map(
      (level) => valid.filter((r) => r.codes[indicator] === level).length,
    ),
  };
}
export function distribution(rows, indicator) {
  return [1, 2, 3, 4, 5].map((grade) => {
    const s = summarize(
      rows.filter((r) => r.grade === grade),
      indicator,
    );
    return {
      grade: `Lớp ${grade}`,
      total: s.total,
      valid: s.valid,
      ...Object.fromEntries(
        s.counts.map((v, i) => [
          `Mức ${i + 1}`,
          s.valid ? Math.round((v / s.valid) * 1000) / 10 : 0,
        ]),
      ),
    };
  });
}
export function trend(rows, indicator) {
  return [1, 2, 3, 4, 5].map((grade) => ({
    grade: `Lớp ${grade}`,
    ...Object.fromEntries(
      SKILLS.map((skill) => [
        skill,
        summarize(
          rows.filter((r) => r.grade === grade && r.skill === skill),
          indicator,
        ).pct,
      ]),
    ),
  }));
}
