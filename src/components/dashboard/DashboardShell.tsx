"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import dynamic from "next/dynamic";
import {
  Activity,
  AlertTriangle,
  Brain,
  Gauge,
  Pause,
  Play,
  RotateCcw,
  ShieldCheck,
  Users,
} from "lucide-react";
import { AlertPanel } from "@/components/dashboard/AlertPanel";
import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { DigitalTwinMap } from "@/components/dashboard/DigitalTwinMap";
import { KpiCard } from "@/components/dashboard/KpiCard";
import { RecommendationPanel } from "@/components/dashboard/RecommendationPanel";
import { ZoneStatusCard } from "@/components/dashboard/ZoneStatusCard";
import {
  initialCrowdRoutes,
  initialHistoricalDensity,
  initialRecommendations,
  initialZones,
} from "@/data/mock-data";
import { clampDensity, formatArabicTime, getRiskLevel, riskColorMap } from "@/lib/risk";
import type {
  Alert,
  HistoricalDensityPoint,
  KpiItem,
  Recommendation,
  RiskDistributionPoint,
  RiskLevel,
  Zone,
} from "@/types/dashboard";

const levels: RiskLevel[] = ["طبيعي", "متوسط", "مرتفع", "حرج"];

function ChartPlaceholder() {
  return (
    <section className="rounded-lg border border-slate-200 bg-white p-5 text-right shadow-sm shadow-slate-900/5">
      <div className="flex h-72 items-center justify-center rounded-lg bg-slate-50 text-sm font-bold text-slate-500">
        جاري تجهيز المخطط
      </div>
    </section>
  );
}

interface SimulationControlCardProps {
  isRunning: boolean;
  appliedRecommendation: boolean;
  jamaratDensity: number;
  routeBDensity: number;
  activeAlerts: number;
  onStart: () => void;
  onStop: () => void;
  onReset: () => void;
}

function SimulationControlCard({
  isRunning,
  appliedRecommendation,
  jamaratDensity,
  routeBDensity,
  activeAlerts,
  onStart,
  onStop,
  onReset,
}: SimulationControlCardProps) {
  const isCritical = jamaratDensity >= 90;
  const status = appliedRecommendation
    ? "تحويل التدفق مفعل"
    : isCritical
      ? "تنبيه حرج"
      : isRunning
        ? "تحديث مباشر"
        : "جاهزة";

  return (
    <article className="rounded-lg border border-slate-200 bg-white p-4 text-right shadow-sm shadow-slate-900/5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="flex items-center gap-2 text-sm font-medium text-emerald-700">
            <Activity
              aria-hidden
              className={`h-4 w-4 ${isRunning ? "animate-pulse" : ""}`}
            />
            المحاكاة
          </p>
          <h2 className="mt-1 text-xl font-black text-slate-950">{status}</h2>
        </div>
        <span
          className={`mt-1 h-2.5 w-2.5 rounded-full ${
            appliedRecommendation
              ? "bg-emerald-500"
              : isCritical
                ? "bg-red-500"
                : isRunning
                  ? "bg-amber-400"
                  : "bg-slate-300"
          }`}
        />
      </div>

      <p className="mt-3 text-sm leading-7 text-slate-600">
        الجمرات <strong className="text-red-700">{jamaratDensity}%</strong>
        <span className="mx-2 text-slate-300">|</span>
        مسار B{" "}
        <strong className="text-emerald-700">{100 - routeBDensity}%</strong>
        <span className="mx-2 text-slate-300">|</span>
        التنبيهات <strong className="text-orange-700">{activeAlerts}</strong>
      </p>

      <div className="mt-4 grid grid-cols-3 gap-2">
        <button
          type="button"
          onClick={onStart}
          className="inline-flex h-8 items-center justify-center gap-1.5 rounded-md bg-emerald-600 px-2 text-xs font-bold text-white shadow-sm transition hover:bg-emerald-500"
        >
          <Play aria-hidden className="h-3.5 w-3.5" />
          <span>{isRunning ? "تحديث" : "تشغيل"}</span>
        </button>
        <button
          type="button"
          onClick={onStop}
          disabled={!isRunning}
          className="inline-flex h-8 items-center justify-center gap-1.5 rounded-md bg-amber-300 px-2 text-xs font-bold text-emerald-950 shadow-sm transition hover:bg-amber-200 disabled:cursor-not-allowed disabled:bg-amber-100 disabled:text-amber-500"
        >
          <Pause aria-hidden className="h-3.5 w-3.5" />
          <span>إيقاف</span>
        </button>
        <button
          type="button"
          onClick={onReset}
          className="inline-flex h-8 items-center justify-center gap-1.5 rounded-md border border-slate-300 bg-slate-900 px-2 text-xs font-bold text-white shadow-sm transition hover:bg-slate-800"
        >
          <RotateCcw aria-hidden className="h-3.5 w-3.5" />
          <span>ضبط</span>
        </button>
      </div>
    </article>
  );
}

const DensityLineChart = dynamic(
  () =>
    import("@/components/dashboard/DensityLineChart").then(
      (module) => module.DensityLineChart,
    ),
  {
    ssr: false,
    loading: ChartPlaceholder,
  },
);

const LocationBarChart = dynamic(
  () =>
    import("@/components/dashboard/LocationBarChart").then(
      (module) => module.LocationBarChart,
    ),
  {
    ssr: false,
    loading: ChartPlaceholder,
  },
);

const RiskDistributionChart = dynamic(
  () =>
    import("@/components/dashboard/RiskDistributionChart").then(
      (module) => module.RiskDistributionChart,
    ),
  {
    ssr: false,
    loading: ChartPlaceholder,
  },
);

function formatNumber(value: number): string {
  return value.toLocaleString("en-US");
}

function formatShortTime(date = new Date()): string {
  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");
  return `${hours}:${minutes}`;
}

function buildAlerts(zones: Zone[]): Alert[] {
  const jamarat = zones.find((zone) => zone.id === "jamarat");
  const mina = zones.find((zone) => zone.id === "mina");
  const haram = zones.find((zone) => zone.id === "haram");
  const alerts: Alert[] = [];

  if (jamarat && jamarat.density >= 90) {
    alerts.push({
      id: "critical-jamarat",
      severity: "حرج",
      location: "مدخل الجمرات",
      expectedIn: "6 دقائق",
      summary:
        "احتمالية تكدس حرجة عند مدخل الجمرات خلال دقائق معدودة.",
      recommendedAction: "يوصى بتحويل 35% من التدفق إلى مسار B فوراً.",
    });
  } else if (jamarat && jamarat.density >= 84) {
    alerts.push({
      id: "high-jamarat",
      severity: "مرتفع",
      location: "مدخل الجمرات",
      expectedIn: "12 دقيقة",
      summary:
        "احتمالية تكدس مرتفعة عند مدخل الجمرات خلال 12 دقيقة.",
      recommendedAction: "يوصى بتحويل 35% من التدفق إلى مسار B.",
    });
  }

  if (mina && mina.density >= 70) {
    alerts.push({
      id: "mina-density",
      severity: mina.density >= 82 ? "مرتفع" : "متوسط",
      location: "منى",
      expectedIn: "18 دقيقة",
      summary: "ارتفاع تدريجي في كثافة الحشود بمنطقة منى.",
      recommendedAction:
        "يوصى بتفعيل اللوحات الذكية لتوجيه الحجاج إلى مسار بديل.",
    });
  }

  if (haram && (haram.density >= 66 || haram.movementSpeed <= 2.4)) {
    alerts.push({
      id: "haram-speed",
      severity: haram.density >= 75 ? "مرتفع" : "متوسط",
      location: "قرب الحرم",
      expectedIn: "20 دقيقة",
      summary: "انخفاض سرعة الحركة قرب الحرم مع استمرار التدفق.",
      recommendedAction:
        "يوصى بإرسال فريق ميداني لتنظيم التدفق قبل زيادة الكثافة.",
    });
  }

  return alerts;
}

function buildRecommendations(zones: Zone[]): Recommendation[] {
  const zoneMap = new Map(zones.map((zone) => [zone.id, zone]));

  return initialRecommendations.filter((recommendation) => {
    const zone = zoneMap.get(recommendation.zoneId);
    if (!zone) {
      return true;
    }

    if (recommendation.zoneId === "jamarat") {
      return zone.density >= 82;
    }

    if (recommendation.zoneId === "haram") {
      return zone.density >= 64;
    }

    if (recommendation.zoneId === "mina") {
      return zone.density >= 68;
    }

    return true;
  });
}

function updateZone(zone: Zone, appliedRecommendation: boolean): Zone {
  let delta = Math.random() * 5 - 2;

  if (zone.id === "jamarat") {
    delta = appliedRecommendation
      ? -6 - Math.random() * 2
      : zone.density < 96
        ? 5 + Math.random() * 2
        : Math.random() * 2 - 1;
  }

  if (zone.id === "route-b") {
    delta = appliedRecommendation ? 3 + Math.random() * 2 : -2 + Math.random();
  }

  if (zone.id === "route-a") {
    delta = appliedRecommendation ? -3 - Math.random() * 2 : 3 + Math.random() * 2;
  }

  const density = clampDensity(zone.density + delta);
  const movementSpeed = Math.max(
    0.8,
    Math.min(4.8, 4.9 - density / 28 + Math.random() * 0.25),
  );

  return {
    ...zone,
    density,
    riskLevel: getRiskLevel(density),
    movementSpeed,
    totalCrowd: Math.max(15000, Math.round(zone.totalCrowd + delta * 420)),
    lastUpdated: "الآن",
    trend: `${delta >= 0 ? "+" : ""}${Math.round(delta)}%`,
  };
}

export function DashboardShell() {
  const [zones, setZones] = useState<Zone[]>(initialZones);
  const [historicalDensity, setHistoricalDensity] =
    useState<HistoricalDensityPoint[]>(initialHistoricalDensity);
  const [isRunning, setIsRunning] = useState(false);
  const [currentTime, setCurrentTime] = useState("جاري التحديث");
  const [appliedRecommendation, setAppliedRecommendation] = useState(false);
  const [message, setMessage] = useState("");
  const messageTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setCurrentTime(formatArabicTime());
    }, 1000);

    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    return () => {
      if (messageTimeoutRef.current) {
        window.clearTimeout(messageTimeoutRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!isRunning) {
      return;
    }

    const interval = window.setInterval(() => {
      setZones((previousZones) => {
        const nextZones = previousZones.map((zone) =>
          updateZone(zone, appliedRecommendation),
        );
        const operationalZones = nextZones.filter((zone) => !zone.isRoute);
        const averageDensity = Math.round(
          operationalZones.reduce((sum, zone) => sum + zone.density, 0) /
            operationalZones.length,
        );

        setHistoricalDensity((previous) => [
          ...previous.slice(-10),
          {
            time: formatShortTime(),
            density: averageDensity,
            predicted: clampDensity(averageDensity + (appliedRecommendation ? 3 : 9)),
          },
        ]);

        return nextZones;
      });
    }, 2000);

    return () => window.clearInterval(interval);
  }, [appliedRecommendation, isRunning]);

  const alerts = useMemo(() => buildAlerts(zones), [zones]);
  const recommendations = useMemo(() => buildRecommendations(zones), [zones]);

  const routes = useMemo(
    () =>
      initialCrowdRoutes.map((route) => {
        const zone = zones.find((candidate) => candidate.name === route.name);
        return {
          ...route,
          load: zone?.density ?? route.load,
          riskLevel: zone?.riskLevel ?? route.riskLevel,
        };
      }),
    [zones],
  );

  const riskDistribution = useMemo<RiskDistributionPoint[]>(
    () =>
      levels.map((level) => ({
        name: level,
        value: zones.filter((zone) => zone.riskLevel === level).length,
        fill: riskColorMap[level],
      })),
    [zones],
  );

  const operationalZones = useMemo(
    () => zones.filter((zone) => !zone.isRoute),
    [zones],
  );

  const jamaratZone = zones.find((zone) => zone.id === "jamarat");
  const routeBZone = zones.find((zone) => zone.id === "route-b");

  const kpis = useMemo<KpiItem[]>(() => {
    const totalCrowd = operationalZones.reduce(
      (sum, zone) => sum + zone.totalCrowd,
      0,
    );
    const criticalCount = zones.filter((zone) => zone.riskLevel === "حرج").length;
    const averageSpeed =
      operationalZones.reduce((sum, zone) => sum + zone.movementSpeed, 0) /
      operationalZones.length;

    return [
      {
        label: "إجمالي الحشود الحالي",
        value: formatNumber(totalCrowd),
        helper: "إجمالي تقديري عبر المواقع النشطة",
        trend: "+6%",
        tone: "green",
      },
      {
        label: "المناطق الحرجة",
        value: `${criticalCount}`,
        helper: "مواقع تتطلب قراراً فورياً",
        trend: criticalCount > 0 ? "حرج" : "مستقر",
        tone: criticalCount > 0 ? "red" : "gold",
      },
      {
        label: "متوسط سرعة الحركة",
        value: `${averageSpeed.toFixed(1)} م/ث`,
        helper: "مؤشر انسيابية التدفق",
        trend: averageSpeed < 2.2 ? "-12%" : "+3%",
        tone: averageSpeed < 2.2 ? "orange" : "blue",
      },
      {
        label: "التنبيهات النشطة",
        value: `${alerts.length}`,
        helper: "تنبيهات مبنية على التنبؤ",
        trend: alerts.some((alert) => alert.severity === "حرج") ? "عاجل" : "نشط",
        tone: alerts.some((alert) => alert.severity === "حرج") ? "red" : "orange",
      },
      {
        label: "دقة التنبؤ",
        value: "94%",
        helper: "اعتماداً على آخر نماذج المحاكاة",
        trend: "+2%",
        tone: "green",
      },
    ];
  }, [alerts, operationalZones, zones]);

  const showTemporaryMessage = (text: string) => {
    setMessage(text);

    if (messageTimeoutRef.current) {
      window.clearTimeout(messageTimeoutRef.current);
    }

    messageTimeoutRef.current = window.setTimeout(() => {
      setMessage("");
    }, 6500);
  };

  const handleStart = () => {
    setIsRunning(true);
    setAppliedRecommendation(false);
    showTemporaryMessage(
      "تم تشغيل المحاكاة: يجري الآن تسريع سيناريو تكدس الجمرات وتحليل التحويل إلى مسار B.",
    );
    setZones((previousZones) =>
      previousZones.map((zone) => {
        const targetDensity =
          zone.id === "jamarat"
            ? Math.max(zone.density + 8, 92)
            : zone.id === "route-a"
              ? zone.density + 6
              : zone.id === "route-b"
                ? zone.density - 4
                : zone.id === "mina"
                  ? zone.density + 3
                  : zone.density;
        const density = clampDensity(targetDensity);
        const delta = density - zone.density;

        return {
          ...zone,
          density,
          riskLevel: getRiskLevel(density),
          movementSpeed: Math.max(0.8, Math.min(4.8, 4.9 - density / 28)),
          totalCrowd: Math.max(15000, Math.round(zone.totalCrowd + delta * 520)),
          lastUpdated: "الآن",
          trend: `${delta >= 0 ? "+" : ""}${Math.round(delta)}%`,
        };
      }),
    );
    setHistoricalDensity((previous) => [
      ...previous.slice(-10),
      {
        time: formatShortTime(),
        density: 79,
        predicted: 93,
      },
    ]);
  };

  const handleApplyRecommendation = (recommendation: Recommendation) => {
    setAppliedRecommendation(true);
    setIsRunning(true);
    showTemporaryMessage(
      "تم تطبيق التوصية بنجاح وبدأ انخفاض الكثافة.",
    );
    setZones((previousZones) =>
      previousZones.map((zone) => {
        const density =
          zone.id === recommendation.zoneId
            ? clampDensity(zone.density - 14)
            : zone.id === "route-b"
              ? clampDensity(zone.density + 8)
              : zone.id === "route-a"
                ? clampDensity(zone.density - 5)
                : zone.density;

        return {
          ...zone,
          density,
          riskLevel: getRiskLevel(density),
          lastUpdated: "الآن",
        };
      }),
    );

  };

  const handleReset = () => {
    setIsRunning(false);
    setZones(initialZones);
    setHistoricalDensity(initialHistoricalDensity);
    setAppliedRecommendation(false);
    setMessage("");
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-950">
      <DashboardHeader
        isRunning={isRunning}
        currentTime={currentTime}
      />

      <main className="mx-auto max-w-[1760px] px-5 py-7 sm:px-8 lg:px-10">
        {message ? (
          <div className="mb-5 rounded-lg border border-emerald-200 bg-emerald-50 px-5 py-4 text-right font-bold text-emerald-800 shadow-sm">
            {message}
          </div>
        ) : null}

        <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-[minmax(300px,1.2fr)_repeat(5,minmax(0,1fr))]">
          <SimulationControlCard
            isRunning={isRunning}
            appliedRecommendation={appliedRecommendation}
            jamaratDensity={jamaratZone?.density ?? 0}
            routeBDensity={routeBZone?.density ?? 0}
            activeAlerts={alerts.length}
            onStart={handleStart}
            onStop={() => setIsRunning(false)}
            onReset={handleReset}
          />
          <KpiCard icon={Users} {...kpis[0]} />
          <KpiCard icon={AlertTriangle} {...kpis[1]} />
          <KpiCard icon={Gauge} {...kpis[2]} />
          <KpiCard icon={Activity} {...kpis[3]} />
          <KpiCard icon={Brain} {...kpis[4]} />
        </section>

        <section className="mt-6 grid items-start gap-6 xl:grid-cols-[minmax(780px,1.55fr)_minmax(360px,0.82fr)]">
          <div className="space-y-6">
            <DigitalTwinMap
              zones={zones}
              routes={routes}
              isRunning={isRunning}
              appliedRecommendation={appliedRecommendation}
            />
            <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm shadow-slate-900/5">
              <div className="mb-5 flex items-center justify-between gap-3 text-right">
                <div>
                  <p className="text-sm font-medium text-emerald-700">
                    الحالة التشغيلية
                  </p>
                  <h2 className="text-2xl font-black text-slate-950">
                    حالة المناطق
                  </h2>
                </div>
                <ShieldCheck aria-hidden className="h-6 w-6 text-emerald-700" />
              </div>
              <div className="grid gap-4 lg:grid-cols-2">
                {operationalZones.map((zone) => (
                  <ZoneStatusCard key={zone.id} zone={zone} />
                ))}
              </div>
            </div>
            <div className="grid items-start gap-6 2xl:grid-cols-2">
              <DensityLineChart data={historicalDensity} />
              <LocationBarChart zones={zones} />
            </div>
          </div>
          <aside className="space-y-6">
            <AlertPanel alerts={alerts} />
            <RecommendationPanel
              recommendations={recommendations}
              onApply={handleApplyRecommendation}
            />
            <RiskDistributionChart data={riskDistribution} />
          </aside>
        </section>
      </main>
    </div>
  );
}
