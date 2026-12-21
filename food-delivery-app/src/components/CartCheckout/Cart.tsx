import './CartCheckout.css';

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

export const cartRestaurants: CartRestaurant[] = [
  {
    id: 'sunny-side',
    name: 'Sunny Side Kitchen',
    deliveryTime: '20–30 min',
    items: [
      {
        id: 'avocado-toast',
        name: 'Avocado Toast',
        description: 'Sourdough, smashed avocado, chili flakes',
        quantity: 1,
        price: 12.5,
      },
      {
        id: 'berry-bowl',
        name: 'Berry Smoothie Bowl',
        description: 'Mixed berries, granola, honey',
        quantity: 2,
        price: 9.25,
      },
    ],
  },
  {
    id: 'little-oven',
    name: 'The Little Oven',
    deliveryTime: '25–35 min',
    items: [
      {
        id: 'margherita',
        name: 'Margherita Pizza',
        description: 'Fresh mozzarella, basil, tomato',
        quantity: 1,
        price: 16.75,
      },
    ],
  },
];

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
}

export function getCartTotal(): number {
  return cartRestaurants.reduce(
    (restaurantTotal, restaurant) =>
      restaurantTotal +
      restaurant.items.reduce(
        (itemTotal, item) => itemTotal + item.price * item.quantity,
        0,
      ),
    0,
  );
}

interface CartProps {
  onCheckout: () => void;
}

function Cart({ onCheckout }: CartProps) {
  const itemCount = cartRestaurants.reduce(
    (total, restaurant) =>
      total + restaurant.items.reduce((count, item) => count + item.quantity, 0),
    0,
  );

  return (
    <main className="cart-page">
      <header className="cart-header">
        <a className="cart-brand" href="/" aria-label="Food Delivery home">
          <span className="cart-brand-mark" aria-hidden="true">:)</span>
          Food Delivery Service
        </a>
        <span className="cart-header-label">YOUR CART</span>
      </header>

      <div className="container cart-container">
        <div className="cart-title-row">
          <div>
            <p className="cart-eyebrow">ALMOST THERE</p>
            <h1>Your cart</h1>
            <p className="cart-subtitle">
              {itemCount} items from {cartRestaurants.length} restaurants
            </p>
          </div>
          <span className="cart-bag-icon" aria-hidden="true">🛍️</span>
        </div>

        <div className="row g-4 align-items-start">
          <div className="col-lg-8">
            {cartRestaurants.map((restaurant) => {
              const restaurantTotal = restaurant.items.reduce(
                (total, item) => total + item.price * item.quantity,
                0,
              );

              return (
                <section className="restaurant-card" key={restaurant.id}>
                  <div className="restaurant-heading">
                    <div className="restaurant-avatar" aria-hidden="true">🍽️</div>
                    <div>
                      <h2>{restaurant.name}</h2>
                      <p>{restaurant.deliveryTime} · Delivery</p>
                    </div>
                    <span className="restaurant-item-count">
                      {restaurant.items.length} {restaurant.items.length === 1 ? 'item' : 'items'}
                    </span>
                  </div>

                  <div className="cart-items">
                    {restaurant.items.map((item) => (
                      <article className="cart-item" key={item.id}>
                        <div className="cart-item-details">
                          <h3>{item.name}</h3>
                          <p>{item.description}</p>
                          <span className="cart-item-quantity">Qty {item.quantity}</span>
                        </div>
                        <div className="cart-item-prices">
                          <span className="cart-unit-price">
                            {formatCurrency(item.price)} each
                          </span>
                          <strong>{formatCurrency(item.price * item.quantity)}</strong>
                        </div>
                      </article>
                    ))}
                  </div>

                  <div className="restaurant-subtotal">
                    <span>Restaurant subtotal</span>
                    <strong>{formatCurrency(restaurantTotal)}</strong>
                  </div>
                </section>
              );
            })}
          </div>

          <aside className="col-lg-4">
            <section className="order-summary">
              <h2>Order summary</h2>
              <div className="summary-row">
                <span>Items ({itemCount})</span>
                <strong>{formatCurrency(getCartTotal())}</strong>
              </div>
              <div className="summary-row">
                <span>Delivery &amp; fees</span>
                <span>Calculated at checkout</span>
              </div>
              <div className="summary-total">
                <span>Subtotal</span>
                <strong>{formatCurrency(getCartTotal())}</strong>
              </div>
              <button
                className="btn checkout-button w-100"
                onClick={onCheckout}
                type="button"
              >
                Continue to checkout <span aria-hidden="true">→</span>
              </button>
              <p className="checkout-note">Delivery fees and taxes are calculated at checkout.</p>
            </section>
          </aside>
        </div>
      </div>
    </main>
  );
}

export default Cart;