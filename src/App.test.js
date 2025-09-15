// NOTE: This is the default CRA test scaffold.
// It expects a "learn react" link which our App doesn't render.
// Keep as a placeholder or update to reflect the actual UI.
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders page headline', () => {
  render(<App />);
  expect(screen.getByText(/Secure Card Management/i)).toBeInTheDocument();
});
