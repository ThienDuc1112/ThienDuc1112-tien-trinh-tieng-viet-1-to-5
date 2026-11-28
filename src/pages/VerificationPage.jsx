import React from "react";
import data from "../data/analysis.json";
import { Panel, Kpi } from "../components/ui.jsx";
import { INDICATORS, summarize } from "../lib/analytics.js";
import { Database, FileCheck2, ClipboardList, UserRound } from "lucide-react";

export default function VerificationPage({ rows, onSelect }) {
  const sourceCount = rows.filter((r) => r.sourceId && r.page > 0 && r.text?.trim()).length;
  const examples = [
    ["Nhận biết khác với tự sáng tạo", "Nhận biết văn bản viết theo tưởng tượng là thao tác đọc hiểu. Không thể chỉ thấy từ “tưởng tượng” rồi xếp thành yêu cầu tự tạo văn bản sáng tạo.", "TV-L5-D-009"],
    ["Ghi lại ý nghe được khác với tự phát triển ý", "Yêu cầu ghi nội dung quan trọng chú trọng lựa chọn và lưu thông tin của người nói. Cần đọc đúng thao tác trước khi gán mức tạo lập thông tin.", "TV-L4-NG-002"],
    ["Giữ nguyên điều kiện hỗ trợ", "Yêu cầu giới thiệu địa điểm ở lớp 5 vẫn nêu “dựa trên gợi ý”. Không suy ra mức tự chủ chỉ từ việc đây là lớp cuối cấp.", "TV-L5-N-003"],
  ];
  return <div className="content-stack">
    <div className="review-kpis">
      <Kpi icon={Database} color="purple" label="Mục đang xem" value={rows.length} hint="Theo bộ lọc hiện tại" />
      <Kpi icon={FileCheck2} color="teal" label="Có thông tin dẫn nguồn" value={`${sourceCount}/${rows.length}`} hint="Có nguyên văn, mã nguồn và trang PDF" />
      <Kpi icon={ClipboardList} color="amber" label="Mẫu chuẩn bị kiểm tra" value="50 mục" hint="Toàn bộ đề tài · 24,4% của 205 mục" />
      <Kpi icon={UserRound} color="blue" label="Chấm mã độc lập" value="Chưa có" hint="Chưa có kết quả để tính độ đồng thuận" />
    </div>
    <Panel title="Có nguồn, khớp câu chữ và đúng mã hóa là ba việc khác nhau">
      <ol className="plain-list review-stages">
        <li><b>Có dẫn nguồn:</b> bản ghi có mã tài liệu và trang để tìm lại. Chỉ số phía trên kiểm tra sự hiện diện của những thông tin này.</li>
        <li><b>Đối chiếu nguyên văn:</b> bước kiểm tra kỹ thuật của toàn bộ bộ dữ liệu đã tìm lại được câu chữ của 205 mục trong PDF sau khi chuẩn hóa khoảng trắng. Đây không phải kết quả chấm P/A/T.</li>
        <li><b>Kiểm chứng mã hóa:</b> cần người đọc nguồn, chọn mức và ghi lý do một cách độc lập. Mẫu 50 mục đã được chuẩn bị nhưng chưa có kết quả chấm; vì thế chưa công bố tỷ lệ AI đúng hoặc hệ số đồng thuận.</li>
      </ol>
    </Panel>
    <Panel title="Bao nhiêu mục đủ căn cứ xếp mức?" description="Tính trên nhóm dữ liệu đang lọc. Mục chưa xếp mức được giữ riêng, không tính là mức 0.">
      <div className="coverage-grid">{Object.entries(INDICATORS).map(([key, name]) => {
        const stats = summarize(rows, key);
        return <article key={key} className="coverage-card"><h3>{key} · {name}</h3><b>{stats.valid}/{stats.total} mục</b><progress value={stats.valid} max={stats.total || 1} aria-label={`${name}: ${stats.valid} trên ${stats.total} mục đủ căn cứ`} /><p>{stats.coverage}% đủ thông tin · {stats.total - stats.valid} mục chưa xếp mức</p></article>;
      })}</div>
      <div className="table-wrap"><table className="data-table review-table"><caption>Số mục có mã hợp lệ / tổng số mục của từng lớp trong bộ lọc.</caption><thead><tr><th>Lớp</th><th>Tổng mục</th><>{Object.keys(INDICATORS).map((key) => <th key={key} title={INDICATORS[key]}>{key}</th>)}</></tr></thead><tbody>{[1, 2, 3, 4, 5].map((g) => {
        const group = rows.filter((r) => r.grade === g);
        return <tr key={g}><th scope="row">Lớp {g}</th><td>{group.length}</td>{Object.keys(INDICATORS).map((key) => <td key={key}>{group.length ? `${summarize(group, key).valid}/${group.length}` : "—"}</td>)}</tr>;
      })}</tbody></table></div>
    </Panel>
    <Panel title="Những trường hợp cần đọc kỹ trước khi xếp mức" description="Ví dụ cố định từ bộ dữ liệu đầy đủ để minh họa cách đọc; không thay đổi theo bộ lọc.">
      <div className="reference-evidence">{examples.map(([title, text, id]) => <article key={id}><h3>{title}</h3><p>{text}</p><button className="text-button" onClick={() => onSelect(data.rows.find((r) => r.id === id))}>Đọc {id} →</button></article>)}</div>
    </Panel>
    <Panel title="Phần còn cần hoàn thiện"><p className="product-intro">Người chấm cần đọc mẫu, ghi mức và lý do trước khi so sánh với đề xuất của AI. Nếu phát hiện lỗi lặp lại, rà cả nhóm liên quan rồi cập nhật dữ liệu, biểu đồ và nhận xét. Hiện tại, website giúp truy nguồn và giải thích cách mã hóa; chưa phải bằng chứng xác nhận mọi mức đều đúng.</p><a className="text-button" href="#method">Xem quy trình sử dụng AI →</a></Panel>
  </div>;
}
