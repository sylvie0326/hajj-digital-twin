import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { Zone } from "@/types/dashboard";
import { riskColorMap } from "@/lib/risk";

interface LocationBarChartProps {
  zones: Zone[];
}

export function LocationBarChart({ zones }: LocationBarChartProps) {
  const data = zones
    .filter((zone) => !zone.isRoute)
    .map((zone) => ({
      location: zone.name,
      density: zone.density,
      riskLevel: zone.riskLevel,
    }));

  return (
    <section className="rounded-lg border border-slate-200 bg-white p-5 text-right shadow-sm shadow-slate-900/5">
      <div className="mb-4">
        <p className="text-sm font-medium text-emerald-700">الموقع والكثافة</p>
        <h2 className="text-xl font-black text-slate-950">
          الكثافة حسب الموقع
        </h2>
      </div>
      <div className="h-72" dir="ltr">
        <ResponsiveContainer width="100%" height="100%" minWidth={1} minHeight={1}>
          <BarChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis
              dataKey="location"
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
              labelFormatter={(label) => `الموقع: ${label}`}
              formatter={(value) => [`${value}%`, "الكثافة"]}
            />
            <Bar dataKey="density" name="الكثافة" radius={[6, 6, 0, 0]}>
              {data.map((entry) => (
                <Cell key={entry.location} fill={riskColorMap[entry.riskLevel]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}
