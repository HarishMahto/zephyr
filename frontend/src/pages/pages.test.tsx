import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { ThemeProvider } from '@mui/material/styles';
import zephyrTheme, { getZephyrTheme } from '@/theme/zephyrTheme';
import HomePage from './HomePage';
import DashboardPage from './DashboardPage';
import ChatPage from './ChatPage';
import AboutPage from './AboutPage';
import { useProfileStore } from '@/store/profileStore';
import { useAQIStore } from '@/store/aqiStore';
import { useChatStore } from '@/store/chatStore';
import { useFamilyStore } from '@/store/familyStore';
import * as api from '@/services/api';

jest.mock('@/services/api');
const mockedApi = api as jest.Mocked<typeof api>;

jest.mock('react-countup', () => ({
  __esModule: true,
  default: ({ end }: { end: number }) => <span>{end}</span>,
}));

jest.mock('react-type-animation', () => ({
  TypeAnimation: () => <span>daily routines</span>,
}));

// IntersectionObserver mock for framer-motion whileInView
beforeAll(() => {
  global.IntersectionObserver = class IntersectionObserver {
    observe() {}
    unobserve() {}
    disconnect() {}
  } as unknown as typeof IntersectionObserver;
  Element.prototype.scrollIntoView = jest.fn();
});

const wrap = (ui: React.ReactElement, mode: 'dark' | 'light' = 'dark') =>
  render(
    <ThemeProvider theme={mode === 'light' ? getZephyrTheme('light') : zephyrTheme}>
      <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        {ui}
      </MemoryRouter>
    </ThemeProvider>,
  );

describe('Pages', () => {
  beforeEach(() => {
    mockedApi.fetchIndiaHeatmap.mockResolvedValue({
      timestamp: '2026-01-01T00:00:00Z',
      source: 'open-meteo-live',
      points: [{ city: 'Delhi', lat: 28.6139, lon: 77.209, aqi: 186, pm25: 72, pm10: 140 }],
    });
    useAQIStore.setState({
      data: {
        city: 'Delhi',
        aqi: 150,
        dominantPollutant: 'pm25',
        timestamp: new Date().toISOString(),
        pollutants: { pm25: 55 },
      },
      isLoading: false,
      error: null,
      loadAQI: jest.fn(),
    });
    useChatStore.setState({
      messages: [],
      draftText: '',
      isLoading: false,
      error: null,
      sendMessage: jest.fn(),
      clearChat: jest.fn(),
    });
  });

  it('renders HomePage', () => {
    wrap(<HomePage />);
    expect(screen.getByText(/Talk to Zephyr/i)).toBeInTheDocument();
    expect(screen.getByText(/View AQI Dashboard/i)).toBeInTheDocument();
  });

  it('renders DashboardPage summary view by default and opens member dashboard on click', () => {
    useProfileStore.setState({ profile: null, isComplete: false });
    useFamilyStore.setState({ selectedMemberId: null });
    wrap(<DashboardPage />);
    expect(screen.getByText('Family Summary Dashboard')).toBeInTheDocument();
    expect(screen.getByText(/India Live AQI Heatmap/i)).toBeInTheDocument();

    // Open Setup Profile from Summary View, save it, and verify return to dashboard
    useProfileStore.setState({ profile: null, isComplete: false });
    fireEvent.click(screen.getByText('Setup Profile'));
    fireEvent.change(screen.getByPlaceholderText(/Delhi, Mumbai/i), { target: { value: 'Delhi' } });
    fireEvent.click(screen.getByText('Next'));
    fireEvent.click(screen.getByText('Next'));
    fireEvent.click(screen.getByText('Next'));
    fireEvent.click(screen.getByText('Save Profile'));
    expect(screen.getByText('Family Summary Dashboard')).toBeInTheDocument();

    // Click a member card in Summary View to open Member Detail Dashboard
    const members = useFamilyStore.getState().members;
    const cardBtn = screen.getAllByLabelText(`Open dashboard for ${members[0].name} in ${members[0].area}`)[0];
    fireEvent.click(cardBtn);
    expect(screen.getByText(`${members[0].name}'s Area Dashboard`)).toBeInTheDocument();

    // Go back to Summary View and click a map pin
    fireEvent.click(screen.getByText('Back to Family Summary'));
    const mapPins = screen.getAllByTestId('circle-marker').filter((el: HTMLElement) => el.getAttribute('role') === 'button');
    fireEvent.click(mapPins[0]);
    expect(screen.getByText(`${members[0].name}'s Area Dashboard`)).toBeInTheDocument();

    // Click Edit Profile inside Member Detail View and complete it
    fireEvent.click(screen.getByText('Edit Profile'));
    expect(screen.getByText(/Where are you located/i)).toBeInTheDocument();
  });

  it('renders Member Detail Dashboard and switches tabs when a member is selected', () => {
    const members = useFamilyStore.getState().members;
    useFamilyStore.setState({ selectedMemberId: members[0].id });
    useProfileStore.setState({
      profile: {
        city: 'Delhi',
        familySize: 4,
        hasChildren: true,
        hasElderly: false,
        commuteType: 'public',
        heatingType: 'gas',
        isWFH: false,
        lifestyle: 'moderate',
        concerns: [],
      },
      isComplete: true,
    });
    wrap(<DashboardPage />);
    expect(screen.getByText(`${members[0].name}'s Area Dashboard`)).toBeInTheDocument();

    fireEvent.click(screen.getByText(/Indoor Air Guide/i));
    expect(screen.getByText(/Complete Indoor Air Quality Guide/i)).toBeInTheDocument();

    fireEvent.click(screen.getByText('Back to Family Summary'));
    expect(screen.getByText('Family Summary Dashboard')).toBeInTheDocument();
  });

  it('renders ChatPage and lets sidebar quick prompts populate chat input', () => {
    wrap(<ChatPage />);
    expect(screen.getByText('Zephyr Assistant')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Use prompt: What mask should I buy/i }));
    const input = screen.getByPlaceholderText(/Ask about air quality/i) as HTMLInputElement;
    expect(input.value).toBe('What mask should I buy for PM2.5?');
  });

  it('renders AboutPage', () => {
    wrap(<AboutPage />);
    expect(screen.getByText(/Technology Stack/i)).toBeInTheDocument();
    expect(screen.getByText(/Data Sources/i)).toBeInTheDocument();
  });

  it('renders HomePage and ChatPage in light mode', () => {
    wrap(<HomePage />, 'light');
    wrap(<ChatPage />, 'light');
    expect(screen.getAllByText(/Talk to Zephyr/i).length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText('Zephyr Assistant')).toBeInTheDocument();
  });
});
