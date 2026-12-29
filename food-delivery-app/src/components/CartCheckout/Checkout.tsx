import { useState, useEffect } from 'react';
import type { FormEvent } from 'react';
import { formatCurrency, getCartTotal } from './Cart';
import { Link } from "react-router-dom";
import { API_BASE_URL } from '../../services/api';

import './CartCheckout.css';

interface CartItem {
  id: number;
  dishId: number;
  restaurantId: string;
  restaurantName: string;
  dishName: string;
  description?: string;
  quantity: number;
  price: number;
}

interface CartRestaurant {
  id: string;
  name: string;
  items: CartItem[];
}

// no parameters, returns void
interface CheckoutProps {
  onBack: () => void;
}

// credit card input validation
function validatePaymentDetails(formData: FormData): string | null {
  const cardholder = String(formData.get('cardholder') ?? '').trim();
  const cardNumber = String(formData.get('cardNumber') ?? '');
  const cardDigits = cardNumber.replace(/\s/g, '');
  const expiry = String(formData.get('expiry') ?? '');
  const securityCode = String(formData.get('securityCode') ?? '');

  if (cardholder.length < 2) {
    return 'Enter the name shown on your card.';
  }

  if (!/^\d{13,19}$/.test(cardDigits) || !isValidCardNumber(cardDigits)) {
    return 'Enter a valid card number.';
  }

  const expiryMatch = /^(0[1-9]|1[0-2])\/(\d{2})$/.exec(expiry);
  if (!expiryMatch || isCardExpired(Number(expiryMatch[1]), Number(expiryMatch[2]))) {
    return 'Enter a valid, unexpired date in MM/YY format.';
  }

  if (!/^\d{3,4}$/.test(securityCode)) {
    return 'Enter a valid 3- or 4-digit security code.';
  }

  return null;
}

// credit card NUMBER input validation
function isValidCardNumber(cardNumber: string): boolean {
  let sum = 0;
  let shouldDouble = false;

  for (let index = cardNumber.length - 1; index >= 0; index -= 1) {
    let digit = Number(cardNumber[index]);
    if (shouldDouble) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }
    sum += digit;
    shouldDouble = !shouldDouble;
  }

  return sum % 10 === 0;
}

// credit card DATE input validation
function isCardExpired(month: number, twoDigitYear: number): boolean {
  const now = new Date();
  const currentYear = now.getFullYear() % 100;
  const currentMonth = now.getMonth() + 1;
  return twoDigitYear < currentYear ||
    (twoDigitYear === currentYear && month < currentMonth);
}

function Checkout({ onBack }: CheckoutProps) {
  // stores current cart, starts as empty array
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  // sets payment message as empty initially
  const [paymentMessage, setPaymentMessage] = useState('');
  // sets error message as empty initially
  const [paymentError, setPaymentError] = useState('');

  // Fetch cart items from JSON Server using side effect
  useEffect(() => {
    const fetchCart = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/cart`);

        // throws if failure
        if (!response.ok) {
          throw new Error('Failed to fetch cart');
        }

        // sets the cart items with items from JSON
        const data: CartItem[] = await response.json();
        setCartItems(data);
      } catch (error) {
        console.error('Error fetching cart:', error);
      }
    };

    // calls fetchCart
    fetchCart();
  }, []);

  // Group cart items by restaurant, adds items to the restaurant
  // same as cart.tsx logic
  const cartRestaurants: CartRestaurant[] = Object.values(
    cartItems.reduce((groups, item) => {
      if (!groups[item.restaurantId]) {
        groups[item.restaurantId] = {
          id: item.restaurantId,
          name: item.restaurantName,
          items: []
        };
      }

      groups[item.restaurantId].items.push(item);

      return groups;
    }, {} as Record<string, CartRestaurant>)
  );

  // counts items in cart
  const itemCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // calculate subtotal, tax, delivery, total
  const subtotal = getCartTotal(cartRestaurants);
  const tax = subtotal * 0.09;
  const deliveryFee = itemCount > 0 ? 2.99 : 0;
  const total = subtotal + tax + deliveryFee;

  // Handle payment submission
  function handlePayment(event: FormEvent<HTMLFormElement>) {
    // don't refresh page
    event.preventDefault();
    // set empty error and message
    setPaymentError('');
    setPaymentMessage('');

    // set error if can't validate payment
    const error = validatePaymentDetails(new FormData(event.currentTarget));
    if (error) {
      setPaymentError(error);
      return;
    }

    // resets form at success
    event.currentTarget.reset();

    // sets message if successful
    setPaymentMessage(
      'Payment successful in demo mode. No charge was made.'
    );
  }

  return (
    <main className="cart-page min-vh-100">
      <header className="cart-header">
        <Link
          to="/"
          className="cart-brand"
          aria-label="Food Delivery home"
        >
          <span className="cart-brand-mark" aria-hidden="true">:)</span>
          Food Delivery Service
        </Link>

        <span className="cart-header-label">CHECKOUT</span>
      </header>

      <div className="container checkout-page">
        <button
          className="btn btn-link checkout-back p-0"
          onClick={onBack}
          type="button"
        >
          ← Back to cart
        </button>

        <h1 className="cart-title-row h2 mb-2">Checkout</h1>

        <section className="checkout-card">
          <h2>Order details</h2>

          {cartRestaurants.length === 0 ? (
            <p>Your cart is empty.</p>
          ) : (
            cartRestaurants.map((restaurant) => (
              <div className="checkout-restaurant" key={restaurant.id}>
                <strong>{restaurant.name}</strong>

                {restaurant.items.map((item) => (
                  <div
                    className="d-flex justify-content-between gap-3"
                    key={item.id}
                  >
                    <span>
                      {item.quantity} × {item.dishName}
                    </span>

                    <span>
                      {formatCurrency(item.price * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>
            ))
          )}

          <div className="checkout-total">
            <span>Subtotal</span>
            <span>{formatCurrency(subtotal)}</span>
          </div>

          <div className="d-flex justify-content-between gap-3">
            <span>Delivery Fee</span>
            <span>{formatCurrency(deliveryFee)}</span>
          </div>

          <div className="d-flex justify-content-between gap-3">
            <span>Estimated Tax (9%)</span>
            <span>{formatCurrency(tax)}</span>
          </div>

          <hr />

          <div className="d-flex justify-content-between mb-4">
            <h5 className="fw-bold">Total</h5>
            <h5 className="fw-bold">{formatCurrency(total)}</h5>
          </div>
        </section>

        <section className="checkout-card credit-card-section">
          <div className="payment-heading">
            <h2>Credit card</h2>
          </div>

          <form onSubmit={handlePayment} noValidate>
            <div className="mb-3">
              <label className="form-label" htmlFor="cardholder">
                Name on card
              </label>

              <input
                className="form-control"
                id="cardholder"
                name="cardholder"
                type="text"
                autoComplete="cc-name"
                maxLength={80}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label" htmlFor="cardNumber">
                Card number
              </label>

              <input
                className="form-control"
                id="cardNumber"
                name="cardNumber"
                type="text"
                inputMode="numeric"
                autoComplete="cc-number"
                placeholder="1234 5678 9012 3456"
                maxLength={23}
                pattern="[0-9 ]{13,23}"
                aria-describedby="card-number-hint"
                required
              />

              <div className="form-text" id="card-number-hint">
                Use a 13–19 digit number. Spaces are optional.
              </div>
            </div>

            <div className="row g-3">
              <div className="col-sm-6">
                <label className="form-label" htmlFor="expiry">
                  Expiration date
                </label>

                <input
                  className="form-control"
                  id="expiry"
                  name="expiry"
                  type="text"
                  inputMode="numeric"
                  autoComplete="cc-exp"
                  placeholder="MM/YY"
                  maxLength={5}
                  pattern="(0[1-9]|1[0-2])/[0-9]{2}"
                  required
                />

                <div className="form-text">MM/YY</div>
              </div>

              <div className="col-sm-6">
                <label className="form-label" htmlFor="securityCode">
                  Security code
                </label>

                <input
                  className="form-control"
                  id="securityCode"
                  name="securityCode"
                  type="password"
                  inputMode="numeric"
                  autoComplete="cc-csc"
                  maxLength={4}
                  pattern="[0-9]{3,4}"
                  required
                />

                <div className="form-text">3 or 4 digits.</div>
              </div>
            </div>

            {paymentError && (
              <div className="alert alert-danger mt-3 mb-0" role="alert">
                {paymentError}
              </div>
            )}

            {paymentMessage && (
              <div className="alert alert-success mt-3 mb-0" role="status">
                {paymentMessage}
              </div>
            )}

            <button
              className="btn pay-now-button w-100"
              type="submit"
              disabled={itemCount === 0}
            >
              Pay Now · {formatCurrency(total)}
            </button>

            <p className="payment-demo-note">
              Demo mode: No actual payment will be processed.
            </p>
          </form>
        </section>
      </div>
    </main>
  );
}

export default Checkout;