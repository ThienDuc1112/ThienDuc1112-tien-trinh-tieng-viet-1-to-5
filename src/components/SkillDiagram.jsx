import React from "react";
export default function SkillDiagram() {
  return (
    <div className="skill-diagram">
      <svg
        viewBox="0 0 900 300"
        role="img"
        aria-labelledby="diagram-title diagram-desc"
      >
        <title id="diagram-title">Sơ đồ tương hỗ bốn kỹ năng</title>
        <desc id="diagram-desc">
          Đọc và Nghe cung cấp đầu vào cho Viết và Nói. Nói có thể chuyển thành
          Viết. Các kết nối có minh chứng cụ thể bên dưới.
        </desc>
        <defs>
          <marker
            id="direction"
            markerWidth="8"
            markerHeight="8"
            refX="6"
            refY="3"
            orient="auto"
          >
            <path d="M0,0 L0,6 L7,3 z" fill="#9eb9cf" />
          </marker>
        </defs>
        <g
          fill="none"
          stroke="#b6cbdc"
          strokeWidth="2"
          markerEnd="url(#direction)"
        >
          <path d="M290 75 L605 75" />
          <path d="M290 225 L605 225" />
          <path d="M675 186 L675 115" />
          <path d="M290 220 C450 220 450 80 605 80" />
        </g>
        <g
          fontFamily="'Be Vietnam Pro',Arial,sans-serif"
          fontSize="14"
          fill="#6b89a3"
        >
          <text x="382" y="54">
            Nội dung & cách diễn đạt
          </text>
          <text x="405" y="250">
            Lắng nghe & phản hồi
          </text>
          <text x="696" y="155">
            Nói thành câu viết
          </text>
        </g>
        <g fontFamily="'Be Vietnam Pro',Arial,sans-serif" textAnchor="middle">
          <rect
            x="90"
            y="32"
            width="200"
            height="84"
            rx="14"
            fill="#edf4fb"
            stroke="#cee0ef"
          />
          <text x="190" y="69" fill="#3679bd" fontSize="23" fontWeight="650">
            Đọc
          </text>
          <text x="190" y="94" fill="#7694ae" fontSize="13">
            Tiếp nhận văn bản
          </text>
          <rect
            x="90"
            y="183"
            width="200"
            height="84"
            rx="14"
            fill="#f2edf8"
            stroke="#e2d6ef"
          />
          <text x="190" y="220" fill="#9975b5" fontSize="23" fontWeight="650">
            Nghe
          </text>
          <text x="190" y="245" fill="#9785ac" fontSize="13">
            Chọn & hiểu thông tin
          </text>
          <rect
            x="610"
            y="32"
            width="200"
            height="84"
            rx="14"
            fill="#edf8f5"
            stroke="#cce9df"
          />
          <text x="710" y="69" fill="#159b88" fontSize="23" fontWeight="650">
            Viết
          </text>
          <text x="710" y="94" fill="#739e91" fontSize="13">
            Tổ chức & tạo sản phẩm
          </text>
          <rect
            x="610"
            y="183"
            width="200"
            height="84"
            rx="14"
            fill="#fff7e9"
            stroke="#eedec0"
          />
          <text x="710" y="220" fill="#cf973c" fontSize="23" fontWeight="650">
            Nói
          </text>
          <text x="710" y="245" fill="#ac9672" fontSize="13">
            Trình bày & trao đổi
          </text>
        </g>
      </svg>
      <p>
        Sơ đồ diễn giải các kết nối sư phạm · Xem cặp YCCĐ làm minh chứng bên
        dưới.
      </p>
    </div>
  );
}
