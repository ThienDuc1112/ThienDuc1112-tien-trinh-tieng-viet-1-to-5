import React from "react";
import { Search, ChevronDown } from "lucide-react";

export function Select({ label, value, onChange, children }) {
  return (
    <label className="select-field">
      <span>{label}</span>
      <div className="select-wrap">
        <select
          aria-label={label}
          value={value}
          onChange={(e) => onChange(e.target.value)}
        >
          {children}
        </select>
        <ChevronDown size={15} />
      </div>
    </label>
  );
}

export function Panel({ title, description, children, className = "", extra }) {
  return (
    <section className={`panel ${className}`}>
      <div className="panel-head">
        <div>
          <h2>{title}</h2>
          {description && <p>{description}</p>}
        </div>
        {extra}
      </div>
      {children}
    </section>
  );
}

export function Empty({ children = "Không có dữ liệu phù hợp với bộ lọc." }) {
  return (
    <div className="empty">
      <Search size={25} />
      <p>{children}</p>
    </div>
  );
}

export function Code({ value }) {
  return (
    <span className={`code-badge level-${value ?? "none"}`}>
      {value === null ? "—" : value}
    </span>
  );
}

export function Kpi({ icon: Icon, color, label, value, hint }) {
  return (
    <div className={`kpi ${color}`}>
      <div className="kpi-top">
        <span>{label}</span>
        <span className="kpi-icon">
          <Icon size={19} />
        </span>
      </div>
      <strong>{value}</strong>
      <p>{hint}</p>
    </div>
  );
}
