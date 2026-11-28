import React from "react";
import { BookOpen, FileText } from "lucide-react";
import data from "../data/analysis.json";
import { Panel } from "../components/ui.jsx";
import { methodSteps, readingLimits } from "../content/reading-copy.js";

export default function MethodView() {
  return (
    <div className="content-stack">
      <div className="method-banner">
        <BookOpen size={29} />
        <div>
          <h2>Bài phân tích được thực hiện như thế nào?</h2>
          <p>
            Bắt đầu từ yêu cầu trong chương trình, đối chiếu từng lớp rồi giải
            thích bằng những ví dụ cụ thể. AI hỗ trợ xử lý dữ liệu; văn bản gốc
            vẫn là nơi kiểm tra lại mọi nhận xét.
          </p>
        </div>
      </div>  
        
      <Panel
        title="Ba mặt được xem xét"
        description="Các mức dưới đây là quy ước của bài làm, không phải thang đánh giá do Bộ GDĐT ban hành."
      >
        <div className="method-indicators">
          {Object.entries(data.codebook).map(([key, item]) => (
            <article key={key}>
              <span className="indicator-letter">{key}</span>
              <h3>{item.name}</h3>
              <p>{item.description}</p>
              <ol>
                {item.levels.map((text, i) => (
                  <li key={i}>
                    <b>Mức {i + 1}</b>
                    <span>{text}</span>
                  </li>
                ))}
              </ol>
              <p className="indicator-limit">{item.limit}</p>
            </article>
          ))}
        </div>
      </Panel>
      <div className="two-columns">
        <Panel title="Các bước thực hiện">
          <ol className="workflow">
            {methodSteps.map((s, i) => (
              <li key={s}>
                <span>{i + 1}</span>
                <p>{s}</p>
              </li>
            ))}
          </ol>
        </Panel>
        <Panel title="Những điều cần đọc kèm kết quả">
          <ul className="plain-list">
            {readingLimits.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </Panel>
      </div>
      <Panel
        title="AI đã hỗ trợ những việc gì?"
        description="Nhật ký ghi lại các công việc đã làm và những chỗ cần sửa sau khi đối chiếu nguồn."
      >
        <div className="ai-log">
          {data.aiLog.map((log, i) => (
            <div key={i}>
              <h3>{log.task}</h3>
              <p>{log.result}</p>
            </div>
          ))}
        </div>
        <a
          className="text-button"
          href="/nhat-ky-ai.md"
          target="_blank"
          rel="noreferrer"
        >
          <FileText size={16} />
          Đọc nhật ký sử dụng AI
        </a>
      </Panel>
    </div>
  );
}
