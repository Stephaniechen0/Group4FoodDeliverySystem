import { Link } from "react-router-dom";
import Restaurant from "../Restaurant/Restaurant";
import "./Home.css";
import { useEffect, useState } from "react";
import { Restaurant as Res } from "../../types";
import { getAllRestaurants } from "../../services/RestaurantService";

function Home() {
  const [restaurants, setRestaurants] = useState<Res[]>([]);

  useEffect(() => {
    (async function () {
      setRestaurants(await getAllRestaurants());
    })();
  }, []);

  return (
    <div className="home-page">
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
        <h2>Restaurants</h2>
        <Link className="home-browse-link" to="/restaurants">
          Browse all restaurants
        </Link>
        <ul className="restaurant-list">
          {restaurants.map((restaurant) => (
            <Restaurant key={restaurant.id} {...restaurant} />
          ))}
        </ul>
      </main>
    </div>
  );
}

export default Home;
