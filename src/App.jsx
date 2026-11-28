import React, { useState, useMemo, useEffect } from "react";
import data from "./data/analysis.json";
import {
  SKILLS,
  COLORS,
  INDICATORS,
  filterRows,
  summarize,
  distribution,
  trend,
} from "./lib/analytics.js";
import { ESSAY_TITLE, skillReadings } from "./content/reading-copy.js";
import { Select, Panel, Kpi } from "./components/ui.jsx";
import {
  TrendChart,
  DistributionChart,
  Heatmap,
} from "./components/Charts.jsx";
import DataTable from "./components/RequirementsTable.jsx";
import Detail from "./components/RequirementDetail.jsx";
import SkillDiagram from "./components/SkillDiagram.jsx";
import ProgressionMap from "./components/ProgressionMap.jsx";
import VerificationPage from "./pages/VerificationPage.jsx";
import MethodView from "./pages/MethodPage.jsx";
import SourcesView from "./pages/SourcesPage.jsx";
import {
  BookOpen,
  LayoutDashboard,
  TrendingUp,
  Table2,
  FileText,
  Database,
  X,
  SlidersHorizontal,
  RotateCcw,
  Menu,
  Info,
  ExternalLink,
  ShieldCheck,
  Headphones,
  PenLine,
  Mic,
  Layers3,
  CircleHelp,
  ClipboardList,
} from "lucide-react";

const NAV = [
  ["overview", "Tổng quan", LayoutDashboard],
  ["progression", "Bốn kỹ năng", TrendingUp],
  ["data", "Tra cứu yêu cầu", Table2],
  ["verification", "Kiểm chứng dữ liệu", ShieldCheck],
  ["method", "Mô tả sản phẩm", ClipboardList],
  ["sources", "Nguồn tài liệu", Database],
];
const ICONS = { Đọc: BookOpen, Viết: PenLine, Nói: Mic, Nghe: Headphones };
const number = (n) => new Intl.NumberFormat("vi-VN").format(n);

export default function App() {
  const [tab, setTab] = useState(location.hash.slice(1) || "overview");
  const [grade, setGrade] = useState("all"),
    [skill, setSkill] = useState("all"),
    [indicator, setIndicator] = useState("T"),
    [query, setQuery] = useState(""),
    [status, setStatus] = useState("all");
  const [selected, setSelected] = useState(null),
    [menu, setMenu] = useState(false),
    [page, setPage] = useState(1),
    [help, setHelp] = useState(false);
  const rows = useMemo(
    () => filterRows(data.rows, { grade, skill, query, status }),
    [grade, skill, query, status],
  );
  const summary = summarize(rows, indicator);
  const d = distribution(rows, indicator),
    lines = trend(rows, indicator);
  const pages = Math.max(1, Math.ceil(rows.length / 12));
  useEffect(() => setPage(1), [grade, skill, query, status]);
  useEffect(() => {
    const f = () =>
      setTab(
        NAV.some((n) => n[0] === location.hash.slice(1))
          ? location.hash.slice(1)
          : "overview",
      );
    window.addEventListener("hashchange", f);
    return () => window.removeEventListener("hashchange", f);
  }, []);
  useEffect(() => {
    const esc = (e) => {
      if (e.key === "Escape") {
        setSelected(null);
        setHelp(false);
        setMenu(false);
      }
    };
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, []);
  function go(t) {
    setTab(t);
    location.hash = t;
    setMenu(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  function reset() {
    setGrade("all");
    setSkill("all");
    setIndicator("T");
    setQuery("");
    setStatus("all");
  }
  const title =
    {
      overview: ESSAY_TITLE,
      progression: "Tiến trình bốn kỹ năng",
      data: "Tra cứu yêu cầu cần đạt",
      verification: "Kiểm chứng dữ liệu",
      method: "Mô tả sản phẩm",
      sources: "Nguồn tài liệu",
    }[tab] || "Tổng quan tiến trình";
  const filtered =
    grade !== "all" || skill !== "all" || query || status !== "all";
  return (
    <div className="app">
      <aside
        className={`study-sidebar ${menu ? "open" : ""}`}
        aria-label="Thanh điều hướng"
      >
        <div className="sidebar-top">
          <a
            href="#overview"
            className="sidebar-brand"
            onClick={() => go("overview")}
          >
            <span>
              <BookOpen size={26} />
            </span>
            <div>
              Tiến trình Tiếng Việt<small>ĐỌC · VIẾT · NÓI · NGHE</small>
            </div>
          </a>
          <button
            className="icon-button sidebar-close"
            aria-label="Đóng thanh bên"
            onClick={() => setMenu(false)}
          >
            <X size={21} />
          </button>
        </div>
        <div className="sidebar-caption">NỘI DUNG BÀI LÀM</div>
        <nav aria-label="Điều hướng chính">
          {NAV.map(([key, label, Icon]) => (
            <a
              key={key}
              href={`#${key}`}
              onClick={() => go(key)}
              className={tab === key ? "nav-item active" : "nav-item"}
              aria-current={tab === key ? "page" : undefined}
            >
              <Icon size={19} />
              <span>{label}</span>
            </a>
          ))}
        </nav>
        <div className="sidebar-bottom-note">
          <span className="sidebar-bookmark">1–5</span>
          <div>
            <b>Chương trình GDPT 2018</b>
            <small>Phạm vi: cấp tiểu học</small>
          </div>
        </div>
      </aside>
      {menu && (
        <button
          className="sidebar-scrim"
          aria-label="Đóng điều hướng"
          onClick={() => setMenu(false)}
        />
      )}
      <div className="main-shell">
        <header className="site-header">
          <div className="workspace-heading">
            <button
              className="icon-button sidebar-toggle"
              aria-label="Mở điều hướng"
              aria-expanded={menu}
              onClick={() => setMenu(!menu)}
            >
              <Menu size={23} />
            </button>
            <span>Phân tích chương trình</span>
            <span className="workspace-divider">/</span>
            <b>Đề 14</b>
          </div>
          <div className="header-utilities">
            <button
              className="icon-button"
              aria-label="Thông tin về dữ liệu"
              onClick={() => setHelp(!help)}
            >
              <CircleHelp size={21} />
            </button>
          </div>
          {help && (
            <div className="help-pop">
              <b>Cách đọc thông tin trên trang</b>
              <p>
                Mỗi mục trong bảng đều có trang nguồn để đối chiếu. Các biểu đồ
                mô tả yêu cầu của chương trình, chưa phải kết quả đánh giá học
                sinh.
              </p>
              <button
                onClick={() => {
                  setHelp(false);
                  go("method");
                }}
              >
                Xem cách thực hiện
              </button>
            </div>
          )}
        </header>
        <main>
          <div className="page-header">
            <div className="hero-copy">
              <div className="eyebrow">CHƯƠNG TRÌNH GDPT 2018 · LỚP 1–5</div>
              <h1>{title}</h1>
              <p>
                {tab === "method" ? (
                  <>Website dùng để làm gì, có những chức năng nào và được xây dựng ra sao?</>
                ) : tab === "verification" ? (
                  <>Dữ liệu đã được đối chiếu đến đâu? Xem số mục có căn cứ, các tình huống dễ nhầm và phần còn cần người chấm độc lập.</>
                ) : (
                  <>Đối chiếu yêu cầu đọc, viết, nói và nghe từ lớp 1 đến lớp 5.<br />Chọn một lớp hoặc kỹ năng để xem sự thay đổi và đọc lại văn bản nguồn.</>
                )}
              </p>
            </div>
          </div>
          {["overview", "progression", "data", "verification"].includes(tab) && (
            <>
              <div className="filters">
                <div className="filter-title">
                  <SlidersHorizontal size={18} />
                  <b>Bộ lọc</b>
                </div>
                <Select label="Khối lớp" value={grade} onChange={setGrade}>
                  <option value="all">Tất cả các lớp</option>
                  {[1, 2, 3, 4, 5].map((g) => (
                    <option key={g} value={g}>
                      Lớp {g}
                    </option>
                  ))}
                </Select>
                <Select label="Kỹ năng" value={skill} onChange={setSkill}>
                  <option value="all">Tất cả kỹ năng</option>
                  {SKILLS.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </Select>
                {tab !== "verification" && <Select
                  label="Chỉ báo phân tích"
                  value={indicator}
                  onChange={setIndicator}
                >
                  {Object.entries(INDICATORS).map(([k, v]) => (
                    <option value={k} key={k}>
                      {v}
                    </option>
                  ))}
                </Select>}
                <button className="reset-button" onClick={reset}>
                  <RotateCcw size={15} />
                  Đặt lại
                </button>
              </div>
              {tab !== "verification" && <div className="indicator-context">
                <b>{indicator} · {INDICATORS[indicator]}</b>
                <p>{data.codebook[indicator].description}</p>
                <span>{summary.valid}/{summary.total} mục đủ căn cứ xếp mức · Tỷ lệ mức 3–4 tính trên {summary.valid} mục này. {summary.valid === 0 ? "Chưa có mẫu số để tính tỷ lệ." : "Mục chưa xếp mức không được tính là mức 0."}</span>
              </div>}
              <div className="scope-line">
                <span>
                  <span className="scope-dot" />
                  {filtered
                    ? "Đang xem dữ liệu đã lọc"
                    : "Đang xem toàn bộ dữ liệu"}{" "}
                  <b>· {number(rows.length)} đơn vị</b>
                </span>
                <span>Văn bản gốc 2018 · Dữ liệu chương trình</span>
              </div>
            </>
          )}
          {tab === "overview" && (
            <>
              <div className="overview-lead">
                <Panel
                  className="matrix-panel"
                  title="Yêu cầu thay đổi theo lớp"
                  description={`${INDICATORS[indicator]} · Tỷ lệ mức 3–4 trong các mục đã xếp mức`}
                  extra={
                    <span className="small-chip">Chọn ô để đọc yêu cầu</span>
                  }
                >
                  <Heatmap
                    rows={rows}
                    indicator={indicator}
                    onCell={(g, s) => {
                      setGrade(String(g));
                      setSkill(s);
                      go("data");
                    }}
                  />
                </Panel>
                <section className="metric-stack">
                  <div className="metric-heading">
                    <Layers3 size={18} />
                    <h2>Thông tin đang xem</h2>
                  </div>
                  <div className="kpis">
                    <Kpi
                      icon={FileText}
                      color="purple"
                      label="Mục yêu cầu"
                      value={number(rows.length)}
                      hint="Có nguyên văn và trang nguồn"
                    />
                    <Kpi
                      icon={Layers3}
                      color="teal"
                      label="Khối lớp"
                      value={new Set(rows.map((r) => r.grade)).size}
                      hint="Theo bộ lọc hiện tại"
                    />
                    <Kpi
                      icon={BookOpen}
                      color="amber"
                      label="Kỹ năng"
                      value={new Set(rows.map((r) => r.skill)).size}
                      hint="Theo kỹ năng chính của nhiệm vụ"
                    />
                    <Kpi
                      icon={ShieldCheck}
                      color="blue"
                      label="Đủ thông tin để xếp mức"
                      value={`${summary.coverage}%`}
                      hint={`${summary.valid}/${summary.total} đơn vị · ${indicator}`}
                    />
                  </div>
                  <p className="metric-note">
                    Mục chưa đủ thông tin được để trống, không tính là mức 0.
                  </p>
                </section>
              </div>
              <div className="analysis-grid">
                <Panel
                  title="So sánh qua năm lớp"
                  description={`Tỷ lệ mức 3–4 · ${INDICATORS[indicator]}`}
                >
                  <TrendChart rows={rows} lines={lines} />
                  <div className="chart-note">
                    <Info size={15} />
                    Mỗi đường biểu diễn một kỹ năng. Chỗ không có điểm là chưa
                    đủ thông tin để tính.
                  </div>
                </Panel>
                <Panel
                  title="Tỷ lệ từng mức ở mỗi lớp"
                  description={`${INDICATORS[indicator]} · Tỷ lệ trong từng lớp`}
                >
                  <DistributionChart rows={rows} chartData={d} />
                  <div className="chart-note">
                    Mức 1–4 dùng để phân tích yêu cầu, không phải điểm của học
                    sinh.
                  </div>
                </Panel>
              </div>
              <section className="reading-ribbon">
                <span className="ribbon-icon">
                  <BookOpen size={25} />
                </span>
                <div>
                  <span className="eyebrow">ĐỌC BẢNG NHIỆT ĐÚNG CÁCH</span>
                  <h2>Cần đọc cả con số và nhiệm vụ.</h2>
                  <p>
                    Một tỷ lệ thấp hơn chưa đủ để kết luận yêu cầu giảm. Hãy xem
                    học sinh cần làm gì, có gợi ý hay không và văn bản có đặc
                    điểm gì.
                  </p>
                </div>
                <button
                  className="button secondary"
                  onClick={() => go("progression")}
                >
                  Xem từng kỹ năng
                </button>
              </section>
              <div className="integrity-note">
                <ShieldCheck size={19} />
                <p>
                  <b>Đọc cùng văn bản gốc.</b> Bảng dữ liệu dẫn tới từng trang
                  trong chương trình. Phần xếp mức có AI hỗ trợ và còn cần người
                  nghiên cứu kiểm tra lại.
                </p>
                <button onClick={() => go("sources")}>
                  Xem tài liệu nguồn
                </button>
              </div>
              <DataTable
                compact
                rows={rows.slice(0, 5)}
                onSelect={setSelected}
                query={query}
                setQuery={setQuery}
                extra={
                  <button className="text-button" onClick={() => go("data")}>
                    Xem tất cả yêu cầu
                    <ExternalLink size={16} />
                  </button>
                }
              />
            </>
          )}
          {tab === "progression" && (
            <>
              <ProgressionMap allRows={data.rows} grade={grade} skill={skill} onSelect={setSelected} />
              <Panel
                title="So sánh yêu cầu theo từng lớp"
                description="Mỗi ô cho biết tỷ lệ mức 3–4; chọn ô để mở các yêu cầu có nguồn."
              >
                <Heatmap
                  rows={rows}
                  indicator={indicator}
                  onCell={(g, s) => {
                    setGrade(String(g));
                    setSkill(s);
                    go("data");
                  }}
                />
              </Panel>
              <div className="skill-cards">
                {SKILLS.filter((s) => skill === "all" || skill === s).map(
                  (s) => {
                    const Icon = ICONS[s];
                    return (
                      <Panel
                        key={s}
                        title={s}
                        extra={<Icon color={COLORS[s]} size={23} />}
                      >
                        <div className="skill-summary">
                          {data.findings
                            .filter((f) => f.skill === s)
                            .map((f) => (
                              <div key={f.title}>
                                <h3>{skillReadings[s].title}</h3>
                                <p>{skillReadings[s].text}</p>
                                <div className="evidence-links">
                                  {f.ids.map((id) => (
                                    <button
                                      key={id}
                                      onClick={() =>
                                        setSelected(
                                          data.rows.find((r) => r.id === id),
                                        )
                                      }
                                    >
                                      {id}
                                      <ExternalLink size={12} />
                                    </button>
                                  ))}
                                </div>
                              </div>
                            ))}
                        </div>
                      </Panel>
                    );
                  },
                )}
              </div>
              <Panel
                title="Sự tương hỗ giữa các kỹ năng"
                description="Các ví dụ dưới đây cho thấy một nhiệm vụ có thể kết hợp nhiều kỹ năng."
              >
                <SkillDiagram />
                <div className="connections">
                  {data.connections.map((c) => (
                    <div className="connection" key={c.title}>
                      <div className="connection-label">
                        {c.from}
                        <span>+</span>
                        {c.to}
                      </div>
                      <h3>{c.title}</h3>
                      <p>{c.text}</p>
                      <span className="small-chip">{c.type}</span>
                      <div className="evidence-links">
                        {c.ids.map((id) => (
                          <button
                            key={id}
                            onClick={() =>
                              setSelected(data.rows.find((r) => r.id === id))
                            }
                          >
                            {id}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </Panel>
            </>
          )}
          {tab === "data" && (
            <>
              <div className="data-toolbar">
                <span>
                  <b>{rows.length}</b> đơn vị phù hợp
                </span>
                <Select
                  label="Tình trạng mã hóa"
                  value={status}
                  onChange={setStatus}
                >
                  <option value="all">Tất cả đơn vị</option>
                  <option value="valid">Đã xếp mức ở ít nhất một mặt</option>
                  <option value="missing">Chưa xếp mức ở cả ba mặt</option>
                </Select>
              </div>
              <DataTable
                rows={rows.slice(
                  (Math.min(page, pages) - 1) * 12,
                  Math.min(page, pages) * 12,
                )}
                onSelect={setSelected}
                query={query}
                setQuery={setQuery}
              />
              <div className="pagination">
                <span>
                  Trang {Math.min(page, pages)} / {pages} · {rows.length} đơn vị
                </span>
                <div>
                  <button
                    disabled={page <= 1}
                    onClick={() => setPage((p) => p - 1)}
                  >
                    Trước
                  </button>
                  <button
                    disabled={page >= pages}
                    onClick={() => setPage((p) => p + 1)}
                  >
                    Sau
                  </button>
                </div>
              </div>
              <div className="integrity-note">
                <Info size={18} />
                <p>
                  Chọn một dòng để đọc đầy đủ yêu cầu, xem cách xếp mức và mở
                  trang nguồn.
                </p>
              </div>
            </>
          )}
          {tab === "method" && <MethodView />}
          {tab === "verification" && <VerificationPage rows={rows} onSelect={setSelected} />}
          {tab === "sources" && <SourcesView />}
          <footer>
            <span>TIẾN TRÌNH TIẾNG VIỆT</span>
            <span>Đề 14 · Chương trình GDPT 2018 · Phân tích có nguồn</span>
            <button onClick={() => go("sources")}>Nguồn tài liệu</button>
          </footer>
        </main>
      </div>
      {selected && <Detail row={selected} onClose={() => setSelected(null)} />}
    </div>
  );
}
