import axios from "axios";
import { RestaurantData } from "../types";
import { fetchData } from "./ServiceUtil";

const API_URL = 'http://localhost:3001';

export async function getAllRestaurants(): Promise<RestaurantData[]> {
    return await fetchData<RestaurantData[]>(`${API_URL}/restaurants`);
}