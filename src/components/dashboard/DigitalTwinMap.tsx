import { Activity, Route } from "lucide-react";
import type { CrowdRoute, Zone } from "@/types/dashboard";
import { riskBgMap, riskColorMap } from "@/lib/risk";

interface DigitalTwinMapProps {
  zones: Zone[];
  routes: CrowdRoute[];
  isRunning: boolean;
  appliedRecommendation: boolean;
}

const routePaths: Record<string, string> = {
  a: "M 198 325 C 278 292, 350 244, 429 202",
  b: "M 429 202 C 510 178, 586 205, 635 272 C 675 326, 710 367, 748 392",
  c: "M 748 392 C 810 414, 884 414, 946 381",
};

const routeLabels: Record<string, { x: number; y: number }> = {
  a: { x: 314, y: 258 },
  b: { x: 612, y: 305 },
  c: { x: 846, y: 432 },
};

const calloutOffsets: Record<string, { dx: number; dy: number }> = {
  haram: { dx: -70, dy: 72 },
  jamarat: { dx: -40, dy: -78 },
  mina: { dx: 86, dy: -66 },
  muzdalifah: { dx: -86, dy: 74 },
  arafat: { dx: 14, dy: -78 },
};

const areaBands = [
  {
    name: "مكة",
    x: 165,
    y: 344,
    width: 190,
    height: 118,
    fill: "rgba(20,184,166,0.13)",
    stroke: "rgba(45,212,191,0.28)",
  },
  {
    name: "منى",
    x: 540,
    y: 194,
    width: 245,
    height: 150,
    fill: "rgba(245,158,11,0.12)",
    stroke: "rgba(251,191,36,0.26)",
  },
  {
    name: "مزدلفة",
    x: 735,
    y: 404,
    width: 220,
    height: 122,
    fill: "rgba(16,185,129,0.12)",
    stroke: "rgba(110,231,183,0.26)",
  },
  {
    name: "عرفات",
    x: 945,
    y: 386,
    width: 205,
    height: 138,
    fill: "rgba(14,165,233,0.10)",
    stroke: "rgba(125,211,252,0.24)",
  },
];

function getMapPosition(zone: Zone) {
  return {
    x: (zone.coordinates.x / 100) * 1100,
    y: (zone.coordinates.y / 100) * 560,
  };
}

export function DigitalTwinMap({
  zones,
  routes,
  isRunning,
  appliedRecommendation,
}: DigitalTwinMapProps) {
  const siteZones = zones.filter((zone) => !zone.isRoute);

  return (
    <section className="rounded-lg border border-emerald-900/10 bg-slate-950 p-5 text-right text-white shadow-xl shadow-slate-950/20">
      <div className="mb-4 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-sm text-emerald-200">التوأم الرقمي</p>
          <h2 className="text-2xl font-black">خريطة المسارات الواقعية</h2>
          <p className="mt-1 text-sm text-slate-400">
            الخطوط المتحركة توضّح اتجاه التدفق على المسارات
          </p>
        </div>
        <div className="flex flex-wrap gap-2 text-xs">
          <span
            className={`rounded-md px-3 py-1.5 font-bold ring-1 ${
              isRunning
                ? "bg-amber-200 text-emerald-950 ring-amber-200"
                : "bg-slate-800 text-slate-200 ring-white/10"
            }`}
          >
            {appliedRecommendation
              ? "تحويل التدفق مفعل"
              : isRunning
                ? "تدفق حي"
                : "جاهز للمحاكاة"}
          </span>
          {(["طبيعي", "متوسط", "مرتفع", "حرج"] as const).map((level) => (
            <span
              key={level}
              className={`rounded-md px-3 py-1.5 font-bold ring-1 ${riskBgMap[level]}`}
            >
              {level}
            </span>
          ))}
        </div>
      </div>

      <div className="relative overflow-hidden rounded-lg border border-white/10 bg-[linear-gradient(135deg,#111827,#062f2b_48%,#020617)]">
        {isRunning ? (
          <div className="pointer-events-none absolute inset-0 z-10 bg-[linear-gradient(110deg,transparent_0%,rgba(252,211,77,0.08)_45%,transparent_62%)] simulation-scan" />
        ) : null}
        <svg
          viewBox="0 0 1100 560"
          role="img"
          aria-label="خريطة رقمية حية لمسارات الحرم ومنى ومزدلفة وعرفات"
          className="h-[380px] w-full sm:h-[500px]"
        >
          <defs>
            <filter id="map-glow">
              <feGaussianBlur stdDeviation="6" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            {routes.map((route) => (
              <marker
                key={route.id}
                id={`route-arrow-${route.id}`}
                markerHeight="10"
                markerWidth="10"
                orient="auto"
                refX="8"
                refY="5"
                viewBox="0 0 10 10"
              >
                <path d="M 1 1 L 9 5 L 1 9 Z" fill={riskColorMap[route.riskLevel]} />
              </marker>
            ))}
          </defs>

          <rect width="1100" height="560" fill="transparent" />

          <g opacity="0.09">
            {Array.from({ length: 8 }).map((_, index) => (
              <path
                key={`lat-${index}`}
                d={`M 90 ${105 + index * 52} H 1010`}
                stroke="#d1fae5"
                strokeWidth="1"
              />
            ))}
            {Array.from({ length: 10 }).map((_, index) => (
              <path
                key={`lng-${index}`}
                d={`M ${120 + index * 94} 80 V 475`}
                stroke="#d1fae5"
                strokeWidth="1"
              />
            ))}
          </g>

          {areaBands.map((area) => (
            <g key={area.name}>
              <ellipse
                cx={area.x}
                cy={area.y}
                fill={area.fill}
                rx={area.width / 2}
                ry={area.height / 2}
                stroke={area.stroke}
                strokeWidth="2"
              />
              <text
                x={area.x}
                y={area.y + area.height / 2 + 26}
                textAnchor="middle"
                className="fill-slate-300 text-[13px] font-bold"
              >
                {area.name}
              </text>
            </g>
          ))}

          <g fill="none" strokeLinecap="round">
            <path
              d="M 170 382 C 315 343, 438 260, 560 247 C 675 234, 742 347, 835 402 C 905 442, 965 418, 1010 374"
              stroke="rgba(226,232,240,0.16)"
              strokeWidth="18"
            />
            <path
              d="M 190 405 C 338 400, 505 360, 662 390 C 765 410, 866 464, 984 444"
              stroke="rgba(251,191,36,0.28)"
              strokeDasharray="16 18"
              strokeWidth="6"
            />
            <path
              d="M 205 286 C 340 226, 482 174, 610 190 C 726 205, 824 286, 980 318"
              stroke="rgba(94,234,212,0.16)"
              strokeDasharray="9 13"
              strokeWidth="5"
            />
          </g>

          <g className="fill-slate-400 text-[12px] font-bold" opacity="0.82">
            <text x="345" y="378" textAnchor="middle">
              مسار المشاة الرئيسي
            </text>
            <text x="740" y="464" textAnchor="middle">
              مسار القطار
            </text>
            <text x="575" y="171" textAnchor="middle">
              الطريق الموازي
            </text>
          </g>

          {routes.map((route) => {
            const path = routePaths[route.id] ?? route.path;
            const label = routeLabels[route.id] ?? { x: 500, y: 310 };
            const routeZone = zones.find((zone) => zone.name === route.name);
            const color = riskColorMap[route.riskLevel];

            return (
              <g key={route.id}>
                <path
                  d={path}
                  fill="none"
                  stroke="rgba(15,23,42,0.72)"
                  strokeLinecap="round"
                  strokeWidth="22"
                />
                <path
                  d={path}
                  fill="none"
                  markerEnd={`url(#route-arrow-${route.id})`}
                  stroke={color}
                  strokeLinecap="round"
                  strokeWidth="7"
                  strokeDasharray="13 16"
                  className={isRunning ? "route-flow" : undefined}
                />
                <g transform={`translate(${label.x} ${label.y})`}>
                  <rect
                    x="-50"
                    y="-21"
                    width="100"
                    height="42"
                    rx="9"
                    fill="rgba(15,23,42,0.90)"
                    stroke={color}
                    strokeWidth="1.4"
                  />
                  <text
                    y="-2"
                    textAnchor="middle"
                    className="fill-white text-[14px] font-black"
                  >
                    {route.name}
                  </text>
                  <text
                    y="15"
                    textAnchor="middle"
                    className="fill-slate-200 text-[11px] font-bold"
                  >
                    {routeZone?.density ?? route.load}% · {route.riskLevel}
                  </text>
                </g>
              </g>
            );
          })}

          {siteZones.map((zone) => {
            const { x, y } = getMapPosition(zone);
            const color = riskColorMap[zone.riskLevel];
            const offset = calloutOffsets[zone.id] ?? { dx: 0, dy: -70 };
            const calloutX = x + offset.dx;
            const calloutY = y + offset.dy;

            return (
              <g key={zone.id}>
                <line
                  x1={x}
                  x2={calloutX}
                  y1={y}
                  y2={calloutY + 30}
                  stroke={color}
                  strokeOpacity="0.55"
                  strokeWidth="2"
                />
                <g transform={`translate(${calloutX} ${calloutY})`}>
                  <rect
                    x="-62"
                    y="-32"
                    width="124"
                    height="64"
                    rx="12"
                    fill="rgba(15,23,42,0.91)"
                    stroke={color}
                    strokeWidth="1.6"
                  />
                  <text
                    y="-8"
                    textAnchor="middle"
                    className="fill-white text-[16px] font-black"
                  >
                    {zone.name}
                  </text>
                  <text
                    y="14"
                    textAnchor="middle"
                    className="fill-emerald-50 text-[13px] font-bold"
                  >
                    {zone.density}% · {zone.riskLevel}
                  </text>
                </g>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="mt-4 grid gap-3 md:grid-cols-3">
        {routes.map((route) => (
          <div
            key={route.id}
            className="rounded-lg border border-white/10 bg-white/[0.08] p-4"
          >
            <div className="flex items-center justify-between gap-3">
              <span className="flex items-center gap-2 font-bold">
                <Route aria-hidden className="h-4 w-4 text-amber-300" />
                {route.name}
              </span>
              <span
                className={`rounded-md px-2 py-1 text-xs font-bold ring-1 ${riskBgMap[route.riskLevel]}`}
              >
                {route.riskLevel}
              </span>
            </div>
            <div className="mt-3 flex items-center justify-between text-sm text-slate-200">
              <span>
                {route.from} ← {route.to}
              </span>
              <span className="flex items-center gap-1 font-bold text-amber-200">
                <Activity aria-hidden className="h-4 w-4" />
                {route.load}%
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
