export interface RestaurantData {
  id: string;
  name: string;
  cuisine: string;
  rating: number;
  description: string;
}

export interface DishData {
  id: number;
  restaurantId: number;
  name: string;
  category: string;
  price: number;
  isVeg: boolean;
}
