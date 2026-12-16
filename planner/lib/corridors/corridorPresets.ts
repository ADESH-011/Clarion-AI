export interface CorridorPreset { id: string; origin: string; destination: string; primaryMode: "cab" | "rail" | "flight"; distanceKm: number; }

export const CORRIDOR_PRESETS: CorridorPreset[] = [
  { id: "del-agr", origin: "New Delhi", destination: "Agra Cantt", primaryMode: "rail", distanceKm: 195 },
  { id: "del-bom", origin: "Delhi IGI T3", destination: "Mumbai T2", primaryMode: "flight", distanceKm: 1148 },
  { id: "blr-apt", origin: "Indiranagar", destination: "Kempegowda Airport", primaryMode: "cab", distanceKm: 36 },
];
