import { AlertTriangle, Clock3, MapPin, ShieldAlert } from "lucide-react";
import type { Alert } from "@/types/dashboard";
import { riskBgMap } from "@/lib/risk";

interface AlertPanelProps {
  alerts: Alert[];
}

export function AlertPanel({ alerts }: AlertPanelProps) {
  return (
    <section className="rounded-lg border border-slate-200 bg-white p-5 text-right shadow-sm shadow-slate-900/5">
      <div className="mb-5 flex items-center justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-emerald-700">
            احتمالية التكدس
          </p>
          <h2 className="text-2xl font-black text-slate-950">
            التنبيهات التنبؤية
          </h2>
        </div>
        <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-red-50 text-red-600 ring-1 ring-red-100">
          <AlertTriangle aria-hidden className="h-5 w-5" />
        </div>
      </div>

      <div className="space-y-3">
        {alerts.map((alert) => (
          <article
            key={alert.id}
            className="rounded-lg border border-slate-200 bg-slate-50 p-4"
          >
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <span
                className={`rounded-lg px-3 py-1 text-xs font-bold ring-1 ${riskBgMap[alert.severity]}`}
              >
                مستوى الخطورة: {alert.severity}
              </span>
              <span className="flex items-center gap-1 text-sm font-bold text-slate-600">
                <Clock3 aria-hidden className="h-4 w-4 text-amber-600" />
                زمن التوقع: {alert.expectedIn}
              </span>
            </div>
            <p className="flex items-center gap-2 text-sm font-bold text-slate-700">
              <MapPin aria-hidden className="h-4 w-4 text-emerald-700" />
              الموقع: {alert.location}
            </p>
            <p className="mt-3 leading-7 text-slate-700">{alert.summary}</p>
            <p className="mt-3 flex gap-2 rounded-lg bg-white p-3 text-sm font-bold leading-7 text-emerald-800 ring-1 ring-emerald-100">
              <ShieldAlert
                aria-hidden
                className="mt-1 h-4 w-4 shrink-0 text-emerald-700"
              />
              <span>الإجراء الموصى به: {alert.recommendedAction}</span>
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
