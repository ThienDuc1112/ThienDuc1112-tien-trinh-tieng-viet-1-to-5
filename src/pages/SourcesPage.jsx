import React from "react";
import { FileText, ExternalLink } from "lucide-react";
import data from "../data/analysis.json";
import { Panel } from "../components/ui.jsx";

export default function SourcesView() {
  return (
    <div className="content-stack">
      <Panel
        title="Tài liệu dùng trong bài làm"
        description="Bài làm sử dụng hai văn bản chương trình do Bộ Giáo dục và Đào tạo ban hành năm 2018."
      >
        <div className="source-grid">
          {data.referenceReview.sources.map((s) => (
            <article className="source-card" key={s.id}>
              <span className="source-icon">
                <FileText size={25} />
              </span>
              <div>
                <span className="eyebrow">
                  {s.id} · {s.pages} TRANG
                </span>
                <h3>{s.title}</h3>
                <p>Bộ GDĐT · Ban hành kèm Thông tư 32/2018/TT-BGDĐT</p>
                <p>
                  {s.id === "CT-NV-2018"
                    ? "Dùng để lấy nguyên văn yêu cầu Đọc, Viết, Nói và Nghe theo từng lớp."
                    : "Dùng để tìm hiểu định hướng chung về liên thông, năng lực và đánh giá."}
                </p>
                <a
                  className="button secondary"
                  href={`/${s.file}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  Mở PDF
                  <ExternalLink size={15} />
                </a>
              </div>
            </article>
          ))}
        </div>
        <p className="source-summary">
          Phần yêu cầu lớp 1–5 được lấy từ chương trình môn Ngữ văn. Chương
          trình tổng thể giúp giải thích thêm về sự liên thông và cách hiểu năng
          lực. Bài làm sử dụng hai bản năm 2018 này; bạn có thể mở PDF để đọc
          từng phần.
        </p>
      </Panel>
      <Panel
        title="Những điểm cần lưu ý khi phân tích"
        description="Chương trình tổng thể giúp giải thích cách hiểu về liên thông, tự chủ và đánh giá."
      >
        <div className="reference-evidence">
          {data.referenceReview.evidence.map((e) => (
            <article key={e.title}>
              <h3>{e.title}</h3>
              <p>{e.text}</p>
              <a
                className="text-button"
                href={`/${e.file}#page=${e.page}`}
                target="_blank"
                rel="noreferrer"
              >
                {e.sourceId} · trang {e.page}
                <ExternalLink size={14} />
              </a>
            </article>
          ))}
        </div>
        <a
          className="text-button"
          href="/ra-soat-references.md"
          target="_blank"
          rel="noreferrer"
        >
          <FileText size={16} />
          Đọc ghi chú đối chiếu hai PDF
        </a>
      </Panel>
      <Panel title="Khi sử dụng các kết quả này">
        <ul className="plain-list">
          <li>
            Nghiên cứu bản chương trình năm 2018 do bạn cung cấp; không khẳng
            định đã bao quát mọi sửa đổi sau đó.
          </li>
          <li>
            Mã P/A/T là công cụ phân tích thử nghiệm; A không thay cho toàn bộ
            năng lực tự chủ và tự học.
          </li>
          <li>
            Chưa có người chấm độc lập. Cần hoàn thành mẫu kiểm chứng trước khi
            tuyên bố độ tin cậy liên giám khảo.
          </li>
          <li>
            Chọn từng yêu cầu trong bảng để đọc cách xếp mức và đối chiếu trang
            nguồn.
          </li>
        </ul>
      </Panel>
    </div>
  );
}
