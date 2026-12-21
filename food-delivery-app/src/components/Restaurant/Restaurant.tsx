import './Restaurant.css';

export interface RestaurantData {
  id: number;
  name: string;
  cuisine: string;
}

function Restaurant({ name, cuisine }: RestaurantData) {
  return (
    <li className="restaurant-card">
      <h3>{name}</h3>
      <p>{cuisine}</p>
    </li>
  );
}

export default Restaurant;
