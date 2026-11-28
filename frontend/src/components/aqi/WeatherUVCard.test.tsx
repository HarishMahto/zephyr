import { render, screen } from '@testing-library/react';
import { ThemeProvider } from '@mui/material/styles';
import zephyrTheme, { getZephyrTheme } from '@/theme/zephyrTheme';
import WeatherUVCard from './WeatherUVCard';

describe('WeatherUVCard', () => {
  it('renders weather and UV metrics for a city', () => {
    render(
      <ThemeProvider theme={zephyrTheme}>
        <WeatherUVCard
          city="Delhi"
          weather={{ temperature: 17.5, humidity: 65, windSpeed: 8.2, condition: 'Fog / Haze' }}
          uv={{ index: 4.5, maxIndex: 6.2, level: 'Moderate' }}
        />
      </ThemeProvider>,
    );

    expect(screen.getByText('Weather & UV Radiation')).toBeInTheDocument();
    expect(screen.getByText('17.5°C')).toBeInTheDocument();
    expect(screen.getByText('65%')).toBeInTheDocument();
    expect(screen.getByText('8.2 km/h')).toBeInTheDocument();
    expect(screen.getByText('Fog / Haze')).toBeInTheDocument();
    expect(screen.getByText('UV Index: 4.5')).toBeInTheDocument();
    expect(screen.getByText('Moderate · Max 6.2')).toBeInTheDocument();
  });

  it('renders fallback defaults and high/extreme UV levels in light mode', () => {
    render(
      <ThemeProvider theme={getZephyrTheme('light')}>
        <>
          <WeatherUVCard city="Mumbai" />
          <WeatherUVCard
            city="Chennai"
            weather={{ temperature: 32, humidity: 70, windSpeed: 14, condition: 'Clear Sky' }}
            uv={{ index: 11.5, maxIndex: 12.0, level: 'Extreme' }}
          />
          <WeatherUVCard
            city="Jaipur"
            weather={{ temperature: 25, humidity: 40, windSpeed: 6, condition: 'Clear Sky' }}
            uv={{ index: 8.5, maxIndex: 9.0, level: 'Very High' }}
          />
          <WeatherUVCard
            city="Shimla"
            weather={{ temperature: 10, humidity: 50, windSpeed: 4, condition: 'Clear Sky' }}
            uv={{ index: 1.5, maxIndex: 2.0, level: 'Low' }}
          />
          <WeatherUVCard
            city="Pune"
            weather={{ temperature: 26, humidity: 45, windSpeed: 9, condition: 'Clear Sky' }}
            uv={{ index: 6.8, maxIndex: 7.5, level: 'High' }}
          />
        </>
      </ThemeProvider>,
    );

    expect(screen.getByText('UV Index: 11.5')).toBeInTheDocument();
    expect(screen.getByText('UV Index: 8.5')).toBeInTheDocument();
    expect(screen.getByText('UV Index: 1.5')).toBeInTheDocument();
    expect(screen.getByText('UV Index: 6.8')).toBeInTheDocument();
  });
});
