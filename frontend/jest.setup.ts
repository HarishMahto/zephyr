import '@testing-library/jest-dom';

jest.mock('@/config/env', () => ({
  API_BASE_URL: '/api',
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
