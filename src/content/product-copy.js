export const productFeatures = [
  {
    title: "Dashboard bốn kỹ năng",
    text: "Bốn ô chỉ số tóm tắt số yêu cầu, số lớp, số kỹ năng và tỷ lệ đủ thông tin để xếp mức. Hai biểu đồ giúp so sánh qua năm lớp và xem phân bố các mức 1–4.",
    href: "#overview",
    link: "Xem tổng quan",
  },
  {
    title: "Ma trận theo lớp",
    text: "Bảng nhiệt đặt bốn kỹ năng cạnh năm lớp. Bản đồ tiến trình đi kèm ví dụ tiêu biểu ở đủ năm lớp; mỗi ô có mã mở được nguyên văn và trang nguồn.",
    href: "#progression",
    link: "Xem ma trận và bốn kỹ năng",
  },
  {
    title: "Bảng dữ liệu và minh chứng",
    text: "Mỗi yêu cầu có mã riêng, lớp, kỹ năng, nguyên văn và trang nguồn. Mở mã để xem cách xếp mức P/A/T và lý do; liên kết PDF giúp đối chiếu đúng trang.",
    href: "#data",
    link: "Tra cứu yêu cầu",
  },
  {
    title: "Sơ đồ tương hỗ",
    text: "Sơ đồ và các ví dụ đi kèm giải thích cách đọc, viết, nói và nghe hỗ trợ nhau. Mỗi nhận xét có mã yêu cầu để người đọc tìm lại căn cứ.",
    href: "#progression",
    link: "Xem mối liên hệ giữa các kỹ năng",
  },
  {
    title: "Nhật ký sử dụng AI",
    text: "Ghi lại các yêu cầu gửi AI, phần việc được hỗ trợ và những chỗ sửa sau khi đối chiếu tài liệu. Kết quả gợi ý được phân biệt với phần đã kiểm tra và phần còn cần rà lại.",
    href: "/nhat-ky-ai.md",
    link: "Mở nhật ký AI",
  },
  {
    title: "Giải thích phương pháp",
    text: "Phần bên dưới trình bày quy ước ba chỉ báo, các bước xử lý và giới hạn của kết quả. Hai PDF gốc được đặt trong Nguồn tài liệu để có thể kiểm tra lại.",
    href: "#sources",
    link: "Xem tài liệu nguồn",
  },
  {
    title: "Kiểm chứng dữ liệu",
    text: "Phân biệt có dẫn nguồn, khớp câu chữ và kiểm chứng mã hóa. Các bảng cho biết số mục đủ căn cứ ở từng chỉ báo; phần chấm độc lập còn thiếu được nêu rõ.",
    href: "#verification",
    link: "Xem tình trạng kiểm chứng",
  },
];

export const productTools = [
  ["ChatGPT", "Hỗ trợ trích xuất, gợi ý mã hóa, rà lỗi và soạn bản thảo. Các gợi ý cần đối chiếu với nguồn."],
  ["Python", "Xử lý tài liệu và dữ liệu, kiểm tra phần trích xuất và tạo các tệp Word của bộ sản phẩm."],
  ["React, JavaScript và CSS", "Xây dựng giao diện, sidebar, bộ lọc, bảng tra cứu và cửa sổ chi tiết."],
  ["Vite và Recharts", "Vite giúp chạy và build website; Recharts vẽ biểu đồ đường và cột chồng."],
  ["Git và GitHub", "Lưu mã nguồn và theo dõi những lần thay đổi của dự án."],
  ["Vercel", "Đưa website lên mạng để chia sẻ bằng đường dẫn công khai."],
];

export const productTour = [
  "Mở Tổng quan để xem bốn chỉ số và hai biểu đồ. Chọn lớp 3, kỹ năng Viết để thấy dữ liệu thay đổi theo bộ lọc.",
  "Đổi chỉ báo P, A hoặc T. Đọc tỷ lệ cùng số mục đủ thông tin, vì mỗi chỉ báo có phạm vi mã hóa khác nhau.",
  "Chọn một ô trên bảng nhiệt để mở bảng tra cứu đã lọc theo lớp và kỹ năng. Chọn mã yêu cầu để đọc nguyên văn và lý do xếp mức.",
  "Chọn Mở trang nguồn trong cửa sổ chi tiết để đối chiếu PDF. Sau đó vào Bốn kỹ năng để xem sơ đồ tương hỗ và các ví dụ có minh chứng.",
];

export const defenseQuestions = [
  ["Vì sao không thể suy luận tầm quan trọng của kỹ năng từ số lượng YCCĐ?", "Số mục phụ thuộc vào cách trình bày của chương trình và cách tách dữ liệu. Một mục có thể gồm nhiều thao tác, còn nội dung khác được chia thành nhiều ý nhỏ. Vì vậy, số lượng chỉ giúp mô tả sự phân bố, chưa đủ để xếp hạng kỹ năng hoặc suy ra thời lượng dạy học."],
  ["Ba chỉ báo P, A, T dùng để làm gì?", "P xem độ phức tạp của văn bản; A xem mức tự chủ được thể hiện trong nhiệm vụ; T xem cách tạo lập và diễn đạt thông tin. Ba chỉ báo giúp so sánh yêu cầu theo những mặt cụ thể. Các mức là quy ước của bài làm, không phải thang điểm chính thức của Bộ."],
  ["Bốn chỉ số tổng quan khác ba chỉ báo phân tích thế nào?", "Bốn chỉ số là các con số tóm tắt nhóm dữ liệu đang xem. P, A, T là những mặt dùng để phân tích từng yêu cầu. Khi đổi chỉ báo, tỷ lệ đủ thông tin và các biểu đồ được tính theo chỉ báo vừa chọn."],
  ["Một ô 66,7% trên bảng nhiệt có nghĩa gì?", "Đó là tỷ lệ mục mức 3–4 trong số mục đã được xếp mức của lớp, kỹ năng và chỉ báo đang xem. Ví dụ, 2/3 mục tương ứng khoảng 66,7%. Đây không phải tỷ lệ học sinh đã đạt yêu cầu."],
  ["Ô trống có giống 0% không?", "Không. Ô trống nghĩa là chưa có mục đủ căn cứ xếp mức cho chỉ báo đang chọn. Còn 0% nghĩa là có mục đã xếp mức nhưng không có mục nào ở mức 3–4. Thiếu thông tin được giữ riêng, không tính thành mức 0."],
  ["Làm sao kiểm tra một nhận xét trên website?", "Chọn ô trên bảng nhiệt hoặc tìm mã trong bảng tra cứu, đọc nguyên văn và lý do xếp mức rồi mở PDF đúng trang. Người đọc có thể đi từ số liệu tổng hợp về từng yêu cầu cụ thể."],
  ["AI đã hỗ trợ gì và phần kiểm chứng hoàn thành đến đâu?", "AI hỗ trợ trích xuất, gợi ý mức, rà lỗi và soạn bản thảo. Kiểm tra kỹ thuật đã tìm lại được nguyên văn 205 mục trong PDF sau khi chuẩn hóa khoảng trắng. Việc đó chưa chứng minh cách xếp mức đúng. Mẫu 50 mục còn cần người chấm độc lập, nên chưa có số liệu về độ chính xác hay hệ số đồng thuận."],
  ["Vì sao tỷ lệ của lớp trên có lúc thấp hơn lớp dưới?", "Loại nhiệm vụ và số mục đủ căn cứ mã hóa có thể khác nhau giữa các lớp. Nêu cảm nhận sau khi nghe và ghi ý chính huy động các thao tác khác nhau; riêng chỉ báo T chưa phản ánh hết yêu cầu của việc nghe. Tỷ lệ giảm vì thế chưa đủ để kết luận yêu cầu chương trình giảm."],
  ["Sản phẩm có ích gì và còn hạn chế nào?", "Website giúp so sánh yêu cầu giữa các lớp, lọc nhanh và tìm lại nguồn. Kết quả còn phụ thuộc cách tách mục, quy ước mã hóa và số mục đủ thông tin. Sản phẩm chưa có dữ liệu khảo sát học sinh và chưa có kết quả chấm mã độc lập."],
];
