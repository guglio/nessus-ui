import React from 'react';
import { it, vi } from 'vitest';
import { render } from '@testing-library/react';

vi.mock('./services', () => ({
  getHosts: () => new Promise(() => {}),
}));

import App from './components/App';

it('renders without crashing', () => {
  render(<App />);
});
