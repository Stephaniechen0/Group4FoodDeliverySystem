import { describe, test, expect } from '@jest/globals';
import '@testing-library/jest-dom/jest-globals';
import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';

describe('Automatic redirects when not logged in', () => {
  test('automatic redirect from /cart', () => {
    window.history.pushState({}, '', '/cart');
    render(<App />);
    expect(window.location.pathname).toEqual('/login');
  });

  test('automatic redirect from /checkout', () => {
    window.history.pushState({}, '', '/checkout');
    render(<App />);
    expect(window.location.pathname).toEqual('/login');
  })
});