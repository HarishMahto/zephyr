import '@testing-library/jest-dom';

jest.mock('@/config/env', () => ({
  API_BASE_URL: '/api',
  GOOGLE_MAPS_API_KEY: '',
}));

jest.mock('framer-motion', () => {
  const React = require('react');
  const strip = (props: Record<string, unknown>) => {
    const {
      initial: _i,
      animate: _a,
      exit: _e,
      transition: _t,
      whileHover: _wh,
      whileInView: _wiv,
      viewport: _vp,
      layout: _l,
      ...rest
    } = props;
    return rest;
  };
  return {
    motion: new Proxy(
      {},
      {
        get: (_target, prop: string) =>
          React.forwardRef((props: Record<string, unknown>, ref: unknown) =>
            React.createElement(prop, { ...strip(props), ref }),
          ),
      },
    ),
    AnimatePresence: ({ children }: { children: React.ReactNode }) =>
      React.createElement(React.Fragment, null, children),
    useScroll: () => ({ scrollYProgress: { get: () => 0 } }),
    useTransform: () => 0,
  };
});

jest.mock('leaflet', () => ({
  __esModule: true,
  default: {
    DomUtil: {
      create: (tag: string) => document.createElement(tag),
      setPosition: jest.fn(),
    },
  },
}));

jest.mock('react-leaflet', () => {
  const React = require('react');
  const overlayPane = document.createElement('div');
  const mockMap = {
    getPanes: () => ({ overlayPane }),
    getSize: () => ({ x: 400, y: 400 }),
    getZoom: () => 5,
    containerPointToLayerPoint: () => ({ x: 0, y: 0 }),
    latLngToContainerPoint: () => ({ x: 200, y: 200 }),
    invalidateSize: jest.fn(),
    on: jest.fn(),
    off: jest.fn(),
  };
  return {
    MapContainer: ({ children }: { children: React.ReactNode }) =>
      React.createElement('div', { 'data-testid': 'leaflet-map' }, children),
    TileLayer: ({ url }: { url: string }) =>
      React.createElement('div', { 'data-testid': 'tile-layer', 'data-url': url }),
    CircleMarker: ({
      children,
      eventHandlers,
    }: {
      children?: React.ReactNode;
      eventHandlers?: { click?: () => void };
    }) =>
      React.createElement(
        'div',
        {
          'data-testid': 'circle-marker',
          role: eventHandlers?.click ? 'button' : undefined,
          onClick: eventHandlers?.click,
        },
        children,
      ),
    Tooltip: ({ children }: { children?: React.ReactNode }) =>
      React.createElement('span', null, children),
    useMap: () => mockMap,
  };
});
