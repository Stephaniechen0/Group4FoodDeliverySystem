import axios from "axios";
import type { User } from "../components/Context/UserContext";
import { API_BASE_URL } from "./api";

interface LoginCredentials {
  email: string;
  password: string;
}

export async function loginUser(credentials: LoginCredentials): Promise<User> {
  const response = await axios.post<User>(
    `${API_BASE_URL}/user/login`,
    credentials,
  );
  return response.data;
}