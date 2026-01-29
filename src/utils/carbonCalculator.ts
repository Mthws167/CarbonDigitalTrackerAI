import type { CarbonAnalysis, GridIntensity } from '../types';

const KWH_PER_GB = 0.81;
const GLOBAL_GRID_INTENSITY = 442;
const RETURNING_VISITOR_PERCENTAGE = 0.75;
const FIRST_VIEW_PERCENTAGE = 0.25;
const RETURNING_VIEW_DATA_PERCENTAGE = 0.02;

const GRID_INTENSITIES: GridIntensity[] = [
  { region: 'brazil', intensity: 82 },
  { region: 'france', intensity: 56 },
  { region: 'germany', intensity: 350 },
  { region: 'usa', intensity: 379 },
  { region: 'uk', intensity: 231 },
  { region: 'china', intensity: 550 },
  { region: 'india', intensity: 632 },
  { region: 'australia', intensity: 656 },
  { region: 'canada', intensity: 120 },
  { region: 'japan', intensity: 474 },
  { region: 'global', intensity: GLOBAL_GRID_INTENSITY },
];

export function getGridIntensity(region: string): number {
  const found = GRID_INTENSITIES.find(g => g.region.toLowerCase() === region.toLowerCase());
  return found?.intensity ?? GLOBAL_GRID_INTENSITY;
}

export function calculateEnergyPerVisit(bytesTransferred: number): number {
  const gbTransferred = bytesTransferred / (1024 * 1024 * 1024);
  return gbTransferred * KWH_PER_GB;
}

export function calculateCarbonPerVisit(
  bytesTransferred: number, 
  gridIntensity: number = GLOBAL_GRID_INTENSITY,
  isGreenHosting: boolean = false
): number {
  const energyPerFullLoad = calculateEnergyPerVisit(bytesTransferred);
  const energyPerCachedLoad = calculateEnergyPerVisit(bytesTransferred * RETURNING_VIEW_DATA_PERCENTAGE);
  
  const averageEnergy = (FIRST_VIEW_PERCENTAGE * energyPerFullLoad) + 
                        (RETURNING_VISITOR_PERCENTAGE * energyPerCachedLoad);
  
  const adjustedIntensity = isGreenHosting ? gridIntensity * 0.09 : gridIntensity;
  
  return averageEnergy * adjustedIntensity;
}

export function calculateMonthlyCarbon(carbonPerVisit: number, monthlyVisits: number): number {
  return carbonPerVisit * monthlyVisits;
}

export function getRating(carbonGrams: number): CarbonAnalysis['rating'] {
  if (carbonGrams <= 0.095) return 'A+';
  if (carbonGrams <= 0.186) return 'A';
  if (carbonGrams <= 0.341) return 'B';
  if (carbonGrams <= 0.493) return 'C';
  if (carbonGrams <= 0.656) return 'D';
  if (carbonGrams <= 0.846) return 'E';
  return 'F';
}

export function getPercentile(carbonGrams: number): number {
  const avgCarbon = 0.5;
  const percentile = Math.max(0, Math.min(100, ((avgCarbon - carbonGrams) / avgCarbon + 1) * 50));
  return Math.round(percentile);
}

export function analyzeUrl(
  pageWeightBytes: number,
  monthlyVisits: number = 10000,
  serverRegion: string = 'global',
  isGreenHosting: boolean = false,
  url: string = ''
): CarbonAnalysis {
  const gridIntensity = getGridIntensity(serverRegion);
  const carbonPerVisit = calculateCarbonPerVisit(pageWeightBytes, gridIntensity, isGreenHosting);
  const carbonPerMonth = calculateMonthlyCarbon(carbonPerVisit, monthlyVisits);
  const energyPerVisit = calculateEnergyPerVisit(pageWeightBytes);
  const rating = getRating(carbonPerVisit);
  const percentile = getPercentile(carbonPerVisit);

  return {
    url,
    pageWeight: pageWeightBytes,
    dataTransfer: pageWeightBytes,
    carbonPerVisit,
    carbonPerMonth,
    greenHosting: isGreenHosting,
    energyPerVisit,
    rating,
    percentile,
    timestamp: new Date(),
  };
}

export function formatCarbon(grams: number): string {
  if (grams >= 1000) {
    return `${(grams / 1000).toFixed(2)} kg`;
  }
  return `${grams.toFixed(2)} g`;
}

export function formatBytes(bytes: number): string {
  if (bytes >= 1024 * 1024) {
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  }
  if (bytes >= 1024) {
    return `${(bytes / 1024).toFixed(2)} KB`;
  }
  return `${bytes} bytes`;
}

export async function fetchPageWeight(_url: string): Promise<number> {
  const avgPageWeight = 2.2 * 1024 * 1024;
  const variance = (Math.random() - 0.5) * 1.5 * 1024 * 1024;
  return Math.max(200 * 1024, avgPageWeight + variance);
}
