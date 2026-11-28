import axios from 'axios';
import type { ChatRequest, ChatResponse, AQIData, Tip, UserProfile } from '@/types';

const BASE_URL = import.meta.env.VITE_API_BASE_URL ?? '/api';

const api = axios.create({
  baseURL: BASE_URL,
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
export const fetchAQI = async (city: string): Promise<AQIData> => {
  const { data } = await api.get<AQIData>('/aqi', { params: { city } });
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
