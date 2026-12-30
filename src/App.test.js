import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import App from './App';

test('shows the main projects with their GitHub links', () => {
  render(<App />);
  expect(screen.getByRole('link', { name: 'Coding Agent Harness on GitHub' })).toHaveAttribute(
    'href', 'https://github.com/shivampatel304/coding_agent_harness'
  );
  expect(screen.getByRole('link', { name: 'Centralized Exchange on GitHub' })).toBeInTheDocument();
});

test('the agent replay runs to approval when the visitor says yes twice', async () => {
  render(<App />);
  fireEvent.click(await screen.findByRole('button', { name: 'Yes' }, { timeout: 4000 }));
  fireEvent.click(await screen.findByRole('button', { name: 'Yes' }, { timeout: 4000 }));
  expect(await screen.findByText(/Verdict: approved/, {}, { timeout: 4000 })).toBeInTheDocument();
}, 15000);

test('links to X from the hero and the footer', () => {
  render(<App />);
  const links = screen.getAllByRole('link', { name: 'X' });
  expect(links).toHaveLength(2);
  links.forEach((l) => expect(l).toHaveAttribute('href', 'https://x.com/ShivamPatel100X'));
});

test('refusing the edit stops the replay', async () => {
  render(<App />);
  fireEvent.click(await screen.findByRole('button', { name: 'No' }, { timeout: 4000 }));
  expect(await screen.findByText(/the file was not changed/, {}, { timeout: 4000 })).toBeInTheDocument();
}, 15000);

test('clicking an agent sends it flying, and Escape brings it home', async () => {
  render(<App />);
  fireEvent.click(screen.getAllByRole('button', { name: 'Send Solver flying' })[0]);
  expect(document.querySelectorAll('.flyer')).toHaveLength(1);
  fireEvent.keyDown(window, { key: 'Escape' });
  await waitFor(() => expect(document.querySelector('.flyer')).toBeNull(), { timeout: 4000 });
}, 10000);
