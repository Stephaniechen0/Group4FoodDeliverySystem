import { useState } from 'react';
import './RestaurantMenu.css';

interface Dish {
  id: number;
  name: string;
  category: string;
  price: number;
  isVeg: boolean;
}

// Temporary static data — replace with API later
const MOCK_DISHES: Dish[] = [
  { id: 1, name: 'Margherita Pizza', category: 'Pizza', price: 12, isVeg: true },
  { id: 2, name: 'Pepperoni Pizza', category: 'Pizza', price: 15, isVeg: false },
  { id: 3, name: 'Caesar Salad', category: 'Salad', price: 8, isVeg: true },
  { id: 4, name: 'Chicken Wings', category: 'Starters', price: 10, isVeg: false },
];

const CATEGORIES = ['All', 'Pizza', 'Salad', 'Starters'];

function RestaurantMenu() {
  const [category, setCategory] = useState('All');
  const [maxPrice, setMaxPrice] = useState(20);
  const [vegOnly, setVegOnly] = useState(false);

  const filteredDishes = MOCK_DISHES.filter((dish) => {
    if (category !== 'All' && dish.category !== category) return false;
    if (dish.price > maxPrice) return false;
    if (vegOnly && !dish.isVeg) return false;
    return true;
  });

  return (
    <div className="restaurant-menu">
      <h1>Restaurant Menu</h1>

      <div className="menu-filters">
        <label>
          Category:
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            {CATEGORIES.map((c) => (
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
            <a href={`/dishes/${dish.id}`} className="view-details-link">
              View Details
            </a>
          </li>
        ))}
      </ul>

      {filteredDishes.length === 0 && (
        <p className="no-results">No dishes match the selected filters.</p>
      )}
    </div>
  );
}

export default RestaurantMenu;