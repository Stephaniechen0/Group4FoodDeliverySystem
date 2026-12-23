import { Link } from "react-router-dom";
import Restaurant from "../Restaurant/Restaurant";
import "./Home.css";
import { useEffect, useState } from "react";
import { Restaurant as Res } from "../../types";
import { getAllRestaurants } from "../../services/RestaurantService";
import { UseUser } from "../Context/UserContext";

function Home() {
  const [restaurants, setRestaurants] = useState<Res[]>([]);
  const { user, setUser } = UseUser();

  useEffect(() => {
    (async function () {
      setRestaurants(await getAllRestaurants());
    })();
  }, []);

  return (
    <div className="home-page">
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
