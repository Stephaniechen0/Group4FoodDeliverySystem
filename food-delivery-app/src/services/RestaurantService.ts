import axios from "axios";
import { Restaurant } from "../types";
import { API_BASE_URL } from "./api";

export async function getAllRestaurants(): Promise<Restaurant[]> {
    return (await axios.get<Restaurant[]>(`${API_BASE_URL}/restaurant`)).data;
}