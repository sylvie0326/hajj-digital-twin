import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { HistoricalDensityPoint } from "@/types/dashboard";

interface DensityLineChartProps {
  data: HistoricalDensityPoint[];
}

export function DensityLineChart({ data }: DensityLineChartProps) {
  return (
    <section className="rounded-lg border border-slate-200 bg-white p-5 text-right shadow-sm shadow-slate-900/5">
      <div className="mb-4">
        <p className="text-sm font-medium text-emerald-700">الوقت والكثافة</p>
        <h2 className="text-xl font-black text-slate-950">
          تغير كثافة الحشود عبر الوقت
        </h2>
      </div>
      <div className="h-72" dir="ltr">
        <ResponsiveContainer width="100%" height="100%" minWidth={1} minHeight={1}>
          <LineChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis
              dataKey="time"
              tick={{ fill: "#475569", fontSize: 12 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fill: "#475569", fontSize: 12 }}
              axisLine={false}
              tickLine={false}
              unit="%"
            />
            <Tooltip
              contentStyle={{
                borderRadius: 8,
                border: "1px solid #dbe3ea",
                direction: "rtl",
                textAlign: "right",
              }}
              labelFormatter={(label) => `الوقت: ${label}`}
              formatter={(value, name) => [
                `${value}%`,
                String(name),
              ]}
            />
            <Line
              type="monotone"
              dataKey="density"
              name="القيمة الفعلية"
              stroke="#047857"
              strokeWidth={3}
              dot={{ r: 4, fill: "#047857" }}
            />
            <Line
              type="monotone"
              dataKey="predicted"
              name="التوقع"
              stroke="#d8a028"
              strokeWidth={3}
              strokeDasharray="6 6"
              dot={{ r: 3, fill: "#d8a028" }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}
