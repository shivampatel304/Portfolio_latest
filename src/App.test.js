import { render, screen } from '@testing-library/react';
import App from './App';

beforeAll(() => {
  global.IntersectionObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
  HTMLCanvasElement.prototype.getContext = () => ({
    clearRect() {}, beginPath() {}, arc() {}, fill() {}, moveTo() {}, lineTo() {}, stroke() {},
  });
});

test('shows the main projects with their GitHub links', () => {
  render(<App />);
  expect(screen.getByRole('link', { name: 'Coding Agent Harness on GitHub' })).toHaveAttribute(
    'href', 'https://github.com/shivampatel304/coding_agent_harness'
  );
  expect(screen.getByRole('link', { name: 'Centralized Exchange on GitHub' })).toBeInTheDocument();
});
