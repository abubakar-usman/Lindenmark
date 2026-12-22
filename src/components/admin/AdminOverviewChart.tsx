"use client";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

export function AdminOverviewChart({
  data,
}: {
  data: Array<{ label: string; count: number }>;
}) {
  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#EFECE6" />
          <XAxis dataKey="label" tick={{ fontSize: 11, fill: "#0D1B2A" }} />
          <YAxis allowDecimals={false} tick={{ fontSize: 11, fill: "#4A5565" }} />
          <Tooltip />
          <Bar dataKey="count" name="Records" fill="#1B4D4E" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
