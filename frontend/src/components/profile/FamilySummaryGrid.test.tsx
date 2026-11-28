import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { ThemeProvider } from '@mui/material/styles';
import zephyrTheme from '@/theme/zephyrTheme';
import FamilySummaryGrid from './FamilySummaryGrid';
import { useFamilyStore } from '@/store/familyStore';
import * as api from '@/services/api';

jest.mock('@/services/api');
const mockedApi = api as jest.Mocked<typeof api>;

describe('FamilySummaryGrid', () => {
  beforeEach(() => {
    localStorage.clear();
    jest.clearAllMocks();
    mockedApi.fetchAQI.mockResolvedValue({
      city: 'Delhi',
      aqi: 180,
      dominantPollutant: 'pm25',
      timestamp: new Date().toISOString(),
      pollutants: { pm25: 70 },
    });
  });

  it('renders member cards, selects member, refreshes, adds, and removes member', async () => {
    const onSelect = jest.fn();
    const members = useFamilyStore.getState().members;

    render(
      <ThemeProvider theme={zephyrTheme}>
        <FamilySummaryGrid
          members={members}
          selectedMemberId={members[0].id}
          onSelectMember={onSelect}
        />
      </ThemeProvider>,
    );

    expect(screen.getByText('Family Members Air Quality Summary')).toBeInTheDocument();

    // Select first card
    const firstCard = screen.getByLabelText(`Open dashboard for ${members[0].name} in ${members[0].area}`);
    fireEvent.click(firstCard);
    expect(onSelect).toHaveBeenCalledWith(members[0].id);

    fireEvent.keyDown(firstCard, { key: 'Enter' });
    expect(onSelect).toHaveBeenCalledTimes(2);

    // Click Refresh All
    fireEvent.click(screen.getByText('Refresh All'));
    await waitFor(() => {
      expect(mockedApi.fetchAQI).toHaveBeenCalled();
    });

    // Open Add Member dialog, add a member, and also test Cancel
    fireEvent.click(screen.getByText('Add Member'));
    fireEvent.change(screen.getByPlaceholderText(/Grandma, Ananya/i), { target: { value: 'Meera' } });
    fireEvent.change(screen.getByPlaceholderText(/Parents, Child, Spouse/i), { target: { value: 'Mother' } });
    fireEvent.click(screen.getAllByText('Add Member')[1]);
    expect(useFamilyStore.getState().members.some((m) => m.name === 'Meera')).toBe(true);

    // Open again and Cancel
    fireEvent.click(screen.getAllByText('Add Member')[0]);
    fireEvent.click(screen.getByText('Cancel'));

    // Remove a member
    const removeBtn = screen.getByLabelText(`Remove ${members[1].name}`);
    fireEvent.click(removeBtn);
  });
});
