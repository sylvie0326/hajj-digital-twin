import type { LucideIcon } from "lucide-react";

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
}

export function FeatureCard({
  icon: Icon,
  title,
  description,
}: FeatureCardProps) {
  return (
    <article className="rounded-lg border border-emerald-900/10 bg-white p-6 text-right shadow-sm shadow-slate-900/5 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-emerald-950/10">
      <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-lg bg-emerald-950 text-amber-300">
        <Icon aria-hidden className="h-6 w-6" />
      </div>
      <h3 className="text-xl font-bold text-slate-950">{title}</h3>
      <p className="mt-3 leading-8 text-slate-600">{description}</p>
    </article>
  );
}
