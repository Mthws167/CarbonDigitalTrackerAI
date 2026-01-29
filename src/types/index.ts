export interface CarbonAnalysis {
  url: string;
  pageWeight: number;
  dataTransfer: number;
  carbonPerVisit: number;
  carbonPerMonth: number;
  greenHosting: boolean;
  energyPerVisit: number;
  rating: 'A+' | 'A' | 'B' | 'C' | 'D' | 'E' | 'F';
  percentile: number;
  timestamp: Date;
}

export interface AnalysisInput {
  url: string;
  monthlyVisits?: number;
  serverLocation?: string;
}

export interface WidgetConfig {
  theme: 'light' | 'dark' | 'auto';
  position: 'bottom-left' | 'bottom-right' | 'inline';
  showDetails: boolean;
  companyId: string;
  domain: string;
}

export interface GridIntensity {
  region: string;
  intensity: number;
}
