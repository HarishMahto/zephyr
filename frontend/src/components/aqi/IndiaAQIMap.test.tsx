import { render, screen, fireEvent } from '@testing-library/react';
import { ThemeProvider } from '@mui/material/styles';
import zephyrTheme, { getZephyrTheme } from '@/theme/zephyrTheme';
import IndiaAQIMap, { projectIndiaCoords } from './IndiaAQIMap';
import type { FamilyMember } from '@/types';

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
  it('projects India coordinates within SVG bounds', () => {
    const pt = projectIndiaCoords(28.6139, 77.209);
    expect(pt.x).toBeGreaterThan(10);
    expect(pt.x).toBeLessThan(490);
    expect(pt.y).toBeGreaterThan(10);
    expect(pt.y).toBeLessThan(550);
  });

  it('renders map, toggles heatmap, and handles pin click/keyboard', () => {
    const onSelect = jest.fn();
    render(
      <ThemeProvider theme={zephyrTheme}>
        <IndiaAQIMap members={MEMBERS} selectedMemberId="m1" onSelectMember={onSelect} />
      </ThemeProvider>,
    );

    expect(screen.getByText(/India AQI Heatmap/i)).toBeInTheDocument();
    expect(screen.getByText(/Delhi · 186/i)).toBeInTheDocument();

    const pin = screen.getByLabelText(/Open dashboard for Aarav/i);
    fireEvent.click(pin);
    expect(onSelect).toHaveBeenCalledWith('m1');

    fireEvent.keyDown(pin, { key: 'Enter' });
    expect(onSelect).toHaveBeenCalledTimes(2);

    const toggle = screen.getByLabelText('Toggle AQI heatmap');
    fireEvent.click(toggle);
  });

  it('renders cleanly in light mode', () => {
    render(
      <ThemeProvider theme={getZephyrTheme('light')}>
        <IndiaAQIMap members={MEMBERS} selectedMemberId={null} onSelectMember={jest.fn()} />
      </ThemeProvider>,
    );
    expect(screen.getByText('1 family locations tracked')).toBeInTheDocument();
  });
});
