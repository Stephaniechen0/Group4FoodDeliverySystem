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
      <header className="home-header">
        <Link className="home-brand" to="/">
          Food Delivery App
        </Link>
        <h1 className="home-title">Food Delivery App</h1>
        <Link className="btn btn-primary home-login" to="/login">
          Login
        </Link>
      </header>

      <main className="home-main">
        <h2>Restaurants</h2>
        <Link to="/restaurants">Browse all restaurants</Link>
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
