import { useState, useEffect, use } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import './DishDetails.css';
import { getDishById, getRestaurantById } from '../../services/RestaurantService';
import { CartItem } from '../../types';

function DishDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dish = use(getDishById(id!));
  const restaurant = use(getRestaurantById(dish.restaurantId));
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const [adding, setAdding] = useState(false);

  // Add dish to cart
  const handleAddToCart = async () => {
    if (!dish || !restaurant) return;

    try {
      setAdding(true);
      setAdded(false);

      // Get all existing cart items
      const response = await fetch(
        'http://localhost:3001/cartItems'
      );

      if (!response.ok) {
        throw new Error('Failed to check cart');
      }

      const existingItems: CartItem[] = await response.json();

      // Check whether this dish already exists in the cart
      const existingItem = existingItems.find(
        (item) =>
          String(item.dishId) === String(dish.id) &&
          String(item.restaurantId) === String(dish.restaurantId)
      );

      if (existingItem) {
        // Update the existing item's quantity
        const cartResponse = await fetch(
          `http://localhost:3001/cartItems/${existingItem.id}`,
          {
            method: 'PATCH',
            headers: {
              'Content-Type': 'application/json'
            },
            body: JSON.stringify({
              quantity: existingItem.quantity + quantity
            })
          }
        );

        if (!cartResponse.ok) {
          throw new Error('Failed to update cart item');
        }

      } else {
        // Add a new item if it does not exist
        const cartResponse = await fetch(
          'http://localhost:3001/cartItems',
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json'
            },
            body: JSON.stringify({
              dishId: dish.id,
              restaurantId: dish.restaurantId,
              restaurantName: restaurant.name,
              name: dish.name,
              description: dish.description,
              price: dish.price,
              quantity: quantity
            })
          }
        );

        if (!cartResponse.ok) {
          throw new Error('Failed to add cart item');
        }
      }

      setAdded(true);
    } catch (error) {
      console.error('Error adding to cart:', error);

    } finally {
      setAdding(false);
    }
  };

  return (
    <main className="cart-page dish-details-page min-vh-100">
      <header className="cart-header">
        <a className="cart-brand" href="/" aria-label="Food Delivery home">
          <span className="cart-brand-mark" aria-hidden="true">:)</span>
          Food Delivery Service
        </a>
        <nav className="dish-header-actions" aria-label="Main navigation">
          <Link className="btn dish-header-cart" to="/cart">
            Cart
          </Link>
          <Link className="btn btn-primary dish-header-login" to="/login">
            Login
          </Link>
        </nav>
      </header>

      <div className="container dish-details-container">
          <section className="dish-details-card">
            <div className="dish-details-heading">
              <span className="cart-eyebrow">MENU ITEM</span>
              <h1>{dish.name}</h1>
              <p className="text-muted">{restaurant?.name}</p>
            </div>

            <p className="dish-description">{dish.description}</p>

            <div className="dish-info" aria-label="Dish information">
              <div className="dish-info-item">
                <span>Category</span>
                <strong>{dish.category}</strong>
              </div>
              <div className="dish-info-item">
                <span>Price</span>
                <strong>${dish.price.toFixed(2)}</strong>
              </div>
              <div className="dish-info-item">
                <span>Type</span>
                <strong>{dish.isVeg ? 'Veg' : 'Non-Veg'}</strong>
              </div>
            </div>

            <div className="dish-order-row">
              <div className="dish-quantity">
                <label className="form-label" htmlFor="dish-quantity">
                  Quantity
                </label>
                <input
                  className="form-control"
                  id="dish-quantity"
                  type="number"
                  min="1"
                  value={quantity}
                  onChange={(e) =>
                    setQuantity(Math.max(1, Number(e.target.value)))
                  }
                />
              </div>

              <button
                className="btn dish-add-button"
                type="button"
                onClick={handleAddToCart}
                disabled={adding}
              >
                {adding ? 'Adding...' : 'Add to Cart'}
              </button>
            </div>

            {added && (
              <div className="alert alert-success dish-feedback" role="status">
                <span>Added to cart!</span>
                <button
                  className="btn btn-link dish-view-cart"
                  type="button"
                  onClick={() => navigate('/cart')}
                >
                  View Cart
                </button>
              </div>
            )}
          </section>
      </div>
    </main>
  );
}

export default DishDetails;
