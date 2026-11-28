import { render, screen, fireEvent } from '@testing-library/react';
import { ThemeProvider } from '@mui/material/styles';
import zephyrTheme, { getZephyrTheme } from '@/theme/zephyrTheme';
import ProfileSetup from './ProfileSetup';
import { useProfileStore } from '@/store/profileStore';

describe('ProfileSetup', () => {
  beforeEach(() => {
    useProfileStore.getState().clearProfile();
  });

  it('completes all 4 steps and saves profile', () => {
    const onComplete = jest.fn();
    render(
      <ThemeProvider theme={zephyrTheme}>
        <ProfileSetup onComplete={onComplete} />
      </ThemeProvider>,
    );

    // Step 1: Location
    const cityInput = screen.getByPlaceholderText(/Delhi, Mumbai/i);
    fireEvent.change(cityInput, { target: { value: 'Delhi' } });
    fireEvent.click(screen.getByText('Next'));

    // Step 2: Household
    expect(screen.getByText('Tell us about your household')).toBeInTheDocument();
    fireEvent.click(screen.getByText(/Children under 12/i));
    fireEvent.click(screen.getByText(/Elderly \(60\+\)/i));
    fireEvent.click(screen.getByText('Next'));

    // Step 3: Lifestyle
    expect(screen.getByText('Daily commute & heating')).toBeInTheDocument();
    fireEvent.click(screen.getByText('Bicycle'));
    fireEvent.click(screen.getByText('Electric'));
    fireEvent.click(screen.getByText('Next'));

    // Step 4: Concerns (toggle on and off)
    expect(screen.getByText('What matters most to you?')).toBeInTheDocument();
    fireEvent.click(screen.getByText('Indoor air quality'));
    fireEvent.click(screen.getByText('Indoor air quality'));
    fireEvent.click(screen.getByText('Outdoor exercise'));
    fireEvent.click(screen.getByText('Save Profile'));

    expect(onComplete).toHaveBeenCalledTimes(1);
    expect(useProfileStore.getState().profile?.city).toBe('Delhi');
    expect(useProfileStore.getState().profile?.commuteType).toBe('bike');
  });

  it('allows navigating back and renders in light mode', () => {
    render(
      <ThemeProvider theme={getZephyrTheme('light')}>
        <ProfileSetup />
      </ThemeProvider>,
    );
    fireEvent.change(screen.getByPlaceholderText(/Delhi, Mumbai/i), { target: { value: 'Pune' } });
    fireEvent.click(screen.getByText('Next'));
    fireEvent.click(screen.getByText('Back'));
    expect(screen.getByText('Where are you located?')).toBeInTheDocument();
  });
});
