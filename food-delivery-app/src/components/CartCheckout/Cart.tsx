
import './CartCheckout.css';

interface CartProps {
  onCheckout: () => void;
}

export interface CartItem {
  id: string;
  name: string;
  description: string;
  quantity: number;
  price: number;
}

export interface CartRestaurant {
  id: string;
  name: string;
  deliveryTime: string;
  items: CartItem[];
}

// Keep this export because Checkout.tsx imports it.
// An empty array displays the empty-cart message.
// export const cartRestaurants: CartRestaurant[] = [];
export const cartRestaurants: CartRestaurant[] = [
  {
    id: 'sunny-side',
    name: 'Sunny Side Kitchen',
    deliveryTime: '20–30 min',
    items: [
      {
        id: 'avocado-toast',
        name: 'Avocado Toast',
        description: 'Fresh avocado on toasted sourdough',
        quantity: 1,
        price: 12.50,
      },
      {
        id: 'berry-bowl',
        name: 'Berry Bowl',
        description: 'Fresh berries with granola and yogurt',
        quantity: 2,
        price: 9.25,
      },
    ],
  },
  {
    id: 'little-oven',
    name: 'Little Oven',
    deliveryTime: '30–40 min',
    items: [
      {
        id: 'margherita',
        name: 'Margherita Pizza',
        description: 'Tomato, mozzarella, and fresh basil',
        quantity: 1,
        price: 16.75,
      },
    ],
  },
];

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
  const itemCount = cartRestaurants.reduce(
    (total, restaurant) =>
      total +
      restaurant.items.reduce(
        (count, item) => count + item.quantity,
        0
      ),
    0
  );

  const subtotal = getCartTotal(cartRestaurants);
  const tax = subtotal * 0.09;
  const deliveryFee = itemCount > 0 ? 2.99 : 0;
  const total = subtotal + tax + deliveryFee;

  const isCartEmpty = itemCount === 0;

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
        {/* LEFT SIDE */}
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

                    <p className="text-muted">
                      Delivery time: {restaurant.deliveryTime}
                    </p>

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
                        </div>

                        <div className="fw-semibold">
                          {formatCurrency(item.price * item.quantity)}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </>
          )}
        </section>

        {/* RIGHT SIDE: ALWAYS VISIBLE */}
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
