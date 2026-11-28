# Đề 14. Tiến trình Đọc, Viết, Nói và Nghe lớp 1–5

Website React + Vite, sẵn sàng đưa lên GitHub và deploy bằng Vercel. Thư mục này chạy độc lập, không cần các tệp Word, script Python hoặc thư mục bên ngoài.

## Chạy tại máy

Dùng Node.js 22 và npm:

```sh
npm ci
npm run dev
```

Mở địa chỉ Vite in ra. Kiểm tra và tạo bản production:

```sh
npm test
npm run build
npm run preview
```

## Deploy qua GitHub lên Vercel

1. Tạo một repository trên GitHub.
2. Đưa **nội dung bên trong thư mục này** lên repository. Ở trang gốc của repository phải có `package.json`, `package-lock.json`, `index.html` và `vercel.json`.
3. Trong Vercel, chọn **Add New → Project**, kết nối GitHub rồi import repository vừa tạo.
4. Giữ cấu hình:

| Thiết lập        | Giá trị         |
| ---------------- | --------------- |
| Framework Preset | Vite            |
| Root Directory   | `./`            |
| Install Command  | `npm ci`        |
| Build Command    | `npm run build` |
| Output Directory | `dist`          |
| Node.js          | 22.x            |

5. Chọn **Deploy**. Không cần thêm biến môi trường hoặc API key.

`vercel.json` và `package.json` đã khai báo cấu hình trên. Nếu bạn đưa cả thư mục `tien-trinh-tieng-viet` lên dưới một thư mục cha trong repository, hãy chọn `tien-trinh-tieng-viet` làm **Root Directory** thay cho `./`.

Không đưa `node_modules`, `dist`, `.vercel` hoặc thư mục nghiên cứu bên ngoài lên GitHub. Tệp `.gitignore` đã có quy tắc cho các thư mục được tạo khi chạy dự án.

Tài liệu chính thức: [Vite trên Vercel](https://vercel.com/docs/frameworks/frontend/vite), [kết nối GitHub](https://vercel.com/docs/git/vercel-for-github), [phiên bản Node.js](https://vercel.com/docs/functions/runtimes/node-js/node-js-versions).

## Cấu trúc mã nguồn

```text
src/
  main.jsx                 Điểm khởi chạy React
  App.jsx                  Sidebar, bộ lọc và điều hướng các phần
  components/              Biểu đồ, bảng yêu cầu, cửa sổ chi tiết
  pages/                   Phương pháp và nguồn tài liệu
  lib/analytics.js         Lọc dữ liệu và tính tỷ lệ
  data/analysis.json       Dữ liệu 205 mục và giải thích mã hóa
  content/reading-copy.js  Phần lời dẫn và nhận xét
  styles/                  Màu sắc và bố cục
public/                    Hai PDF nguồn và ghi chú phương pháp
tests/                     Kiểm tra các phép tổng hợp
```

## Phạm vi chức năng

Giữ sidebar, bộ lọc lớp/kỹ năng/chỉ báo, biểu đồ, bảng nhiệt, tìm kiếm và mở trang nguồn. Đã bỏ chức năng xuất CSV cùng mọi nút đọc/tải bài tiểu luận. Các tệp Word và bộ dữ liệu tải về không nằm trong thư mục public.

Điều hướng dùng dấu `#`, ví dụ `/#data`, nên không cần cấu hình chuyển mọi đường dẫn về `index.html`.

Dữ liệu mô tả yêu cầu trong chương trình 2018, không phải kết quả đánh giá học sinh. Mã P/A/T là quy ước nghiên cứu; các mục chưa đủ thông tin được để trống.
