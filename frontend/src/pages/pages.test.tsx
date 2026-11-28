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
      <MemoryRouter>{ui}</MemoryRouter>
    </ThemeProvider>,
  );

describe('Pages', () => {
  beforeEach(() => {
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

  it('renders DashboardPage onboarding when profile incomplete', () => {
    useProfileStore.setState({ profile: null, isComplete: false });
    wrap(<DashboardPage />);
    expect(screen.getByText(/Set up/i)).toBeInTheDocument();
  });

  it('renders DashboardPage dashboard and switches tabs when profile complete', () => {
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
    expect(screen.getByText('Air Quality Dashboard')).toBeInTheDocument();

    fireEvent.click(screen.getByText(/Indoor Air Guide/i));
    expect(screen.getByText(/Complete Indoor Air Quality Guide/i)).toBeInTheDocument();

    fireEvent.click(screen.getByText('Edit Profile'));
    expect(screen.getByText(/Where are you located/i)).toBeInTheDocument();
  });

  it('renders ChatPage', () => {
    wrap(<ChatPage />);
    expect(screen.getByText('Zephyr Assistant')).toBeInTheDocument();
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
