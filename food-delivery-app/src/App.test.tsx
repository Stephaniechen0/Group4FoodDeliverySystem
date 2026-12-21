import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';

test('shows cart items grouped by restaurant with prices', () => {
  render(<App />);

  expect(screen.getByRole('heading', { name: 'Sunny Side Kitchen' })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'The Little Oven' })).toBeInTheDocument();
  expect(screen.getByText('Avocado Toast')).toBeInTheDocument();
  expect(screen.getByText('$12.50 each')).toBeInTheDocument();
  expect(screen.getByText('$18.50')).toBeInTheDocument();
});

test('opens checkout and returns to the cart', () => {
  render(<App />);

  fireEvent.click(screen.getByRole('button', { name: /continue to checkout/i }));
  expect(screen.getByRole('heading', { name: 'Checkout' })).toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: /back to cart/i }));
  expect(screen.getByRole('heading', { name: 'Your cart' })).toBeInTheDocument();
});

test('rejects an invalid card number without reporting payment success', () => {
  render(<App />);
  fireEvent.click(screen.getByRole('button', { name: /continue to checkout/i }));

  fireEvent.change(screen.getByLabelText('Name on card'), {
    target: { value: 'Alex Customer' },
  });
  fireEvent.change(screen.getByLabelText('Card number'), {
    target: { value: '4242 4242 4242 4241' },
  });
  fireEvent.change(screen.getByLabelText('Expiration date'), {
    target: { value: '12/99' },
  });
  fireEvent.change(screen.getByLabelText('Security code'), {
    target: { value: '123' },
  });
  fireEvent.click(screen.getByRole('button', { name: /pay now/i }));

  expect(screen.getByRole('alert')).toHaveTextContent('Enter a valid card number.');
  expect(screen.queryByText(/payment successful/i)).not.toBeInTheDocument();
});

test('validates demo payment details and reports that no charge was made', () => {
  render(<App />);
  fireEvent.click(screen.getByRole('button', { name: /continue to checkout/i }));

  const now = new Date();
  const expiryDate = new Date(now.getFullYear(), now.getMonth() + 1, 1);
  const expiry = `${String(expiryDate.getMonth() + 1).padStart(2, '0')}/${String(
    expiryDate.getFullYear() % 100,
  ).padStart(2, '0')}`;

  fireEvent.change(screen.getByLabelText('Name on card'), {
    target: { value: 'Alex Customer' },
  });
  fireEvent.change(screen.getByLabelText('Card number'), {
    target: { value: '4242 4242 4242 4242' },
  });
  fireEvent.change(screen.getByLabelText('Expiration date'), {
    target: { value: expiry },
  });
  fireEvent.change(screen.getByLabelText('Security code'), {
    target: { value: '123' },
  });
  fireEvent.click(screen.getByRole('button', { name: /pay now/i }));

  expect(screen.getByRole('status')).toHaveTextContent(
    'Payment successful in demo mode. No charge was made.',
  );
  expect(screen.getByLabelText('Card number')).toHaveValue('');
});
