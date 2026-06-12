import { Gauge, Navigation, Timer } from "lucide-react";
import type { Zone } from "@/types/dashboard";
import { riskBgMap, riskColorMap } from "@/lib/risk";

interface ZoneStatusCardProps {
  zone: Zone;
}

export function ZoneStatusCard({ zone }: ZoneStatusCardProps) {
  return (
    <article className="rounded-lg border border-slate-200 bg-white p-5 text-right shadow-sm shadow-slate-900/5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-xl font-black text-slate-950">{zone.name}</h3>
          <p className="mt-1 text-sm text-slate-500">{zone.helper}</p>
        </div>
        <span
          className={`rounded-lg px-3 py-1 text-sm font-bold ring-1 ${riskBgMap[zone.riskLevel]}`}
        >
          {zone.riskLevel}
        </span>
      </div>

      <div className="mt-5 space-y-4">
        <div>
          <div className="mb-2 flex items-center justify-between text-sm font-bold text-slate-600">
            <span>الكثافة الحالية</span>
            <span>{zone.density}%</span>
          </div>
          <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full transition-all duration-700"
              style={{
                width: `${zone.density}%`,
                backgroundColor: riskColorMap[zone.riskLevel],
              }}
            />
          </div>
        </div>

        <div className="grid gap-3 text-sm text-slate-600 sm:grid-cols-2">
          <span className="flex items-center gap-2">
            <Gauge aria-hidden className="h-4 w-4 text-emerald-700" />
            سرعة الحركة: {zone.movementSpeed.toFixed(1)} م/ث
          </span>
          <span className="flex items-center gap-2">
            <Navigation aria-hidden className="h-4 w-4 text-emerald-700" />
            المسار المقترح: {zone.suggestedRoute}
          </span>
          <span className="flex items-center gap-2 sm:col-span-2">
            <Timer aria-hidden className="h-4 w-4 text-emerald-700" />
            آخر تحديث: {zone.lastUpdated}
          </span>
        </div>
      </div>
    </article>
  );
}
