import React from 'react';
import { render, screen } from '@testing-library/react';
import { ThemeProvider } from '@mui/material/styles';
import zephyrTheme from '@/theme/zephyrTheme';
import TipCard from './TipCard';
import type { Tip } from '@/types';

const renderWithTheme = (ui: React.ReactElement) =>
  render(<ThemeProvider theme={zephyrTheme}>{ui}</ThemeProvider>);

describe('TipCard', () => {
  const baseTip: Tip = {
    id: '1',
    category: 'morning',
    title: 'Check AQI before opening windows',
    description: 'Keep windows closed during peak morning smog.',
    impact: 'Reduces indoor PM2.5 by 40%',
    co2Saved: 150,
    difficulty: 'easy',
    tags: ['morning', 'indoor', 'smog'],
  };

  it('renders tip title, description, impact, co2Saved, and tags', () => {
    renderWithTheme(<TipCard tip={baseTip} index={0} />);
    expect(screen.getByText('Check AQI before opening windows')).toBeInTheDocument();
    expect(screen.getByText('Keep windows closed during peak morning smog.')).toBeInTheDocument();
    expect(screen.getByText('Reduces indoor PM2.5 by 40%')).toBeInTheDocument();
    expect(screen.getByText(/Saves ~150g CO₂ per day/)).toBeInTheDocument();
    expect(screen.getByText('#morning')).toBeInTheDocument();
    expect(screen.getByText('easy')).toBeInTheDocument();
  });

  it('renders without co2Saved when omitted', () => {
    const tipNoCo2: Tip = { ...baseTip, category: 'health', co2Saved: undefined, difficulty: 'hard' };
    renderWithTheme(<TipCard tip={tipNoCo2} />);
    expect(screen.queryByText(/Saves ~/)).not.toBeInTheDocument();
    expect(screen.getByText('Health')).toBeInTheDocument();
  });

  it('renders indoor, commute, and sustainable categories', () => {
    renderWithTheme(
      <>
        <TipCard tip={{ ...baseTip, category: 'indoor', difficulty: 'medium' }} />
        <TipCard tip={{ ...baseTip, category: 'commute' }} />
        <TipCard tip={{ ...baseTip, category: 'sustainable' }} />
      </>,
    );
    expect(screen.getByText('Indoor Air')).toBeInTheDocument();
    expect(screen.getByText('Commute')).toBeInTheDocument();
    expect(screen.getByText('Sustainable')).toBeInTheDocument();
  });
});
