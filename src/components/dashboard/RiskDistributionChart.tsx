import {
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import type { RiskDistributionPoint } from "@/types/dashboard";

interface RiskDistributionChartProps {
  data: RiskDistributionPoint[];
}

export function RiskDistributionChart({ data }: RiskDistributionChartProps) {
  return (
    <section className="rounded-lg border border-slate-200 bg-white p-5 text-right shadow-sm shadow-slate-900/5">
      <div className="mb-4">
        <p className="text-sm font-medium text-emerald-700">
          مستوى الخطورة
        </p>
        <h2 className="text-xl font-black text-slate-950">
          توزيع مستويات الخطورة
        </h2>
      </div>
      <div className="grid items-center gap-5 md:grid-cols-[1fr_0.8fr]">
        <div className="h-72" dir="ltr">
          <ResponsiveContainer width="100%" height="100%" minWidth={1} minHeight={1}>
            <PieChart>
              <Pie
                data={data}
                dataKey="value"
                nameKey="name"
                innerRadius={68}
                outerRadius={104}
                paddingAngle={4}
                stroke="#ffffff"
                strokeWidth={3}
              >
                {data.map((entry) => (
                  <Cell key={entry.name} fill={entry.fill} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  borderRadius: 8,
                  border: "1px solid #dbe3ea",
                  direction: "rtl",
                  textAlign: "right",
                }}
                formatter={(value) => [`${value}`, "عدد المناطق"]}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="space-y-3">
          {data.map((entry) => (
            <div
              key={entry.name}
              className="flex items-center justify-between rounded-lg bg-slate-50 px-4 py-3"
            >
              <span className="flex items-center gap-2 font-bold text-slate-700">
                <span
                  className="h-3 w-3 rounded-full"
                  style={{ backgroundColor: entry.fill }}
                />
                {entry.name}
              </span>
              <span className="font-black text-slate-950">{entry.value}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
