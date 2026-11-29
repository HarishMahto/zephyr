import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { ThemeProvider } from '@mui/material/styles';
import zephyrTheme from '@/theme/zephyrTheme';
import ErrorBoundary from './ErrorBoundary';

const ProblemChild: React.FC<{ shouldThrow: boolean }> = ({ shouldThrow }) => {
  if (shouldThrow) {
    throw new Error('Test render boom');
  }
  return <div>Healthy content</div>;
};

describe('ErrorBoundary', () => {
  let consoleSpy: jest.SpyInstance;

  beforeEach(() => {
    consoleSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
  });

  afterEach(() => {
    consoleSpy.mockRestore();
  });

  it('renders children when no error occurs', () => {
    render(
      <ThemeProvider theme={zephyrTheme}>
        <ErrorBoundary>
          <ProblemChild shouldThrow={false} />
        </ErrorBoundary>
      </ThemeProvider>,
    );
    expect(screen.getByText('Healthy content')).toBeInTheDocument();
  });

  it('catches errors, shows default fallback, and recovers on Try Again', () => {
    const { rerender } = render(
      <ThemeProvider theme={zephyrTheme}>
        <ErrorBoundary>
          <ProblemChild shouldThrow />
        </ErrorBoundary>
      </ThemeProvider>,
    );

    expect(screen.getByText('Something went wrong')).toBeInTheDocument();
    expect(consoleSpy).toHaveBeenCalled();

    rerender(
      <ThemeProvider theme={zephyrTheme}>
        <ErrorBoundary>
          <ProblemChild shouldThrow={false} />
        </ErrorBoundary>
      </ThemeProvider>,
    );

    fireEvent.click(screen.getByRole('button', { name: /Try Again/i }));
    expect(screen.getByText('Healthy content')).toBeInTheDocument();
  });

  it('renders custom fallback when provided', () => {
    render(
      <ThemeProvider theme={zephyrTheme}>
        <ErrorBoundary fallback={<div>Custom error panel</div>}>
          <ProblemChild shouldThrow />
        </ErrorBoundary>
      </ThemeProvider>,
    );

    expect(screen.getByText('Custom error panel')).toBeInTheDocument();
  });
});
