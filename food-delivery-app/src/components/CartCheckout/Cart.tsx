import { useState, useEffect } from 'react';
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

interface CartProps {
  onCheckout: () => void;
}

export function formatCurrency(amount: number): string {
  return `$${amount.toFixed(2)}`;
}

export function getCartTotal(restaurants: CartRestaurant[]): number {
  return restaurants.reduce((total, restaurant) => {
    return (
      total +
      restaurant.items.reduce(
        (subtotal, item) => subtotal + item.price * item.quantity,
        0
      )
    );
  }, 0);
}

function CartHeader() {
  return (
    <header className="cart-header">
      <Link
        to="/"
        className="cart-brand"
        aria-label="Food Delivery home"
      >
        <span className="cart-brand-mark" aria-hidden="true">:)</span>
        Food Delivery Service
      </Link>

      <span className="cart-header-label">CART</span>
    </header>
  );
}

function Cart({ onCheckout }: CartProps) {
  // creates empty cart
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  // starts at loading cart
  const [loading, setLoading] = useState(true);
  // no error initially
  const [error, setError] = useState('');

  const fetchCart = async () => {
    try {
      setError('');

      // fetch cart
      const response = await fetch(`${API_BASE_URL}/cart`);

      // throw if failure
      if (!response.ok) {
        throw new Error('Failed to fetch cart');
      }

      // replace current cart with JSON cart
      const data: CartItem[] = await response.json();
      setCartItems(data);

    } catch (error) {
      setError('Unable to load your cart.');
      console.error('Error fetching cart:', error);
    } finally {
      // no longer loads cart
      setLoading(false);
    }
  };

  // useEffect performs side effects, fetch data from JSON once
  useEffect(() => {
    fetchCart();
  }, []);

  const handleRemoveItem = async (itemId: number) => {
    try {
      // fetch cart to delete from json server cart
      const response = await fetch(
        `${API_BASE_URL}/cart/${itemId}`,
        {
          method: 'DELETE'
        }
      );

      // throws if error
      if (!response.ok) {
        throw new Error('Failed to remove item');
      }

      // pass callback function that receives previous state
      // remove any ids that match the deleted id
      setCartItems((previousItems) =>
        previousItems.filter((item) => item.id !== itemId)
      );

    } catch (error) {
      setError('Unable to remove item from cart.');
      console.error('Error removing item:', error);
    }
  };

  // stores grouped restaurant data, array of CartRestaurant objects
  // object.values() converts object values into array
  const cartRestaurants: CartRestaurant[] = Object.values(
    // reduce to iterate through array, accumulates
    cartItems.reduce((groups, item) => {
      // check if restaurant exists in the group, don't add duplicates
      if (!groups[item.restaurantId]) {
        // add new restaurant as group with id, name, items
        groups[item.restaurantId] = {
          id: item.restaurantId,
          name: item.restaurantName,
          items: []
        };
      }

      // push items to restaurant group if they have the restaurantId
      groups[item.restaurantId].items.push(item);

      // returns the restaurant groups as accumulator for reduce
      return groups;
    // start with empty object, put restaurants using IDs to organize
    }, {} as Record<string, CartRestaurant>)
  );

  // counts items in cart + quantity, start at count = 0
  const itemCount = cartItems.reduce(
    (count, item) => count + item.quantity,
    0
  );

  // calculate subtotals, tax, delivery fee, overall total
  const subtotal = getCartTotal(cartRestaurants);
  const tax = subtotal * 0.09;
  const deliveryFee = itemCount > 0 ? 2.99 : 0;
  const total = subtotal + tax + deliveryFee;

  // isEmpty is determined by comparing itemCount to 0
  const isCartEmpty = itemCount === 0;

  // check for loading
  if (loading) {
    return (
      <main className="cart-page min-vh-100">
        <CartHeader />
        <div className="container cart-container">
          <p className="cart-state" role="status">Loading cart...</p>
        </div>
      </main>
    );
  }

  // check for error
  if (error && cartItems.length === 0) {
    return (
      <main className="cart-page min-vh-100">
        <CartHeader />
        <div className="container cart-container">
          <p className="cart-state" role="alert">{error}</p>
        </div>
      </main>
    );
  }

  // uses Bootstrap CSS classes to style
  return (
    <main className="cart-page min-vh-100">
      <CartHeader />

      <div className="container cart-container">
        <div className="row mb-4">
          <div className="col-12">
            <h1 className="fw-bold">Your Cart</h1>
            <p className="text-muted">
              Review your items before checking out.
            </p>
          </div>
        </div>

        <div className="row g-4 align-items-start">
          <section className="col-lg-8">
            {isCartEmpty ? (
              <div className="empty-cart text-center p-5 border rounded">
                <h3 className="fw-bold mb-3">Your cart is empty</h3>
                <p className="text-muted mb-4">
                  You haven't added any food items to your cart yet.
                </p>
              </div>
            ) : (
              <>
                {cartRestaurants.map((restaurant) => (
                  <div
                    className="restaurant-card card mb-4"
                    key={restaurant.id}
                  >
                    <div className="card-body">
                      <h4 className="fw-bold mb-3">
                        {restaurant.name}
                      </h4>

                      {restaurant.items.map((item) => (
                        <div
                          className="cart-item d-flex justify-content-between align-items-center border-bottom py-3"
                          key={item.id}
                        >
                          <div>
                            <h6 className="mb-1">{item.dishName}</h6>

                            <p className="text-muted mb-0">
                              {item.description}
                            </p>

                            <p className="text-muted mb-0">
                              Quantity: {item.quantity}
                            </p>

                            <p className="mb-0">
                              {formatCurrency(item.price)} each
                            </p>
                          </div>

                          <div className="text-end">
                            <p className="fw-semibold">
                              {formatCurrency(item.price * item.quantity)}
                            </p>

                            <button
                              className="btn btn-outline-danger btn-sm"
                              onClick={() => handleRemoveItem(item.id)}
                            >
                              Remove
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </>
            )}
          </section>

          <aside className="col-lg-4">
            <div className="order-summary card">
              <div className="card-body">
                <h4 className="fw-bold mb-4">Order Summary</h4>

                <div className="d-flex justify-content-between mb-3">
                  <span>Items ({itemCount})</span>
                  <span>{formatCurrency(subtotal)}</span>
                </div>

                <div className="d-flex justify-content-between mb-3">
                  <span>Delivery Fee</span>
                  <span>{formatCurrency(deliveryFee)}</span>
                </div>

                <div className="d-flex justify-content-between mb-3">
                  <span>Estimated Tax (9%)</span>
                  <span>{formatCurrency(tax)}</span>
                </div>

                <hr />

                <div className="d-flex justify-content-between mb-4">
                  <h5 className="fw-bold">Total</h5>
                  <h5 className="fw-bold">
                    {formatCurrency(total)}
                  </h5>
                </div>

                <button
                  className="btn btn-primary w-100"
                  disabled={isCartEmpty}
                  onClick={onCheckout}
                >
                  Proceed to Checkout
                </button>

                {isCartEmpty && (
                  <p className="text-muted text-center small mt-3 mb-0">
                    Add items to your cart to proceed.
                  </p>
                )}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}

export default Cart;
