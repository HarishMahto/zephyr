// Chat types
export interface GroundingSource {
  title: string;
  url: string;
}

export interface Message {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: Date;
  isStreaming?: boolean;
  sources?: GroundingSource[];
}

export interface ChatRequest {
  message: string;
  sessionId: string;
  userProfile?: UserProfile;
  currentAQI?: number;
  city?: string;
}

export interface ChatResponse {
  reply: string;
  sessionId: string;
  sources?: GroundingSource[];
}

// AQI types
export interface WeatherData {
  temperature: number;
  humidity: number;
  windSpeed: number;
  condition: string;
}

export interface UVData {
  index: number;
  maxIndex: number;
  level: string;
}

export interface AQIData {
  city: string;
  aqi: number;
  dominantPollutant: string;
  timestamp: string;
  pollutants: Partial<Record<string, number>>;
  forecast?: AQIForecast[];
  station?: string;
  coordinates?: { lat: number; lon: number };
  weather?: WeatherData;
  uv?: UVData;
}

export interface FamilyMember {
  id: string;
  name: string;
  relation: string;
  area: string;
  city: string;
  lat: number;
  lon: number;
  aqi: number;
  pm25: number;
  weather: WeatherData;
  uv: UVData;
}

export interface HeatmapPoint {
  city: string;
  lat: number;
  lon: number;
  aqi: number;
  pm25: number;
  pm10: number;
}

export interface IndiaHeatmapResponse {
  timestamp: string;
  source: string;
  points: HeatmapPoint[];
}

export interface AQIForecast {
  date: string;
  aqi: number;
}

// Profile types
export interface UserProfile {
  city: string;
  familySize: number;
  hasChildren: boolean;
  hasElderly: boolean;
  commuteType: 'car' | 'bike' | 'public' | 'walk' | 'wfh';
  heatingType: 'wood' | 'gas' | 'electric' | 'none';
  isWFH: boolean;
  lifestyle: 'active' | 'moderate' | 'sedentary';
  concerns: string[];
}

// Tips types
export interface Tip {
  id: string;
  category: 'morning' | 'indoor' | 'commute' | 'sustainable' | 'health';
  title: string;
  description: string;
  impact: string;
  co2Saved?: number;
  difficulty: 'easy' | 'medium' | 'hard';
  tags: string[];
}
