import { render, screen, waitFor } from '@testing-library/react';
import App from './App';

jest.mock('react-countup', () => ({
  __esModule: true,
  default: ({ end }: { end: number }) => <span>{end}</span>,
}));

jest.mock('react-type-animation', () => ({
  TypeAnimation: () => <span>daily routines</span>,
}));

beforeAll(() => {
  global.IntersectionObserver = class IntersectionObserver {
    observe() {}
    unobserve() {}
    disconnect() {}
  } as unknown as typeof IntersectionObserver;
});

describe('App', () => {
  it('renders Navbar and HomePage by default', async () => {
    render(<App />);
    await waitFor(
      () => {
        expect(screen.getByText(/Talk to Zephyr/i)).toBeInTheDocument();
      },
      { timeout: 5000 },
    );
  });
});
