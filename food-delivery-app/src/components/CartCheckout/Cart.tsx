import { useState, useEffect } from 'react';
import './CartCheckout.css';

interface CartItem {
  id: string;
  dishId: string;
  restaurantId: string;
  restaurantName: string;
  name: string;
  description: string;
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

function Cart({ onCheckout }: CartProps) {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchCart = async () => {
    try {
      setError('');

      const response = await fetch('http://localhost:3001/cartItems');

      if (!response.ok) {
        throw new Error('Failed to fetch cart');
      }

      const data: CartItem[] = await response.json();
      setCartItems(data);

    } catch (error) {
      setError('Unable to load your cart.');
      console.error('Error fetching cart:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  const handleRemoveItem = async (itemId: string) => {
    try {
      const response = await fetch(
        `http://localhost:3001/cartItems/${itemId}`,
        {
          method: 'DELETE'
        }
      );

      if (!response.ok) {
        throw new Error('Failed to remove item');
      }

      setCartItems((previousItems) =>
        previousItems.filter((item) => item.id !== itemId)
      );

    } catch (error) {
      setError('Unable to remove item from cart.');
      console.error('Error removing item:', error);
    }
  };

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

  const itemCount = cartItems.reduce(
    (count, item) => count + item.quantity,
    0
  );

  const subtotal = getCartTotal(cartRestaurants);
  const tax = subtotal * 0.09;
  const deliveryFee = itemCount > 0 ? 2.99 : 0;
  const total = subtotal + tax + deliveryFee;

  const isCartEmpty = itemCount === 0;

  if (loading) {
    return <p>Loading cart...</p>;
  }

  if (error && cartItems.length === 0) {
    return <p className="no-results">{error}</p>;
  }

  return (
    <main className="cart-page container py-5">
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
              <a href="/" className="btn btn-primary">
                Browse Restaurants
              </a>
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
                          <h6 className="mb-1">{item.name}</h6>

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
    </main>
  );
}

export default Cart;
