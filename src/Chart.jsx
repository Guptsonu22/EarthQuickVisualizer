import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function MagnitudeChart({ features }) {
  if (!features.length) return <p style={{ textAlign: "center" }}>No data to display</p>;

  const bins = [0, 1, 2, 3, 4, 5, 6];
  const data = bins.map((b) => ({
    range: `${b}-${b + 1}`,
    count: features.filter(
      (f) =>
        f.properties.mag >= b &&
        f.properties.mag < b + 1
    ).length,
  }));

  return (
    <div className="chart-container">
      <h3>📊 Magnitude Distribution</h3>
      <ResponsiveContainer width="100%" height={250}>
        <BarChart data={data}>
          <XAxis dataKey="range" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="count" fill="#3b82f6" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
