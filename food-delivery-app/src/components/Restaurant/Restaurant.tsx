import { Link } from 'react-router-dom';
import './Restaurant.css';

export interface RestaurantData {
  id: number;
  name: string;
  cuisine: string;
  rating: number; // 0 to 5, halves allowed
}

const MAX_STARS = 5;

function Stars({ rating }: { rating: number }) {
  const clamped = Math.min(Math.max(rating, 0), MAX_STARS);
  const rounded = Math.round(clamped * 2) / 2;
  return (
    <span
      className="restaurant-rating"
      role="img"
      aria-label={`Rated ${rounded} out of ${MAX_STARS} stars`}
    >
      {Array.from({ length: MAX_STARS }, (_, i) => {
        const fill = Math.min(Math.max(rounded - i, 0), 1) * 100;
        return (
          <span
            key={i}
            className="star"
            style={{ ['--fill' as string]: `${fill}%` }}
            aria-hidden="true"
          >
            ★
          </span>
        );
      })}
      <span className="rating-value">{rounded.toFixed(1)}</span>
    </span>
  );
}

function Restaurant({ id, name, cuisine, rating }: RestaurantData) {
  return (
    <li className="restaurant-card">
      <h3>{name}</h3>
      <p>{cuisine}</p>
      <Stars rating={rating} />
      <Link
        to={`/restaurants/${id}/menu`}
        className="btn btn-primary"
      >
        View Menu
      </Link>
    </li>
  );
}

export default Restaurant;
