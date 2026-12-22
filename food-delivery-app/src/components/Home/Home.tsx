import { Link } from 'react-router-dom';
import Restaurant, { RestaurantData } from '../Restaurant/Restaurant';
import './Home.css';

// Placeholder data until fetching is set up.
const restaurants: RestaurantData[] = [
  { id: 1, name: 'Sunny Side Kitchen', cuisine: 'Breakfast', rating: 4.5 },
  { id: 2, name: 'The Little Oven', cuisine: 'Pizza', rating: 4 },
  { id: 3, name: 'Golden Wok', cuisine: 'Chinese', rating: 3.5 },
  { id: 4, name: 'Taco Corner', cuisine: 'Mexican', rating: 5 },
];

function Home() {
  return (
    <div className="home-page">
      <header className="home-header">
        <Link className="home-brand" to="/">Food Delivery App</Link>
        <h1 className="home-title">Food Delivery App</h1>
        <Link className="btn btn-primary home-login" to="/login">Login</Link>
      </header>

      <main className="home-main">
        <h2>Restaurants</h2>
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
