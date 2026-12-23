import { Link } from "react-router-dom";
import Restaurant from "../Restaurant/Restaurant";
import "./Home.css";
import { type ReactPromise, Suspense, use } from "react";
import { RestaurantData } from "../../types";
import { getAllRestaurants } from "../../services/RestaurantService";
import ErrorBoundary from "../ErrorBoundary/ErrorBoundary";

function HomeRestaurantList({
  prom,
}: {
  prom: ReactPromise<RestaurantData[]>;
}) {
  const restaurants = use(prom);
  return (
    <ul className="restaurant-list">
      {restaurants.map((restaurant) => (
        <Restaurant key={restaurant.id} {...restaurant} />
      ))}
    </ul>
  );
}

function Home() {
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
        <Link className="btn btn-primary" to="/restaurants">Browse all restaurants</Link>
        <Suspense fallback={<p>Loading restaurants...</p>}>
          <ErrorBoundary fallback={<p>Failed to load restaurants.</p>}>
            <HomeRestaurantList prom={getAllRestaurants()} />
          </ErrorBoundary>
        </Suspense>
      </main>
    </div>
  );
}

export default Home;
