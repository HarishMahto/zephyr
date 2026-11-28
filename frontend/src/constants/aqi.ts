// AQI thresholds and metadata
export const AQI_LEVELS = [
  {
    max: 50,
    label: 'Good',
    color: '#22C55E',
    bg: 'rgba(34,197,94,0.15)',
    border: 'rgba(34,197,94,0.3)',
    iconKey: 'good',
    description: 'Air quality is satisfactory. Enjoy outdoor activities.',
    advice: 'Perfect day for outdoor exercise and activities.',
  },
  {
    max: 100,
    label: 'Moderate',
    color: '#EAB308',
    bg: 'rgba(234,179,8,0.15)',
    border: 'rgba(234,179,8,0.3)',
    iconKey: 'moderate',
    description: 'Acceptable quality. Sensitive groups may experience minor symptoms.',
    advice: 'Consider reducing prolonged outdoor exertion if sensitive.',
  },
  {
    max: 150,
    label: 'Unhealthy for Sensitive',
    color: '#F97316',
    bg: 'rgba(249,115,22,0.15)',
    border: 'rgba(249,115,22,0.3)',
    iconKey: 'sensitive',
    description: 'Children, elderly and those with lung disease should limit outdoor exposure.',
    advice: 'Keep children and elderly indoors. Run an air purifier.',
  },
  {
    max: 200,
    label: 'Unhealthy',
    color: '#EF4444',
    bg: 'rgba(239,68,68,0.15)',
    border: 'rgba(239,68,68,0.3)',
    iconKey: 'unhealthy',
    description: 'Everyone may begin to experience health effects.',
    advice: 'Wear N95 mask outdoors. Avoid all strenuous outdoor activities.',
  },
  {
    max: 300,
    label: 'Very Unhealthy',
    color: '#A855F7',
    bg: 'rgba(168,85,247,0.15)',
    border: 'rgba(168,85,247,0.3)',
    iconKey: 'veryUnhealthy',
    description: 'Health alert: Everyone may experience more serious health effects.',
    advice: 'Stay indoors. Seal windows. Use air purifier at max setting.',
  },
  {
    max: 500,
    label: 'Hazardous',
    color: '#7F1D1D',
    bg: 'rgba(127,29,19,0.3)',
    border: 'rgba(239,68,68,0.5)',
    iconKey: 'hazardous',
    description: 'Emergency conditions. Entire population is affected.',
    advice: 'Do NOT go outside. Evacuate if possible. Emergency protocol.',
  },
] as const;

export const getAQILevel = (aqi: number) =>
  AQI_LEVELS.find((l) => aqi <= l.max) ?? AQI_LEVELS[AQI_LEVELS.length - 1];

export const POLLUTANTS = {
  pm25: { label: 'PM₂.₅', unit: 'μg/m³', description: 'Fine particulate matter', dangerThreshold: 35 },
  pm10: { label: 'PM₁₀', unit: 'μg/m³', description: 'Coarse particulate matter', dangerThreshold: 150 },
  no2: { label: 'NO₂', unit: 'μg/m³', description: 'Nitrogen Dioxide', dangerThreshold: 100 },
  o3: { label: 'O₃', unit: 'μg/m³', description: 'Ground-level Ozone', dangerThreshold: 180 },
  co: { label: 'CO', unit: 'mg/m³', description: 'Carbon Monoxide', dangerThreshold: 10 },
  so2: { label: 'SO₂', unit: 'μg/m³', description: 'Sulfur Dioxide', dangerThreshold: 350 },
} as const;
