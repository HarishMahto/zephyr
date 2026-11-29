import { BRAND } from '@/theme/zephyrTheme';
import type { Tip } from '@/types';

export const DEMO_TIPS: Tip[] = [
  {
    id: '1',
    category: 'morning',
    title: 'Check AQI before opening windows',
    description: 'Make it your morning habit to check the AQI index before ventilating your home. On high-pollution mornings, keep windows closed until after 10 AM when inversion layers typically lift.',
    impact: 'Reduces indoor PM2.5 by up to 40%',
    co2Saved: 0,
    difficulty: 'easy',
    tags: ['morning', 'indoor', 'ventilation'],
  },
  {
    id: '2',
    category: 'indoor',
    title: 'Spider plants & peace lilies for indoor air',
    description: 'NASA studies show spider plants can remove up to 95% of formaldehyde. Place one pot per 100 sq ft for measurable indoor air improvement.',
    impact: 'Removes VOCs, formaldehyde, benzene',
    co2Saved: 50,
    difficulty: 'easy',
    tags: ['plants', 'VOC', 'natural'],
  },
  {
    id: '3',
    category: 'commute',
    title: 'Metro + cycle last mile combo',
    description: 'Switching just 2 days per week from car to metro reduces your annual carbon footprint by approximately 1.5 tonnes CO₂, while avoiding peak-hour smog exposure inside car cabins.',
    impact: 'Saves 1.5 tonnes CO₂ annually',
    co2Saved: 4100,
    difficulty: 'medium',
    tags: ['transit', 'carbon', 'commute'],
  },
  {
    id: '4',
    category: 'sustainable',
    title: 'Switch to beeswax or soy candles',
    description: 'Paraffin candles release benzene and toluene — known carcinogens. Beeswax candles actually emit negative ions that neutralize airborne pollutants and allergens.',
    impact: 'Eliminates indoor VOC source',
    co2Saved: 20,
    difficulty: 'easy',
    tags: ['candles', 'VOC', 'swap'],
  },
  {
    id: '5',
    category: 'health',
    title: 'N95 mask protocol for children',
    description: 'On AQI > 150 days, fit-tested N95 masks for children reduce PM2.5 inhalation by 95%. Ensure proper fit — gaps around the nose negate effectiveness completely.',
    impact: '95% reduction in PM2.5 inhalation',
    co2Saved: 0,
    difficulty: 'medium',
    tags: ['mask', 'children', 'protection'],
  },
  {
    id: '6',
    category: 'morning',
    title: 'Cold-start car warm-up elimination',
    description: 'Modern fuel-injected cars warm up better when driven gently — idling for 10 minutes emits the same pollution as driving 8 km. Drive immediately, but gently for the first 2 minutes.',
    impact: 'Cuts cold-start emissions by 50%',
    co2Saved: 320,
    difficulty: 'easy',
    tags: ['car', 'idling', 'morning'],
  },
];

export const INDOOR_AIR_STEPS = [
  {
    step: '1',
    title: 'Air Purifier Placement',
    content: 'Place a HEPA H13 purifier in the bedroom (most important — where you spend 8h/night). Second unit in the living area. CADR should be >= 2x room volume per hour.',
    color: BRAND.cyan,
  },
  {
    step: '2',
    title: 'Ventilation Strategy',
    content: 'On AQI < 50: Open windows for 20 minutes at noon. AQI 50–100: 10 minutes only. AQI > 100: Keep sealed. Use exhaust fans while cooking to remove PM2.5 generated indoors.',
    color: BRAND.blue,
  },
  {
    step: '3',
    title: 'Humidity Control',
    content: 'Maintain 45–55% humidity. Below 30% increases airborne virus survival and dries mucous membranes. Above 60% enables mold growth.',
    color: BRAND.emerald,
  },
  {
    step: '4',
    title: 'Cooking Emissions',
    content: 'Gas stoves produce NO2 at levels exceeding WHO limits. Always use the range hood. Consider switching one burner to induction.',
    color: BRAND.amber,
  },
];
