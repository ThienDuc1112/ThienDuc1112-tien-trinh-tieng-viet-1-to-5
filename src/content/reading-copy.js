export const ESSAY_TITLE = "Đề 14. Tiến trình Đọc, Viết, Nói và Nghe lớp 1–5";

export const skillReadings = {
  Đọc: {
    title: "Từ đọc đúng đến hiểu và liên hệ",
    text: "Ở lớp 1, học sinh trả lời những câu hỏi đơn giản với sự gợi ý. Lên lớp 3, các em tìm ý chính của từng đoạn. Đến lớp 5, yêu cầu mở rộng sang nhận ra mối liên hệ giữa các chi tiết và tóm tắt văn bản. Khi so sánh, cần đọc cả điều kiện hỗ trợ đi kèm từng yêu cầu.",
  },
  Viết: {
    title: "Từ câu ngắn đến đoạn và bài văn",
    text: "Yêu cầu viết bắt đầu từ điền thông tin và viết câu có gợi ý, sau đó chuyển sang đoạn văn rồi bài văn. Ở lớp 5, học sinh còn kể lại câu chuyện với những chi tiết sáng tạo. Sự thay đổi nằm ở cách tổ chức và phát triển ý, chứ không chỉ ở độ dài bài viết.",
  },
  Nói: {
    title: "Từ giới thiệu bản thân đến trao đổi có lí lẽ",
    text: "Học sinh lớp 1 giới thiệu bản thân theo gợi ý và thực hiện những lời giao tiếp quen thuộc. Ở lớp 4, các em trình bày lí lẽ để củng cố ý kiến. Lớp 5 đặt thêm yêu cầu thảo luận khi có ý kiến khác biệt, biết thuyết phục và tôn trọng người đối thoại.",
  },
  Nghe: {
    title: "Từ nghe hiểu đến ghi ý và nhận ra lập luận",
    text: "Ở lớp 1, học sinh nghe chuyện rồi trả lời câu hỏi. Lên lớp 4 và lớp 5, các em chọn và ghi lại nội dung quan trọng, nhận ra lí lẽ và dẫn chứng của người nói. Việc nhận ra lập luận của người khác cần được phân biệt với việc tự đưa ra lập luận.",
  },
};

export const methodSteps = [
  "Đọc chương trình môn Ngữ văn và Chương trình tổng thể năm 2018; dùng bảng tổng hợp ban đầu để tìm những nội dung cần đối chiếu.",
  "Lấy các yêu cầu của lớp 1–5 từ văn bản gốc. Mỗi mục giữ nguyên câu chữ, có tên lớp, kỹ năng và số trang để tìm lại.",
  "Xem từng yêu cầu theo ba mặt: văn bản phức tạp đến đâu, học sinh được hỗ trợ ra sao và cần làm gì với thông tin. Chỗ nào chưa đủ thông tin thì để trống.",
  "Dùng AI hỗ trợ đề xuất và rà lại cách xếp mức. Chuẩn bị 50 mục, được chọn theo từng lớp và kỹ năng, để người nghiên cứu đọc và kiểm tra riêng.",
  "Tổng hợp kết quả thành bảng và biểu đồ. Với mỗi nhận xét, quay lại đọc những yêu cầu cụ thể trước khi rút ra kết luận.",
  "Xây dựng website React với bộ lọc, bảng nhiệt, biểu đồ và bảng tra cứu. Mỗi mã yêu cầu mở được nội dung, lý do xếp mức và trang PDF nguồn.",
  "Kiểm tra phép tính, bộ lọc, tìm kiếm và liên kết nguồn; quản lý mã trên GitHub và triển khai website bằng Vercel. Nếu sửa dữ liệu, cập nhật cả biểu đồ lẫn nhận xét.",
];

export const readingLimits = [
  "Dữ liệu cho biết chương trình yêu cầu gì; chưa cho biết học sinh thực tế đã làm được đến đâu.",
  "Các mức 1–4 là cách phân tích của bài làm, không phải thang điểm chính thức. Không cộng ba chỉ báo thành điểm năng lực.",
  "Có hướng dẫn không có nghĩa là học sinh không tự chủ. Chỉ báo A chỉ mô tả phần hỗ trợ và điều chỉnh được nêu trong nhiệm vụ.",
  "Số mục ở mỗi lớp và mỗi kỹ năng khác nhau. Vì vậy, cần đọc tỷ lệ cùng số lượng cụ thể, không dùng số mục để suy ra thời lượng hay mức ưu tiên.",
  "AI đã hỗ trợ rà soát, nhưng chưa có người chấm độc lập. Bảng kiểm tra mẫu được để riêng để bổ sung bước này.",
];
