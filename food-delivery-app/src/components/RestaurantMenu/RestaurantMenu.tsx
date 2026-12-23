import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import './RestaurantMenu.css';

interface Restaurant {
  id: string;
  name: string;
  cuisine: string;
  description: string;
}

interface Dish {
  id: number;
  restaurantId: number;
  name: string;
  category: string;
  price: number;
  isVeg: boolean;
}

function RestaurantMenu() {
  const { id } = useParams();

  const [restaurant, setRestaurant] = useState<Restaurant | null>(null);
  const [dishes, setDishes] = useState<Dish[]>([]);
  const [category, setCategory] = useState('All');
  const [maxPrice, setMaxPrice] = useState(20);
  const [vegOnly, setVegOnly] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchRestaurantData = async () => {
      try {
        setLoading(true);
        setError('');

        const [restaurantResponse, dishesResponse] = await Promise.all([
          fetch(`http://localhost:3001/restaurants/${id}`),
          fetch(`http://localhost:3001/dishes?restaurantId=${id}`)
        ]);

        if (!restaurantResponse.ok || !dishesResponse.ok) {
          throw new Error('Failed to fetch restaurant data');
        }

        const restaurantData: Restaurant = await restaurantResponse.json();
        const dishesData: Dish[] = await dishesResponse.json();

        setRestaurant(restaurantData);
        setDishes(dishesData);

      } catch (error) {
        setError('Unable to load restaurant information.');
        console.error('Error fetching restaurant data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchRestaurantData();
  }, [id]);

  const categories = ['All', 'Main', 'Starter', 'Dessert', 'Side', 'Drink'];

  const filteredDishes = dishes.filter((dish) => {
    if (category !== 'All' && dish.category !== category) return false;
    if (dish.price > maxPrice) return false;
    if (vegOnly && !dish.isVeg) return false;
    return true;
  });

  return (
    <div className="restaurant-menu-page">
      <header className="cart-header">
        <a className="cart-brand" href="/" aria-label="Food Delivery home">
          <span className="cart-brand-mark" aria-hidden="true">:)</span>
          Food Delivery Service
        </a>
        <nav className="cart-header-actions" aria-label="Main navigation">
          <Link className="btn header-cart-link" to="/cart">
            Cart
          </Link>
          <Link className="btn header-login-link" to="/login">
            Login
          </Link>
        </nav>
      </header>

      <main className="restaurant-menu">
        {loading ? (
          <p role="status">Loading dishes...</p>
        ) : error ? (
          <p className="no-results" role="alert">{error}</p>
        ) : (
          <>
            <h1>{restaurant?.name}</h1>
            <p>{restaurant?.description}</p>

            <div className="menu-filters">
              <label>
                Category:
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  {categories.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </label>

              <label>
                Max Price: ${maxPrice}
                <input
                  type="range"
                  min="0"
                  max="20"
                  step="1"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                />
              </label>

              <label className="veg-toggle">
                <input
                  type="checkbox"
                  checked={vegOnly}
                  onChange={(e) => setVegOnly(e.target.checked)}
                />
                Veg only
              </label>
            </div>

            <ul className="dish-list">
              {filteredDishes.map((dish) => (
                <li key={dish.id} className="dish-card">
                  <div>
                    <strong>{dish.name}</strong>
                    <span className="dish-meta">
                      {dish.category} · ${dish.price} · {dish.isVeg ? 'Veg' : 'Non-Veg'}
                    </span>
                  </div>

                  <Link
                    to={`/dishes/${dish.id}`}
                    className="view-details-link"
                  >
                    View Details
                  </Link>
                </li>
              ))}
            </ul>

            {filteredDishes.length === 0 && (
              <p className="no-results">
                No dishes match the selected filters.
              </p>
            )}
          </>
        )}
      </main>
    </div>
  );
}

export default RestaurantMenu;
