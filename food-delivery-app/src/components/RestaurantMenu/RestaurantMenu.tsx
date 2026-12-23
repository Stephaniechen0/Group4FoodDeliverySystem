import { useState, type ReactPromise, use } from "react";
import { useParams, Link } from "react-router-dom";
import "./RestaurantMenu.css";
import { DishData, RestaurantData } from "../../types";
import {
  getDishesByRestaurantId,
  getRestaurantById,
} from "../../services/RestaurantService";
import ErrorBoundary from "../ErrorBoundary/ErrorBoundary";

function RestaurantInfo({ prom }: { prom: ReactPromise<RestaurantData> }) {
  const restaurant = use(prom);
  return (
    <>
      <h1>{restaurant?.name}</h1>
      <p>{restaurant?.description}</p>
    </>
  );
}

function DishList({ prom }: { prom: ReactPromise<DishData[]> }) {
  const dishes = use(prom);

  const [category, setCategory] = useState("All");
  const [maxPrice, setMaxPrice] = useState(20);
  const [vegOnly, setVegOnly] = useState(false);

  const categories = ["All", "Main", "Starter", "Dessert", "Side", "Drink"];

  const filteredDishes = dishes.filter((dish) => {
    if (category !== "All" && dish.category !== category) return false;
    if (dish.price > maxPrice) return false;
    if (vegOnly && !dish.isVeg) return false;
    return true;
  });

  return (
    <>
      <div className="menu-filters">
        <label>
          Category:
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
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
                {dish.category} · ${dish.price} ·{" "}
                {dish.isVeg ? "Veg" : "Non-Veg"}
              </span>
            </div>

            <Link to={`/dishes/${dish.id}`} className="view-details-link">
              View Details
            </Link>
          </li>
        ))}
      </ul>

      {filteredDishes.length === 0 && (
        <p className="no-results">No dishes match the selected filters.</p>
      )}
    </>
  );
}

function RestaurantMenu() {
  const { id } = useParams();

  if (id == null) {
    return;
  }

  return (
    <div className="restaurant-menu">
      <ErrorBoundary fallback={<p>Failed to load restaurant data.</p>}>
        <RestaurantInfo prom={getRestaurantById(id)} />
      </ErrorBoundary>

      <ErrorBoundary fallback={<p>Failed to load restaurant dishes</p>}>
        <DishList prom={getDishesByRestaurantId(id)} />
      </ErrorBoundary>
    </div>
  );
}

export default RestaurantMenu;
