import { render, screen, fireEvent, waitFor, act } from '@testing-library/react';
import { ThemeProvider } from '@mui/material/styles';
import zephyrTheme, { getZephyrTheme } from '@/theme/zephyrTheme';
import IndiaAQIMap from './IndiaAQIMap';
import * as api from '@/services/api';
import type { FamilyMember } from '@/types';

jest.mock('@/services/api');
const mockedApi = api as jest.Mocked<typeof api>;

const MEMBERS: FamilyMember[] = [
  {
    id: 'm1',
    name: 'Aarav',
    relation: 'Self',
    area: 'Connaught Place, Delhi',
    city: 'Delhi',
    lat: 28.6139,
    lon: 77.209,
    aqi: 186,
    pm25: 72,
    weather: { temperature: 16, humidity: 68, windSpeed: 6, condition: 'Fog / Haze' },
    uv: { index: 3.4, maxIndex: 5.0, level: 'Moderate' },
  },
];

describe('IndiaAQIMap', () => {
  let getContextSpy: jest.SpyInstance;

  beforeEach(() => {
    jest.clearAllMocks();
    const mockGrad = { addColorStop: jest.fn() };
    const mockCtx = {
      clearRect: jest.fn(),
      createRadialGradient: jest.fn(() => mockGrad),
      beginPath: jest.fn(),
      arc: jest.fn(),
      fill: jest.fn(),
      fillStyle: '',
    };
    getContextSpy = jest
      .spyOn(HTMLCanvasElement.prototype, 'getContext')
      .mockReturnValue(mockCtx as unknown as CanvasRenderingContext2D);
  });

  afterEach(() => {
    getContextSpy.mockRestore();
  });

  it('renders live Leaflet map, fetches Open-Meteo heatmap, toggles heatmap, and handles pin click', async () => {
    jest.useFakeTimers();
    mockedApi.fetchIndiaHeatmap.mockResolvedValueOnce({
      timestamp: '2026-01-01T00:00:00Z',
      source: 'open-meteo-live',
      points: [
        { city: 'Delhi', lat: 28.6139, lon: 77.209, aqi: 186, pm25: 72, pm10: 140 },
        { city: 'Mumbai', lat: 19.076, lon: 72.8777, aqi: 112, pm25: 41, pm10: 84 },
      ],
    });

    const onSelect = jest.fn();
    render(
      <ThemeProvider theme={zephyrTheme}>
        <IndiaAQIMap members={MEMBERS} selectedMemberId="m1" onSelectMember={onSelect} />
      </ThemeProvider>,
    );

    act(() => {
      jest.advanceTimersByTime(350);
    });
    jest.useRealTimers();

    expect(screen.getByText(/India Live AQI Heatmap/i)).toBeInTheDocument();
    await waitFor(() => {
      expect(screen.getByText('Live · Open-Meteo')).toBeInTheDocument();
    });

    const pin = screen.getByRole('button');
    fireEvent.click(pin);
    expect(onSelect).toHaveBeenCalledWith('m1');

    const toggle = screen.getByLabelText('Toggle AQI heatmap');
    fireEvent.click(toggle);
  });

  it('falls back gracefully on API error and renders light mode tiles', async () => {
    mockedApi.fetchIndiaHeatmap.mockRejectedValueOnce(new Error('offline'));
    render(
      <ThemeProvider theme={getZephyrTheme('light')}>
        <IndiaAQIMap members={MEMBERS} selectedMemberId={null} onSelectMember={jest.fn()} />
      </ThemeProvider>,
    );
    await waitFor(() => {
      expect(screen.getByTestId('tile-layer')).toHaveAttribute(
        'data-url',
        expect.stringContaining('openstreetmap.org'),
      );
    });
  });
});
