import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { ThemeProvider } from '@mui/material/styles';
import zephyrTheme from '@/theme/zephyrTheme';
import ChatWindow from './ChatWindow';
import { useChatStore } from '@/store/chatStore';
import { useAQIStore } from '@/store/aqiStore';

describe('ChatWindow', () => {
  beforeEach(() => {
    Element.prototype.scrollIntoView = jest.fn();
    Object.assign(navigator, {
      clipboard: { writeText: jest.fn().mockResolvedValue(undefined) },
    });
    useAQIStore.setState({ data: null, isLoading: false, error: null });
    useChatStore.setState({
      messages: [],
      draftText: '',
      isLoading: false,
      error: null,
      sendMessage: jest.fn().mockResolvedValue(undefined),
      clearChat: jest.fn(),
    });
  });

  it('renders empty state with suggested prompts', () => {
    render(
      <ThemeProvider theme={zephyrTheme}>
        <ChatWindow />
      </ThemeProvider>,
    );
    expect(screen.getByText(/Hi! I'm Zephyr/i)).toBeInTheDocument();
    const promptChip = screen.getByText(/Best morning routine for high AQI days/i);
    fireEvent.click(promptChip);
    const input = screen.getByPlaceholderText(/Ask about air quality/i) as HTMLInputElement;
    expect(input.value).toContain('Best morning routine');
  });

  it('sends message on Enter and clears chat', () => {
    const sendMessage = jest.fn().mockResolvedValue(undefined);
    const clearChat = jest.fn();
    useChatStore.setState({ sendMessage, clearChat });

    render(
      <ThemeProvider theme={zephyrTheme}>
        <ChatWindow />
      </ThemeProvider>,
    );

    const input = screen.getByPlaceholderText(/Ask about air quality/i);
    fireEvent.change(input, { target: { value: 'Hello Zephyr' } });
    fireEvent.keyDown(input, { key: 'Enter', shiftKey: false });
    expect(sendMessage).toHaveBeenCalledWith('Hello Zephyr', undefined, undefined);

    fireEvent.click(screen.getByLabelText('Clear chat'));
    expect(clearChat).toHaveBeenCalledTimes(1);
  });

  it('renders messages and copies assistant message', async () => {
    useAQIStore.setState({
      data: {
        city: 'Delhi',
        aqi: 180,
        dominantPollutant: 'pm25',
        timestamp: new Date().toISOString(),
        pollutants: {},
      },
    });
    useChatStore.setState({
      messages: [
        { id: '1', sender: 'user', text: 'Hi', timestamp: new Date() },
        {
          id: '2',
          sender: 'assistant',
          text: 'Hello! Stay safe.',
          timestamp: new Date(),
          sources: [{ title: 'WHO Air Quality', url: 'https://www.who.int' }],
        },
        { id: '3', sender: 'assistant', text: '', timestamp: new Date(), isStreaming: true },
      ],
    });

    const { unmount } = render(
      <ThemeProvider theme={zephyrTheme}>
        <ChatWindow />
      </ThemeProvider>,
    );

    expect(screen.getByText('AQI 180 · Delhi')).toBeInTheDocument();
    expect(screen.getByText('Hi')).toBeInTheDocument();
    expect(screen.getByText('Hello! Stay safe.')).toBeInTheDocument();
    expect(screen.getByText('WHO Air Quality')).toBeInTheDocument();

    fireEvent.click(screen.getByLabelText('Copy message'));
    expect(navigator.clipboard.writeText).toHaveBeenCalledWith('Hello! Stay safe.');
    await waitFor(() => {
      expect(screen.getByLabelText('Copied message')).toBeInTheDocument();
    });
    unmount();
  });
});
