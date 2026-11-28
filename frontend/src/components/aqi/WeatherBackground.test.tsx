import { render, screen } from '@testing-library/react';
import { ThemeProvider } from '@mui/material/styles';
import zephyrTheme, { getZephyrTheme } from '@/theme/zephyrTheme';
import WeatherBackground, { resolveWeatherScene } from './WeatherBackground';

describe('WeatherBackground', () => {
  it('resolves all weather conditions to expected scenes', () => {
    expect(resolveWeatherScene('Thunderstorm', 10)).toBe('storm');
    expect(resolveWeatherScene('Rain', 8)).toBe('rain');
    expect(resolveWeatherScene('Clear Sky', 22)).toBe('windy');
    expect(resolveWeatherScene('Fog / Haze', 4)).toBe('fog');
    expect(resolveWeatherScene('Clear Sky', 5)).toBe('sunny');
    expect(resolveWeatherScene('Partly Cloudy', 7)).toBe('cloudy');
  });

  it('renders animated scenes in both dark and light mode', () => {
    const conditions = [
      { condition: 'Rain', wind: 6, id: 'weather-bg-rain' },
      { condition: 'Thunderstorm', wind: 18, id: 'weather-bg-storm' },
      { condition: 'Clear Sky', wind: 20, id: 'weather-bg-windy' },
      { condition: 'Clear Sky', wind: 4, id: 'weather-bg-sunny' },
      { condition: 'Fog / Haze', wind: 3, id: 'weather-bg-fog' },
      { condition: 'Cloudy', wind: 5, id: 'weather-bg-cloudy' },
    ];

    render(
      <ThemeProvider theme={zephyrTheme}>
        <>
          {conditions.map((c) => (
            <WeatherBackground key={c.id} condition={c.condition} windSpeed={c.wind} />
          ))}
        </>
      </ThemeProvider>,
    );

    conditions.forEach((c) => {
      expect(screen.getByTestId(c.id)).toBeInTheDocument();
    });

    render(
      <ThemeProvider theme={getZephyrTheme('light')}>
        <>
          <WeatherBackground condition="Rain" windSpeed={5} />
          <WeatherBackground condition="Clear Sky" windSpeed={5} />
          <WeatherBackground condition="Fog / Haze" windSpeed={3} />
          <WeatherBackground condition="Cloudy" windSpeed={5} />
          <WeatherBackground condition="Clear Sky" windSpeed={20} />
        </>
      </ThemeProvider>,
    );
  });
});
