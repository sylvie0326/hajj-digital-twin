import type { RiskLevel } from "@/types/dashboard";

export const riskColorMap: Record<RiskLevel, string> = {
  طبيعي: "#0f9f6e",
  متوسط: "#d8a028",
  مرتفع: "#ea7a22",
  حرج: "#dc2626",
};

export const riskBgMap: Record<RiskLevel, string> = {
  طبيعي: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  متوسط: "bg-amber-50 text-amber-700 ring-amber-200",
  مرتفع: "bg-orange-50 text-orange-700 ring-orange-200",
  حرج: "bg-red-50 text-red-700 ring-red-200",
};

export function getRiskLevel(density: number): RiskLevel {
  if (density >= 90) {
    return "حرج";
  }

  if (density >= 75) {
    return "مرتفع";
  }

  if (density >= 55) {
    return "متوسط";
  }

  return "طبيعي";
}

export function clampDensity(value: number): number {
  return Math.max(18, Math.min(98, Math.round(value)));
}

export function formatArabicTime(date = new Date()): string {
  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");
  const seconds = String(date.getSeconds()).padStart(2, "0");
  return `${hours}:${minutes}:${seconds}`;
}
