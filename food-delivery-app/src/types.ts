export interface RestaurantData {
  id: string;
  name: string;
  cuisine: string;
  rating: number;
  description: string;
}

export interface DishData {
  id: string;
  restaurantId: string;
  name: string;
  category: string;
  price: number;
  isVeg: boolean;
  description: string;
}

export interface CartItem {
  id: string;
  dishId: string;
  restaurantId: string | number;
  restaurantName: string;
  name: string;
  description?: string;
  quantity: number;
  price: number;
}