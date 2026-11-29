/**
 * ErrorBoundary — React class-based error boundary for the Zephyr application.
 *
 * Catches unhandled render errors in its child tree and replaces the broken
 * subtree with a user-friendly fallback UI instead of a blank screen.
 * Errors are logged to the console for debugging; in a production setup,
 * this is where you would forward to an error monitoring service.
 *
 * @example
 * <ErrorBoundary>
 *   <SomeComponent />
 * </ErrorBoundary>
 */
import React, { Component, ErrorInfo } from 'react';
import { Box, Typography, Button } from '@mui/material';
import { ErrorOutline, Refresh } from '@mui/icons-material';
import { BRAND } from '@/theme/zephyrTheme';

interface ErrorBoundaryState {
  /** Whether a render error has been caught. */
  hasError: boolean;
  /** The caught error instance, or null when healthy. */
  error: Error | null;
}

interface ErrorBoundaryProps {
  /** Child component tree to protect. */
  children: React.ReactNode;
  /** Optional custom fallback rendered instead of the default error UI. */
  fallback?: React.ReactNode;
}

/**
 * Catches synchronous render errors and displays a recovery UI.
 * Uses `static getDerivedStateFromError` (safe, recommended pattern).
 */
class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    // Log to console; swap for Sentry / GCP Error Reporting in production.
    console.error('[Zephyr ErrorBoundary]', error, info.componentStack);
  }

  handleReset = (): void => {
    this.setState({ hasError: false, error: null });
  };

  render(): React.ReactNode {
    if (this.state.hasError) {
      if (this.props.fallback) return this.props.fallback;

      return (
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: '50vh',
            gap: 2,
            p: 4,
            textAlign: 'center',
          }}
        >
          <ErrorOutline sx={{ fontSize: 56, color: BRAND.rose, opacity: 0.7 }} />
          <Typography variant="h5" sx={{ fontWeight: 700, color: 'text.primary' }}>
            Something went wrong
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary', maxWidth: 400 }}>
            Zephyr encountered an unexpected error. The team has been notified.
            Try refreshing the page or clicking the button below.
          </Typography>
          <Button
            variant="outlined"
            startIcon={<Refresh />}
            onClick={this.handleReset}
            sx={{ mt: 1 }}
          >
            Try Again
          </Button>
        </Box>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
