import axios from 'axios';
import type {
  ChatRequest, ChatResponse, AQIData, Tip, UserProfile, IndiaHeatmapResponse,
} from '@/types';
import { API_BASE_URL } from '@/config/env';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
  headers: { 'Content-Type': 'application/json' },
});

// ── Interceptors ──────────────────────────────────────────────────────────────
api.interceptors.response.use(
  (res) => res,
  (err) => {
    const message = err.response?.data?.detail ?? err.message ?? 'Unknown error';
    return Promise.reject(new Error(message));
  },
);

// ── Chat API ──────────────────────────────────────────────────────────────────
export const sendChatMessage = async (payload: ChatRequest): Promise<ChatResponse> => {
  const { data } = await api.post<ChatResponse>('/chat/message', payload);
  return data;
};

// ── AQI API ───────────────────────────────────────────────────────────────────
export const fetchAQI = async (
  city: string,
  lat?: number,
  lon?: number,
): Promise<AQIData> => {
  const params: Record<string, string | number> = { city };
  if (lat !== undefined && lon !== undefined) {
    params.lat = lat;
    params.lon = lon;
  }
  const { data } = await api.get<AQIData>('/aqi', { params });
  return data;
};

export const fetchIndiaHeatmap = async (): Promise<IndiaHeatmapResponse> => {
  const { data } = await api.get<IndiaHeatmapResponse>('/aqi/india-heatmap');
  return data;
};

// ── Tips API ──────────────────────────────────────────────────────────────────
export const fetchTips = async (profile: UserProfile): Promise<Tip[]> => {
  const { data } = await api.post<Tip[]>('/tips', profile);
  return data;
};

// ── Health Check ──────────────────────────────────────────────────────────────
export const checkHealth = async (): Promise<{ status: string }> => {
  const { data } = await api.get<{ status: string }>('/health');
  return data;
};

export default api;
