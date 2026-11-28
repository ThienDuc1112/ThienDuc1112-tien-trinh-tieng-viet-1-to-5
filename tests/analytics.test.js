import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { filterRows, summarize, trend } from "../src/lib/analytics.js";
import { progressionMap } from "../src/content/progression-map.js";
const make = (grade, skill, codes, text = "Nội dung") => ({
  id: `${grade}-${skill}`,
  grade,
  skill,
  codes,
  text,
  section: "Mạch",
});
const rows = [
  make(1, "Đọc", { P: 1, A: null, T: null }),
  make(1, "Đọc", { P: 3, A: null, T: 2 }),
  make(2, "Viết", { P: null, A: 2, T: 4 }),
];

test("Bản đồ tiến trình có minh chứng đúng lớp và kỹ năng ở đủ 20 ô", () => {
  const data = JSON.parse(fs.readFileSync(new URL("../src/data/analysis.json", import.meta.url), "utf8"));
  assert.equal(progressionMap.length, 4);
  const ids = [];
  for (const item of progressionMap) {
    assert.equal(item.cells.length, 5);
    item.cells.forEach(([text, id], index) => {
      const row = data.rows.find((r) => r.id === id);
      assert.ok(row, id);
      assert.equal(row.grade, index + 1);
      assert.equal(row.skill, item.skill);
      assert.ok(text.length > 10);
      ids.push(id);
    });
  }
  assert.equal(new Set(ids).size, 20);
});
test("Không biến thiếu căn cứ thành mức 0 hoặc đưa vào mẫu số", () => {
  assert.deepEqual(summarize(rows, "P"), {
    total: 3,
    valid: 2,
    high: 1,
    pct: 50,
    coverage: 67,
    counts: [1, 0, 1, 0],
  });
  assert.equal(summarize(rows, "A").pct, 0);
  assert.equal(summarize([], "T").pct, null);
});
test("Bộ lọc giao lớp/kỹ năng và tìm tiếng Việt", () => {
  assert.equal(
    filterRows(rows, { grade: "1", skill: "Đọc", query: "nỘI" }).length,
    2,
  );
  assert.equal(filterRows(rows, { grade: "2", skill: "Nghe" }).length, 0);
});
test("Tiến trình giữ ô thiếu dữ liệu là null", () => {
  const t = trend(rows, "P");
  assert.equal(t[0]["Đọc"], 50);
  assert.equal(t[0]["Nghe"], null);
  assert.equal(t[4]["Đọc"], null);
});
test("Dữ liệu nghiên cứu có mã duy nhất và căn cứ cho mọi mức", () => {
  const data = JSON.parse(
    fs.readFileSync(
      new URL("../src/data/analysis.json", import.meta.url),
      "utf8",
    ),
  );
  assert.equal(new Set(data.rows.map((r) => r.id)).size, data.rows.length);
  for (const r of data.rows) {
    assert.ok(r.page > 0);
    assert.ok(r.text.trim().length > 10);
    for (const i of ["P", "A", "T"]) {
      assert.ok(r.codes[i] === null || [1, 2, 3, 4].includes(r.codes[i]));
      assert.ok(r.reasons[i].length > 10);
    }
  }
  for (const g of [1, 2, 3, 4, 5])
    for (const s of ["Đọc", "Viết", "Nói", "Nghe"])
      assert.ok(data.rows.some((r) => r.grade === g && r.skill === s));
  for (const f of [...data.findings, ...data.connections])
    for (const id of f.ids)
      assert.ok(
        data.rows.some((r) => r.id === id),
        id,
      );
});
