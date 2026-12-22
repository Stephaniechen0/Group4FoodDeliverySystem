import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './DishDetails.css';

interface Dish {
  id: string;
  restaurantId: string | number;
  name: string;
  category: string;
  price: number;
  isVeg: boolean;
  description: string;
}

interface Restaurant {
  id: string;
  name: string;
}

interface CartItem {
  id: string;
  dishId: string;
  restaurantId: string | number;
  restaurantName: string;
  name: string;
  description?: string;
  quantity: number;
  price: number;
}

function DishDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [dish, setDish] = useState<Dish | null>(null);
  const [restaurant, setRestaurant] = useState<Restaurant | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [adding, setAdding] = useState(false);

  // Fetch dish and restaurant details
  useEffect(() => {
    const fetchDish = async () => {
      try {
        setLoading(true);
        setError('');

        const response = await fetch(
          `http://localhost:3001/dishes/${id}`
        );

        if (!response.ok) {
          throw new Error('Failed to fetch dish');
        }

        const data: Dish = await response.json();
        setDish(data);

        const restaurantResponse = await fetch(
          `http://localhost:3001/restaurants/${data.restaurantId}`
        );

        if (!restaurantResponse.ok) {
          throw new Error('Failed to fetch restaurant');
        }

        const restaurantData: Restaurant =
          await restaurantResponse.json();

        setRestaurant(restaurantData);

      } catch (error) {
        setError('Unable to load dish details.');
        console.error('Error fetching dish:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchDish();
  }, [id]);

  // Add dish to cart
  const handleAddToCart = async () => {
    if (!dish || !restaurant) return;

    try {
      setAdding(true);
      setError('');
      setAdded(false);

      // Get all existing cart items
      const response = await fetch(
        'http://localhost:3001/cartItems'
      );

      if (!response.ok) {
        throw new Error('Failed to check cart');
      }

      const existingItems: CartItem[] = await response.json();

      // Check whether this dish already exists in the cart
      const existingItem = existingItems.find(
        (item) =>
          String(item.dishId) === String(dish.id) &&
          String(item.restaurantId) === String(dish.restaurantId)
      );

      if (existingItem) {
        // Update the existing item's quantity
        const cartResponse = await fetch(
          `http://localhost:3001/cartItems/${existingItem.id}`,
          {
            method: 'PATCH',
            headers: {
              'Content-Type': 'application/json'
            },
            body: JSON.stringify({
              quantity: existingItem.quantity + quantity
            })
          }
        );

        if (!cartResponse.ok) {
          throw new Error('Failed to update cart item');
        }

      } else {
        // Add a new item if it does not exist
        const cartResponse = await fetch(
          'http://localhost:3001/cartItems',
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json'
            },
            body: JSON.stringify({
              dishId: dish.id,
              restaurantId: dish.restaurantId,
              restaurantName: restaurant.name,
              name: dish.name,
              description: dish.description,
              price: dish.price,
              quantity: quantity
            })
          }
        );

        if (!cartResponse.ok) {
          throw new Error('Failed to add cart item');
        }
      }

      setAdded(true);

    } catch (error) {
      setError('Unable to add item to cart.');
      console.error('Error adding to cart:', error);

    } finally {
      setAdding(false);
    }
  };

  // Loading state
  if (loading) {
    return <p>Loading dish details...</p>;
  }

  // Error state
  if (error && !dish) {
    return <p className="no-results">{error}</p>;
  }

  // Dish not found
  if (!dish) {
    return <p>Dish not found.</p>;
  }

  return (
    <div className="dish-details">
      <h1>{dish.name}</h1>

      <p className="text-muted">{restaurant?.name}</p>

      <p className="dish-description">
        {dish.description}
      </p>

      <div className="dish-info">
        <span>
          <strong>Category:</strong> {dish.category}
        </span>

        <span>
          <strong>Price:</strong> ${dish.price}
        </span>

        <span>
          <strong>Type:</strong> {dish.isVeg ? 'Veg' : 'Non-Veg'}
        </span>
      </div>

      <div className="cart-controls">
        <label>
          Quantity:

          <input
            type="number"
            min="1"
            value={quantity}
            onChange={(e) =>
              setQuantity(
                Math.max(1, Number(e.target.value))
              )
            }
          />
        </label>

        <button
          type="button"
          onClick={handleAddToCart}
          disabled={adding}
        >
          {adding ? 'Adding...' : 'Add to Cart'}
        </button>
      </div>

      {added && (
        <div>
          <p className="added-message">
            Added to cart!
          </p>

          <button
            type="button"
            onClick={() => navigate('/cart')}
          >
            View Cart
          </button>
        </div>
      )}

      {error && (
        <p className="no-results">{error}</p>
      )}
    </div>
  );
}

export default DishDetails;
