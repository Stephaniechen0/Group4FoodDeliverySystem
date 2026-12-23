import { DishData, RestaurantData } from "../types";
import { fetchData } from "./ServiceUtil";

const API_URL = 'http://localhost:3001';

export async function getAllRestaurants(): Promise<RestaurantData[]> {
    return await fetchData<RestaurantData[]>(`${API_URL}/restaurants`);
}

export async function getRestaurantById(id: string): Promise<RestaurantData> {
    return await fetchData(`${API_URL}/restaurants/${id}`);
}

export async function getDishesByRestaurantId(id: string): Promise<DishData[]> {
    return await fetchData(`${API_URL}/dishes?restaurantId=${id}`);
}

export async function getDishById(id: string): Promise<DishData> {
    return await fetchData(`${API_URL}/dishes/${id}`);
}