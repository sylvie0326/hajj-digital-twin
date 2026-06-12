import { Brain, CheckCircle2, Sparkles } from "lucide-react";
import type { Recommendation } from "@/types/dashboard";

interface RecommendationPanelProps {
  recommendations: Recommendation[];
  onApply: (recommendation: Recommendation) => void;
}

export function RecommendationPanel({
  recommendations,
  onApply,
}: RecommendationPanelProps) {
  return (
    <section className="rounded-lg border border-slate-200 bg-white p-5 text-right shadow-sm shadow-slate-900/5">
      <div className="mb-5 flex items-center justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-emerald-700">
            دعم القرار قبل الخطر
          </p>
          <h2 className="text-2xl font-black text-slate-950">
            التوصيات الذكية
          </h2>
        </div>
        <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-emerald-950 text-amber-300">
          <Brain aria-hidden className="h-5 w-5" />
        </div>
      </div>

      <div className="space-y-3">
        {recommendations.map((recommendation) => (
          <article
            key={recommendation.id}
            className="rounded-lg border border-emerald-900/10 bg-gradient-to-l from-emerald-50 to-white p-4"
          >
            <div className="flex items-start gap-3">
              <Sparkles
                aria-hidden
                className="mt-1 h-5 w-5 shrink-0 text-amber-600"
              />
              <div className="min-w-0 flex-1">
                <p className="font-bold leading-7 text-slate-950">
                  الإجراء المقترح: {recommendation.action}
                </p>
                <div className="mt-3 grid gap-2 text-sm text-slate-600 sm:grid-cols-2">
                  <span>مستوى الثقة: {recommendation.confidence}%</span>
                  <span>التأثير المتوقع: {recommendation.expectedImpact}</span>
                </div>
                <button
                  type="button"
                  onClick={() => onApply(recommendation)}
                  className="mt-4 inline-flex h-9 items-center justify-center gap-2 rounded-lg bg-emerald-700 px-4 text-sm font-bold text-white transition hover:bg-emerald-600"
                >
                  <CheckCircle2 aria-hidden className="h-4 w-4" />
                  <span>تطبيق التوصية</span>
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
