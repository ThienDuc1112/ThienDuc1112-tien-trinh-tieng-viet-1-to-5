import React from "react";
import { BookOpen, FileText } from "lucide-react";
import data from "../data/analysis.json";
import { Panel } from "../components/ui.jsx";
import { methodSteps, readingLimits } from "../content/reading-copy.js";
import { productFeatures, productTools, productTour, defenseQuestions } from "../content/product-copy.js";

export default function MethodView() {
  return (
    <div className="content-stack">
      <div className="method-banner">
        <BookOpen size={29} />
        <div>
          <h2>Từ yêu cầu trong chương trình đến một bảng tra cứu có nguồn</h2>
          <p>
            Website tập hợp {data.rows.length} yêu cầu Đọc, Viết, Nói và Nghe từ lớp 1 đến lớp 5.
            Bạn có thể so sánh trên biểu đồ, đọc từng yêu cầu và mở lại trang PDF để kiểm tra.
          </p>
        </div>
      </div>
      <Panel title="Mục tiêu của sản phẩm">
        <p className="product-intro">
          Khi đọc chương trình theo từng lớp, không dễ nhận ra một kỹ năng được tiếp nối và mở rộng ra sao.
          Website đặt các yêu cầu cạnh nhau để việc so sánh thuận tiện hơn, đồng thời giữ nguyên văn,
          mã định danh và trang nguồn. Sản phẩm phục vụ học tập, giới thiệu đề tài và tham khảo chương trình;
          dữ liệu chưa phản ánh kết quả học tập thực tế của học sinh.
        </p>
      </Panel>
      <Panel title="Sản phẩm đáp ứng những yêu cầu nào?" description="Các chức năng dưới đây có thể mở trực tiếp để xem và đối chiếu.">
        <div className="product-feature-grid">
          {productFeatures.map((feature) => (
            <article className="product-feature" key={feature.title}>
              <h3>{feature.title}</h3>
              <p>{feature.text}</p>
              <a className="text-button" href={feature.href}
                target={feature.href.startsWith("/") ? "_blank" : undefined}
                rel={feature.href.startsWith("/") ? "noreferrer" : undefined}>
                {feature.link}<span aria-hidden="true"> →</span>
              </a>
            </article>
          ))}
        </div>
      </Panel>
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
      <div className="two-columns">
        <Panel title="Công cụ sử dụng">
          <dl className="product-tools">
            {productTools.map(([name, description]) => (
              <div key={name}><dt>{name}</dt><dd>{description}</dd></div>
            ))}
          </dl>
        </Panel>
        <Panel title="Cách xem và giới thiệu sản phẩm">
          <ol className="workflow">
            {productTour.map((step, index) => (
              <li key={step}><span>{index + 1}</span><p>{step}</p></li>
            ))}
          </ol>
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
      <Panel title="Gợi ý trả lời khi bảo vệ" description="Chọn câu hỏi để mở phần giải thích. Khi trình bày, nên thao tác trên website và đối chiếu với yêu cầu cụ thể.">
        <div className="product-questions">
          {defenseQuestions.map(([question, answer]) => (
            <details key={question}><summary>{question}</summary><p>{answer}</p></details>
          ))}
        </div>
      </Panel>
    </div>
  );
}
