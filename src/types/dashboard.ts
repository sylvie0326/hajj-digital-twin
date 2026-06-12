export type RiskLevel = "طبيعي" | "متوسط" | "مرتفع" | "حرج";

export interface Zone {
  id: string;
  name: string;
  density: number;
  riskLevel: RiskLevel;
  movementSpeed: number;
  suggestedRoute: string;
  lastUpdated: string;
  totalCrowd: number;
  coordinates: {
    x: number;
    y: number;
  };
  helper: string;
  trend: string;
  isRoute?: boolean;
}

export interface Alert {
  id: string;
  severity: RiskLevel;
  location: string;
  expectedIn: string;
  summary: string;
  recommendedAction: string;
}

export interface Recommendation {
  id: string;
  zoneId: string;
  action: string;
  confidence: number;
  expectedImpact: string;
}

export interface HistoricalDensityPoint {
  time: string;
  density: number;
  predicted: number;
}

export interface CrowdRoute {
  id: string;
  name: string;
  from: string;
  to: string;
  load: number;
  riskLevel: RiskLevel;
  path: string;
}

export interface RiskDistributionPoint {
  name: RiskLevel;
  value: number;
  fill: string;
}

export interface KpiItem {
  label: string;
  value: string;
  helper: string;
  trend: string;
  tone: "green" | "gold" | "orange" | "red" | "blue";
}
