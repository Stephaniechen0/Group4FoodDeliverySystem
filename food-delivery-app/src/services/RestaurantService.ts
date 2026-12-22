import axios from "axios";
import { Restaurant } from "../types";

const API_URL = 'http://localhost:3001';

export async function getAllRestaurants(): Promise<Restaurant[]> {
    return (await axios.get<Restaurant[]>(`${API_URL}/restaurants`)).data;
}