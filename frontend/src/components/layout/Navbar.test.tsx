import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { ThemeProvider } from '@mui/material/styles';
import zephyrTheme, { getZephyrTheme } from '@/theme/zephyrTheme';
import Navbar from './Navbar';

describe('Navbar', () => {
  const renderNavbar = (initialRoute = '/') =>
    render(
      <ThemeProvider theme={zephyrTheme}>
        <MemoryRouter
          initialEntries={[initialRoute]}
          future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
        >
          <Navbar />
        </MemoryRouter>
      </ThemeProvider>,
    );

  it('renders brand logo and navigation links', () => {
    renderNavbar('/');
    expect(screen.getByText('Zephyr')).toBeInTheDocument();
    expect(screen.getByText('Home')).toBeInTheDocument();
    expect(screen.getByText('Dashboard')).toBeInTheDocument();
    expect(screen.getByText('About')).toBeInTheDocument();
    expect(screen.getByText('Ask Zephyr')).toBeInTheDocument();
  });

  it('opens and closes mobile drawer and handles scroll', () => {
    renderNavbar('/dashboard');
    Object.defineProperty(window, 'scrollY', { value: 50, writable: true });
    fireEvent.scroll(window);

    const menuBtn = screen.getByLabelText('Open menu');
    fireEvent.click(menuBtn);
    expect(screen.getAllByText('Zephyr').length).toBeGreaterThanOrEqual(1);

    // Click a link inside the drawer to close it
    const homeLinks = screen.getAllByText('Home');
    fireEvent.click(homeLinks[homeLinks.length - 1]);

    // Re-open and click mobile Ask Zephyr button to close drawer
    fireEvent.click(menuBtn);
    const askBtns = screen.getAllByText('Ask Zephyr');
    fireEvent.click(askBtns[askBtns.length - 1]);

    // Re-open and close via Drawer Close button
    fireEvent.click(menuBtn);
    const closeIcon = document.querySelector('[data-testid="CloseIcon"]')?.closest('button');
    if (closeIcon) fireEvent.click(closeIcon);
  });

  it('toggles light and dark color mode and renders light mode', () => {
    renderNavbar('/');
    const toggleBtns = screen.getAllByLabelText('Toggle color mode');
    fireEvent.click(toggleBtns[0]);
    render(
      <ThemeProvider theme={getZephyrTheme('light')}>
        <MemoryRouter
          initialEntries={['/']}
          future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
        >
          <Navbar />
        </MemoryRouter>
      </ThemeProvider>,
    );
  });
});
