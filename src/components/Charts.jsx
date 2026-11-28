import React from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  LineChart,
  Line,
} from "recharts";
import { SKILLS, COLORS, summarize } from "../lib/analytics.js";
import { Empty } from "./ui.jsx";
const levels = ["#e8f0f8", "#b4cbe3", "#7099c2", "#34597f"];

export function TrendChart({ rows, lines }) {
  return !rows.length ? (
    <Empty />
  ) : (
    <div className="chart-box">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart
          data={lines}
          margin={{ top: 18, right: 18, left: 0, bottom: 4 }}
        >
          <CartesianGrid
            strokeDasharray="3 5"
            vertical={false}
            stroke="#e8edf3"
          />
          <XAxis
            dataKey="grade"
            interval={0}
            tick={{ fontSize: 12 }}
            axisLine={false}
            tickLine={false}
            tickMargin={12}
          />
          <YAxis
            width={48}
            domain={[0, 100]}
            ticks={[0, 25, 50, 75, 100]}
            allowDataOverflow
            tickFormatter={(v) => `${Math.round(v)}%`}
            axisLine={false}
            tickLine={false}
            fontSize={12}
          />
          <Tooltip
            formatter={(v, name) => [`${v}%`, name]}
            contentStyle={{ borderRadius: 12, borderColor: "#e4eaf0" }}
          />
          <Legend
            formatter={(value) => (
              <span style={{ color: "#60788e" }}>{value}</span>
            )}
            iconType="circle"
            iconSize={8}
            wrapperStyle={{ paddingTop: 16 }}
          />
          {SKILLS.map((s) => (
            <Line
              isAnimationActive={false}
              key={s}
              name={s}
              dataKey={s}
              type="linear"
              stroke={COLORS[s]}
              strokeWidth={2.5}
              dot={{ r: 4, strokeWidth: 2, fill: "white" }}
              activeDot={{ r: 6 }}
              connectNulls={false}
            />
          ))}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export function DistributionChart({ rows, chartData }) {
  return !rows.length ? (
    <Empty />
  ) : (
    <div className="chart-box">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={chartData}
          margin={{ top: 18, right: 8, left: 0, bottom: 4 }}
        >
          <CartesianGrid
            strokeDasharray="3 5"
            vertical={false}
            stroke="#e8edf3"
          />
          <XAxis
            dataKey="grade"
            interval={0}
            tick={{ fontSize: 12 }}
            axisLine={false}
            tickLine={false}
            tickMargin={12}
          />
          <YAxis
            width={48}
            domain={[0, 100]}
            ticks={[0, 25, 50, 75, 100]}
            allowDataOverflow
            tickFormatter={(v) => `${Math.round(v)}%`}
            axisLine={false}
            tickLine={false}
            fontSize={12}
          />
          <Tooltip
            formatter={(v, name) => [`${v}%`, name]}
            labelFormatter={(label, payload) =>
              `${label} · ${payload?.[0]?.payload?.valid ?? 0} mã hợp lệ`
            }
          />
          <Legend
            formatter={(value) => (
              <span style={{ color: "#60788e" }}>{value}</span>
            )}
            iconType="square"
            iconSize={8}
            wrapperStyle={{ paddingTop: 16 }}
          />
          {[1, 2, 3, 4].map((level, i) => (
            <Bar
              isAnimationActive={false}
              key={level}
              dataKey={`Mức ${level}`}
              stackId="levels"
              fill={levels[i]}
              maxBarSize={34}
            />
          ))}
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function Heatmap({ rows, indicator, onCell }) {
  return (
    <div className="heatmap-wrap">
      <table className="heatmap">
        <thead>
          <tr>
            <th>Kỹ năng</th>
            {[1, 2, 3, 4, 5].map((g) => (
              <th key={g}>Lớp {g}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {SKILLS.map((s) => (
            <tr key={s}>
              <th>
                <span className="skill-dot" style={{ background: COLORS[s] }} />
                {s}
              </th>
              {[1, 2, 3, 4, 5].map((g) => {
                const st = summarize(
                  rows.filter((r) => r.grade === g && r.skill === s),
                  indicator,
                );
                const intensity = 0.06 + ((st.pct ?? 0) / 100) * 0.94;
                const rgb = COLORS[s].match(/[a-f\d]{2}/gi).map((channel) =>
                  Math.round(255 + (parseInt(channel, 16) - 255) * intensity),
                );
                const luminance = rgb.reduce((sum, channel, i) => {
                  const value = channel / 255;
                  const linear = value <= 0.04045
                    ? value / 12.92
                    : ((value + 0.055) / 1.055) ** 2.4;
                  return sum + linear * [0.2126, 0.7152, 0.0722][i];
                }, 0);
                return (
                  <td key={g}>
                    <button
                      title={`${s} lớp ${g}: ${st.high}/${st.valid} mã mức 3–4; ${st.total - st.valid} chưa đủ căn cứ. Xem các YCCĐ.`}
                      className={
                        st.pct === null ? "heat-cell missing" : "heat-cell"
                      }
                      style={
                        st.pct === null
                          ? {}
                          : {
                              background: `rgb(${rgb.join(", ")})`,
                              color: luminance < 0.179 ? "#fff" : "#172b42",
                            }
                      }
                      onClick={() => onCell(g, s)}
                      disabled={!st.total}
                    >
                      <b>{st.pct === null ? "—" : `${st.pct}%`}</b>
                      <small>
                        {st.valid
                          ? `${st.high}/${st.valid} đơn vị`
                          : "Chưa đủ thông tin"}
                      </small>
                    </button>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
      <div className="heat-legend">
        <span>Tỷ lệ mức 3–4 · Nhạt (0%) → đậm (100%)</span>
        {SKILLS.map((skill) => (
          <span key={skill} style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
            <i style={{ background: `linear-gradient(90deg, ${COLORS[skill]}0f, ${COLORS[skill]})`, width: 38 }} />
            {skill}
          </span>
        ))}
        <span className="missing-key" />
        Chưa đủ căn cứ
      </div>
    </div>
  );
}
