import api, {
  sendChatMessage, fetchAQI, fetchIndiaHeatmap, fetchTips, checkHealth,
} from './api';
import type { UserProfile } from '@/types';

describe('API Service', () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('sendChatMessage posts to /chat/message', async () => {
    const postSpy = jest.spyOn(api, 'post').mockResolvedValueOnce({
      data: { reply: 'Hello!', sessionId: 's1' },
    });
    const res = await sendChatMessage({ message: 'Hi', sessionId: 's1' });
    expect(postSpy).toHaveBeenCalledWith('/chat/message', { message: 'Hi', sessionId: 's1' });
    expect(res.reply).toBe('Hello!');
  });

  it('fetchAQI gets /aqi with city param and optional coordinates', async () => {
    const getSpy = jest.spyOn(api, 'get').mockResolvedValueOnce({
      data: { city: 'Delhi', aqi: 180, dominantPollutant: 'pm25', timestamp: '', pollutants: {} },
    });
    const res = await fetchAQI('Delhi');
    expect(getSpy).toHaveBeenCalledWith('/aqi', { params: { city: 'Delhi' } });
    expect(res.aqi).toBe(180);

    getSpy.mockResolvedValueOnce({
      data: { city: 'Jaipur', aqi: 140, dominantPollutant: 'pm25', timestamp: '', pollutants: {} },
    });
    const res2 = await fetchAQI('Jaipur', 26.91, 75.78);
    expect(getSpy).toHaveBeenCalledWith('/aqi', { params: { city: 'Jaipur', lat: 26.91, lon: 75.78 } });
    expect(res2.aqi).toBe(140);
  });

  it('fetchIndiaHeatmap gets /aqi/india-heatmap', async () => {
    const getSpy = jest.spyOn(api, 'get').mockResolvedValueOnce({
      data: { timestamp: '', source: 'open-meteo-live', points: [] },
    });
    const res = await fetchIndiaHeatmap();
    expect(getSpy).toHaveBeenCalledWith('/aqi/india-heatmap');
    expect(res.source).toBe('open-meteo-live');
  });

  it('fetchTips posts profile to /tips', async () => {
    const profile: UserProfile = {
      city: 'Delhi',
      familySize: 2,
      hasChildren: false,
      hasElderly: false,
      commuteType: 'public',
      heatingType: 'gas',
      isWFH: false,
      lifestyle: 'moderate',
      concerns: [],
    };
    const postSpy = jest.spyOn(api, 'post').mockResolvedValueOnce({ data: [] });
    const res = await fetchTips(profile);
    expect(postSpy).toHaveBeenCalledWith('/tips', profile);
    expect(res).toEqual([]);
  });

  it('checkHealth gets /health', async () => {
    const getSpy = jest.spyOn(api, 'get').mockResolvedValueOnce({ data: { status: 'healthy' } });
    const res = await checkHealth();
    expect(getSpy).toHaveBeenCalledWith('/health');
    expect(res.status).toBe('healthy');
  });

  it('response interceptor formats errors and passes responses', async () => {
    const handlers = (api.interceptors.response as unknown as {
      handlers: Array<{
        fulfilled: (res: unknown) => unknown;
        rejected: (err: unknown) => Promise<never>;
      }>;
    }).handlers;
    expect(handlers[0].fulfilled({ data: 'ok' })).toEqual({ data: 'ok' });
    const rejected = handlers[0].rejected;
    await expect(rejected({ response: { data: { detail: 'Bad input' } } })).rejects.toThrow('Bad input');
    await expect(rejected({ message: 'Timeout' })).rejects.toThrow('Timeout');
    await expect(rejected({})).rejects.toThrow('Unknown error');
  });
});
