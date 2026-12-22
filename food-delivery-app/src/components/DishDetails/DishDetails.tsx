import { useState } from 'react';
import './DishDetails.css';

interface Dish {
  id: number;
  name: string;
  category: string;
  price: number;
  isVeg: boolean;
  description: string;
}

// Temporary static data
const MOCK_DISH: Dish = {
  id: 1,
  name: 'Margherita Pizza',
  category: 'Pizza',
  price: 12,
  isVeg: true,
  description: 'Fresh mozzarella, tomato sauce, and basil on a thin crust.',
};

function DishDetails() {
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  return (
    <div className="dish-details">
      <h1>{MOCK_DISH.name}</h1>

      <p className="dish-description">{MOCK_DISH.description}</p>

      <div className="dish-info">
        <span><strong>Category:</strong> {MOCK_DISH.category}</span>
        <span><strong>Price:</strong> ${MOCK_DISH.price}</span>
        <span><strong>Type:</strong> {MOCK_DISH.isVeg ? 'Veg' : 'Non-Veg'}</span>
      </div>

      <div className="cart-controls">
        <label>
          Quantity:
          <input
            type="number"
            min="1"
            value={quantity}
            onChange={(e) => setQuantity(Math.max(1, Number(e.target.value)))}
          />
        </label>

        <button type="button">
          Add to Cart
        </button>
      </div>

      {added && <p className="added-message">Added to cart!</p>}
    </div>
  );
}

export default DishDetails;