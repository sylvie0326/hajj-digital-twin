import type { LucideIcon } from "lucide-react";
import type { KpiItem } from "@/types/dashboard";

const toneClasses: Record<KpiItem["tone"], string> = {
  green: "bg-emerald-50 text-emerald-700 ring-emerald-100",
  gold: "bg-amber-50 text-amber-700 ring-amber-100",
  orange: "bg-orange-50 text-orange-700 ring-orange-100",
  red: "bg-red-50 text-red-700 ring-red-100",
  blue: "bg-cyan-50 text-cyan-700 ring-cyan-100",
};

interface KpiCardProps extends KpiItem {
  icon: LucideIcon;
}

export function KpiCard({
  icon: Icon,
  label,
  value,
  helper,
  trend,
  tone,
}: KpiCardProps) {
  return (
    <article className="rounded-lg border border-slate-200 bg-white p-5 text-right shadow-sm shadow-slate-900/5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-slate-500">{label}</p>
          <strong className="mt-3 block text-3xl font-black text-slate-950">
            {value}
          </strong>
        </div>
        <div
          className={`flex h-11 w-11 items-center justify-center rounded-lg ring-1 ${toneClasses[tone]}`}
        >
          <Icon aria-hidden className="h-5 w-5" />
        </div>
      </div>
      <div className="mt-5 flex items-center justify-between gap-3 text-sm">
        <span className="text-slate-500">{helper}</span>
        <span
          className={`rounded-lg px-2.5 py-1 font-bold ring-1 ${toneClasses[tone]}`}
        >
          {trend}
        </span>
      </div>
    </article>
  );
}
