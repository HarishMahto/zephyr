import { render, screen, fireEvent } from '@testing-library/react';
import { ThemeProvider } from '@mui/material/styles';
import zephyrTheme from '@/theme/zephyrTheme';
import AQICard from './AQICard';
import { useAQIStore } from '@/store/aqiStore';
import { useProfileStore } from '@/store/profileStore';

jest.mock('react-countup', () => ({
  __esModule: true,
  default: ({ end }: { end: number }) => <span>{end}</span>,
}));

describe('AQICard', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    useProfileStore.setState({ profile: null, isComplete: false });
  });

  it('renders loading skeleton when loading without data', () => {
    useAQIStore.setState({
      data: null,
      isLoading: true,
      error: null,
      loadAQI: jest.fn(),
    });
    const { container } = render(
      <ThemeProvider theme={zephyrTheme}>
        <AQICard />
      </ThemeProvider>,
    );
    expect(container.querySelectorAll('.MuiSkeleton-root').length).toBeGreaterThan(0);
  });

  it('renders error message when error without data', () => {
    useAQIStore.setState({
      data: null,
      isLoading: false,
      error: 'Service unavailable',
      loadAQI: jest.fn(),
    });
    render(
      <ThemeProvider theme={zephyrTheme}>
        <AQICard />
      </ThemeProvider>,
    );
    expect(screen.getByText(/Service unavailable/)).toBeInTheDocument();
  });

  it('renders AQI data, pollutants, and handles refresh', () => {
    const loadAQI = jest.fn();
    useAQIStore.setState({
      data: {
        city: 'Delhi',
        aqi: 178,
        dominantPollutant: 'pm25',
        timestamp: new Date().toISOString(),
        pollutants: { pm25: 68.4, pm10: 142.1 },
      },
      isLoading: false,
      error: null,
      loadAQI,
    });

    render(
      <ThemeProvider theme={zephyrTheme}>
        <AQICard />
      </ThemeProvider>,
    );

    expect(screen.getByText('Delhi')).toBeInTheDocument();
    expect(screen.getByText('178')).toBeInTheDocument();
    expect(screen.getByText('Unhealthy')).toBeInTheDocument();

    fireEvent.click(screen.getByLabelText('Refresh air quality data'));
    expect(loadAQI).toHaveBeenCalledWith('Delhi');
  });

  it('shows Updating chip when refreshing with existing data and handles low pollutant values', () => {
    useAQIStore.setState({
      data: {
        city: 'Pune',
        aqi: 42,
        dominantPollutant: 'pm25',
        timestamp: new Date().toISOString(),
        pollutants: { pm25: 10.5, unknown_key: 1 },
      },
      isLoading: true,
      error: null,
      loadAQI: jest.fn(),
    });

    render(
      <ThemeProvider theme={zephyrTheme}>
        <AQICard />
      </ThemeProvider>,
    );

    expect(screen.getByText('Updating...')).toBeInTheDocument();
    expect(screen.getByText('Good')).toBeInTheDocument();
  });
});
