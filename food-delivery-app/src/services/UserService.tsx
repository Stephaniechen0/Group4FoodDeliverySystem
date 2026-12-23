import axios from "axios";
import type { User } from "../components/Context/UserContext";

const API_URL = "http://localhost:3001";

interface LoginCredentials {
  email: string;
  password: string;
}

interface UserResponse extends User {
  password: string;
}

// receives email/pass from login, saves credentials to backend
export async function loginUser(credentials: LoginCredentials): Promise<User> {
  const response = await axios.get<UserResponse[]>(`${API_URL}/users`, {
    params: {
      email: credentials.email,
      password: credentials.password
    }
  });

  const matchedUser = response.data[0];

  if (!matchedUser) {
    throw new Error("Invalid email or password");
  }

  const { password, ...user } = matchedUser;

  return user;
}