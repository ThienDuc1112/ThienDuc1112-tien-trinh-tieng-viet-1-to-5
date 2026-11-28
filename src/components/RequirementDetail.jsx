import React, { useEffect } from "react";
import { X, ExternalLink, ShieldCheck } from "lucide-react";
import { Code } from "./ui.jsx";
import { INDICATORS } from "../lib/analytics.js";

export default function Detail({ row: r, onClose }) {
  useEffect(() => {
    const before = document.activeElement;
    document.body.style.overflow = "hidden";
    const el = document.getElementById("close-detail");
    el?.focus();
    return () => {
      document.body.style.overflow = "";
      before?.focus();
    };
  }, []);
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <section
        className="detail"
        role="dialog"
        aria-modal="true"
        aria-labelledby="detail-title"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={(e) => {
          if (e.key === "Tab") {
            const els = e.currentTarget.querySelectorAll("button,a[href]");
            if (e.shiftKey && document.activeElement === els[0]) {
              e.preventDefault();
              els[els.length - 1].focus();
            } else if (
              !e.shiftKey &&
              document.activeElement === els[els.length - 1]
            ) {
              e.preventDefault();
              els[0].focus();
            }
          }
        }}
      >
        <div className="detail-top">
          <span className="eyebrow">NỘI DUNG VÀ TRANG NGUỒN</span>
          <button
            id="close-detail"
            className="icon-button"
            aria-label="Đóng chi tiết"
            onClick={onClose}
          >
            <X />
          </button>
        </div>
        <h2 id="detail-title">{r.id}</h2>
        <p className="detail-meta">
          Lớp {r.grade} · {r.skill} · {r.section}
        </p>
        <blockquote>{r.text}</blockquote>
        {r.context && (
          <p className="context">
            <b>Ngữ cảnh:</b> {r.context}
          </p>
        )}
        <h3>Vì sao yêu cầu được xếp ở mức này?</h3>
        {Object.entries(INDICATORS).map(([i, label]) => (
          <div className="code-explanation" key={i}>
            <Code value={r.codes[i]} />
            <div>
              <b>
                {i} · {label}
              </b>
              <p>{r.reasons[i]}</p>
            </div>
          </div>
        ))}
        <div className="detail-source">
          <ShieldCheck size={20} />
          <div>
            <b>Nguồn: Bộ GDĐT · Chương trình môn Ngữ văn 2018</b>
            <p>
              PDF trang {r.page}
              {r.pageEnd !== r.page ? `–${r.pageEnd}` : ""} · Trang in{" "}
              {r.printedPage} · {r.sourceId}
            </p>
            <a
              href={`/chuong-trinh-ngu-van-2018.pdf#page=${r.page}`}
              target="_blank"
              rel="noreferrer"
            >
              Mở trang nguồn
              <ExternalLink size={14} />
            </a>
          </div>
        </div>
        <p className="fine-print">
          Dấu “—” nghĩa là chưa xếp mức. Bạn có thể đọc lý do ở từng mục và đối
          chiếu lại với PDF. Việc xếp mức hiện có AI hỗ trợ, chưa được một người
          chấm độc lập xác nhận.
        </p>
      </section>
    </div>
  );
}
