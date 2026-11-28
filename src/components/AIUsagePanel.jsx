import React from "react";
import { Sparkles, ScanText, ListChecks, ShieldCheck, ArrowUpRight } from "lucide-react";
import { Panel } from "./ui.jsx";

const stages = [
  {
    icon: ScanText,
    title: "Trích xuất có nguồn",
    text: "Tổ chức yêu cầu theo lớp và kỹ năng, giữ nguyên câu chữ và vị trí trong tài liệu.",
    output: "Đầu ra: mã yêu cầu, nguyên văn, lớp, kỹ năng và trang PDF.",
    prompt: "Trích các yêu cầu cần đạt của lớp được chỉ định từ phần văn bản nguồn. Giữ nguyên câu chữ; ghi lớp, kỹ năng, mục và trang PDF. Nối đầy đủ nội dung kéo dài sang trang sau. Không thêm yêu cầu không có trong nguồn; đánh dấu phần chưa đọc rõ để kiểm tra lại.",
  },
  {
    icon: ListChecks,
    title: "Đề xuất mức có lý do",
    text: "Xem từng yêu cầu theo P, A và T. Mỗi đề xuất phải chỉ ra căn cứ, không suy mức từ tên lớp.",
    output: "Đầu ra: mức đề xuất và lý do riêng cho từng chỉ báo.",
    prompt: "Dựa trên nguyên văn và bộ quy tắc P/A/T được cung cấp, đề xuất mức cho từng chỉ báo. Trích cụm từ làm căn cứ và giải thích lựa chọn. Nếu thiếu thông tin, để trống và nêu lý do. Không suy mức tự chủ từ tên lớp hoặc từ việc không nhắc đến hỗ trợ; không cộng P, A, T thành điểm chung.",
  },
  {
    icon: ShieldCheck,
    title: "Rà soát cách diễn giải",
    text: "Phân biệt thao tác nhận biết, lựa chọn, ghi chép và tự tạo lập; giữ các điều kiện gợi ý, hỗ trợ.",
    output: "Đầu ra: trường hợp cần xem lại, căn cứ và hướng điều chỉnh.",
    prompt: "Rà các yêu cầu có từ “tưởng tượng”, “lí lẽ”, “ghi chép” hoặc “gợi ý”. Phân biệt nhận biết văn bản với tự sáng tạo; ghi lại ý người khác với tự phát triển ý. Nêu chỗ dễ nhầm, đối chiếu nguyên văn và đề xuất điều chỉnh nếu có căn cứ. Chưa đủ căn cứ thì giữ trạng thái cần kiểm tra.",
  },
  {
    icon: Sparkles,
    title: "Hỗ trợ trình bày kết quả",
    text: "Diễn giải số liệu cùng phạm vi mã hóa, mẫu số và ví dụ có thể truy về nguồn.",
    output: "Đầu ra: nhận xét có minh chứng và giới hạn đi kèm.",
    prompt: "Dựa trên bảng số liệu đã cung cấp, viết nhận xét ngắn về yêu cầu giữa các lớp. Nêu số mục làm mẫu số và mã minh chứng cho từng nhận xét. Phân biệt dữ liệu chương trình với kết quả học sinh. Không xem tỷ lệ giảm là bằng chứng yêu cầu giảm; không tạo số liệu kiểm chứng hoặc mức đồng thuận chưa có.",
  },
];

export default function AIUsagePanel() {
  return (
    <section id="ai-method" className="ai-method" aria-label="Ứng dụng AI và kiểm soát chất lượng">
      <Panel title="Ứng dụng AI và kiểm soát chất lượng" description="AI hỗ trợ xử lý và trình bày dữ liệu. Văn bản chương trình là căn cứ để đối chiếu các đề xuất.">
        <div className="ai-method-intro">
          <span className="ai-method-tag">HỖ TRỢ PHÂN TÍCH</span>
          <p>Từ trích xuất đến diễn giải, mỗi bước cần một đầu ra rõ ràng và căn cứ có thể kiểm tra. Mở các mẫu chỉ dẫn tham khảo để xem cách xác định nhiệm vụ, yêu cầu đầu ra và giới hạn xử lý.</p>
        </div>
        <div className="ai-method-grid">
          {stages.map(({ icon: Icon, title, text, output, prompt }, index) => (
            <article className="ai-method-card" key={title}>
              <div className="ai-method-card-top"><span><Icon size={20} aria-hidden="true" /></span><small>BƯỚC {String(index + 1).padStart(2, "0")}</small></div>
              <h3>{title}</h3>
              <p>{text}</p>
              <div className="ai-method-output">{output}</div>
              <details className="ai-prompt"><summary>Xem mẫu chỉ dẫn</summary><p>{prompt}</p></details>
            </article>
          ))}
        </div>
        <div className="ai-method-rule">
          <ShieldCheck size={23} aria-hidden="true" />
          <div><h3>Phân biệt đề xuất và kết quả kiểm chứng</h3><p>Khớp câu chữ không đồng nghĩa với đúng mã hóa. Trạng thái chấm độc lập, số mục đủ căn cứ và các giới hạn được trình bày riêng để người đọc đánh giá.</p></div>
          <a className="text-button" href="#verification">Xem kiểm chứng dữ liệu <ArrowUpRight size={15} aria-hidden="true" /></a>
        </div>
      </Panel>
    </section>
  );
}
