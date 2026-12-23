import { render, screen } from '@testing-library/react';
import axios from 'axios';
import App from './App';

jest.mock('axios', () => ({
  get: jest.fn(),
  post: jest.fn(),
  patch: jest.fn(),
  delete: jest.fn(),
}));

test('renders the task manager', async () => {
  axios.get.mockResolvedValue({ data: [] });
  render(<App />);
  expect(await screen.findByText(/task manager/i)).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /add task/i })).toBeInTheDocument();
});
