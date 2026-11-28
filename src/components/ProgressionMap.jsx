import React from "react";
import { Panel } from "./ui.jsx";
import { COLORS } from "../lib/analytics.js";
import { progressionMap } from "../content/progression-map.js";

export default function ProgressionMap({ allRows, grade, skill, onSelect }) {
  const grades = [1, 2, 3, 4, 5].filter((g) => grade === "all" || g === Number(grade));
  const selected = progressionMap.filter((item) => skill === "all" || item.skill === skill);
  return (
    <Panel title="Bản đồ tiến trình lớp 1–5" description="Đọc theo hàng ngang để so sánh những yêu cầu tiêu biểu. Chọn mã để đọc nguyên văn và mở trang nguồn.">
      <div className="table-wrap">
        <table className="data-table progression-map">
          <caption>Các ô là lời tóm tắt ví dụ được chọn, không phải toàn bộ yêu cầu của một lớp hay thang đánh giá học sinh. Bản đồ theo bộ lọc lớp và kỹ năng, không đổi khi chọn P/A/T.</caption>
          <thead><tr><th>Kỹ năng</th>{grades.map((g) => <th key={g}>Lớp {g}</th>)}</tr></thead>
          <tbody>{selected.map((item) => (
            <tr key={item.skill}>
              <th scope="row" style={{ color: COLORS[item.skill] }}>{item.skill}</th>
              {grades.map((g) => {
                const [text, id] = item.cells[g - 1];
                const row = allRows.find((r) => r.id === id);
                return <td key={g}><p>{text}</p><button className="row-link" onClick={() => onSelect(row)}>{id}</button><small>PDF tr. {row.page}</small></td>;
              })}
            </tr>
          ))}</tbody>
        </table>
      </div>
      <p className="source-summary">Những ví dụ này cho thấy sự thay đổi về nhiệm vụ. Chúng chưa đủ để kết luận mỗi lớp đều tăng cùng một mức hoặc mọi kỹ năng có cùng nhịp phát triển.</p>
    </Panel>
  );
}
