import React from "react";
import { Search, X, ExternalLink } from "lucide-react";
import { Panel, Empty, Code } from "./ui.jsx";
import { COLORS } from "../lib/analytics.js";

export default function DataTable({
  rows,
  onSelect,
  query,
  setQuery,
  compact = false,
  extra,
}) {
  return (
    <Panel
      title={
        compact ? "Một số yêu cầu trong chương trình" : "Bảng yêu cầu cần đạt"
      }
      description="Chọn một dòng để xem nội dung đầy đủ, cách xếp mức và trang nguồn."
      extra={extra}
    >
      <div className="searchbox">
        <Search size={17} />
        <input
          aria-label="Tìm yêu cầu cần đạt"
          placeholder="Tìm theo nội dung, mã yêu cầu hoặc mạch kỹ năng…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        {query && (
          <button aria-label="Xóa tìm kiếm" onClick={() => setQuery("")}>
            <X size={16} />
          </button>
        )}
      </div>
      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>Mã / Khối lớp</th>
              <th>Kỹ năng</th>
              <th>Yêu cầu cần đạt</th>
              <th title="Phức tạp văn bản">P</th>
              <th title="Mức tự chủ">A</th>
              <th title="Tạo lập thông tin">T</th>
              <th>Nguồn</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id} onClick={() => onSelect(r)}>
                <td>
                  <button
                    className="row-link"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelect(r);
                    }}
                  >
                    {r.id}
                  </button>
                  <small>Lớp {r.grade}</small>
                </td>
                <td>
                  <span
                    className="skill-tag"
                    style={{
                      color: COLORS[r.skill],
                      background: `${COLORS[r.skill]}12`,
                    }}
                  >
                    {r.skill}
                  </span>
                </td>
                <td className="requirement-cell">
                  <div className="requirement-text">{r.text}</div>
                  <small>{r.section}</small>
                </td>
                {["P", "A", "T"].map((i) => (
                  <td key={i}>
                    <Code value={r.codes[i]} />
                  </td>
                ))}
                <td>
                  <a
                    href={`/chuong-trinh-ngu-van-2018.pdf#page=${r.page}`}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                  >
                    Tr. {r.page}
                    <ExternalLink size={12} />
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {!rows.length && <Empty />}
      </div>
    </Panel>
  );
}
