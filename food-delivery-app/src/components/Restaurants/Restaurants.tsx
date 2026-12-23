import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Restaurant from "../Restaurant/Restaurant";
import { Restaurant as Res } from "../../types";
import { getAllRestaurants } from "../../services/RestaurantService";
import "./Restaurants.css";

type SortOrder = "none" | "high" | "low";

function Restaurants() {
  const [search, setSearch] = useState("");
  const [cuisine, setCuisine] = useState("all");
  const [sort, setSort] = useState<SortOrder>("none");

  const [restaurants, setRestaurants] = useState<Res[]>([]);

  useEffect(() => {
    (async function () {
      setRestaurants(await getAllRestaurants());
    })();
  }, []);

  const cuisines = useMemo(
    () => Array.from(new Set(restaurants.map((r) => r.cuisine))).sort(),
    [restaurants],
  );

  const visible = useMemo(() => {
    const query = search.trim().toLowerCase();
    const result = restaurants.filter(
      (r) =>
        (cuisine === "all" || r.cuisine === cuisine) &&
        (query === "" || r.name.toLowerCase().includes(query)),
    );
    if (sort === "high") result.sort((a, b) => b.rating - a.rating);
    if (sort === "low") result.sort((a, b) => a.rating - b.rating);
    return result;
  }, [restaurants, search, cuisine, sort]);

  return (
    <div className="restaurants-page">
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

      <main className="home-main">
        <h1 className="restaurants-title">Browse Restaurants</h1>
        <form
          className="restaurant-controls"
          onSubmit={(e) => e.preventDefault()}
        >
          <label>
            Search
            <input
              type="search"
              placeholder="Restaurant name"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </label>
          <label>
            Cuisine
            <select
              value={cuisine}
              onChange={(e) => setCuisine(e.target.value)}
            >
              <option value="all">All cuisines</option>
              {cuisines.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </label>
          <label>
            Sort by rating
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortOrder)}
            >
              <option value="none">Default</option>
              <option value="high">Highest first</option>
              <option value="low">Lowest first</option>
            </select>
          </label>
        </form>

        {visible.length === 0 ?
          <p className="restaurants-empty">No restaurants match your filters.</p>
        : <ul className="restaurant-list">
            {visible.map((restaurant) => (
              <Restaurant key={restaurant.id} {...restaurant} />
            ))}
          </ul>
        }
      </main>
    </div>
  );
}

export default Restaurants;
