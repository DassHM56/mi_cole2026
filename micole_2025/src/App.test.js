import { render, screen } from '@testing-library/react';
import App from './App';

test('renders Mi Cole heading', () => {
  render(<App />);
  const headingElement = screen.getAllByText(/Mi Cole/i);
  expect(headingElement.length).toBeGreaterThan(0);
});
