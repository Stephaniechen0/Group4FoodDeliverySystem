import "./App.css";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useNavigate,
  Navigate,
  Outlet,
} from "react-router-dom";

import RestaurantMenu from "./components/RestaurantMenu/RestaurantMenu";
import DishDetails from "./components/DishDetails/DishDetails";
import Home from './components/Home/Home';
import Restaurants from './components/Restaurants/Restaurants';
import Login from './components/Login/Login';
import Cart from './components/CartCheckout/Cart';
import Checkout from './components/CartCheckout/Checkout';
import NotFound from './components/NotFound/NotFound';

function ProtectedRoutes() {
  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";

  return isLoggedIn ? <Outlet /> : <Navigate to="/" replace />;
}

function AppRoutes() {
  const navigate = useNavigate();
  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/restaurants" element={<Restaurants />} />
      <Route path="/login" element={<Login />} />

      <Route element={<ProtectedRoutes />}>
        <Route path="/restaurants/:id/menu" element={<RestaurantMenu />} />
        <Route path="/dishes/:id" element={<DishDetails />} />
        <Route
          path="/cart"
          element={<Cart onCheckout={() => navigate("/checkout")} />}
        />
        <Route
          path="/checkout"
          element={<Checkout onBack={() => navigate("/cart")} />}
        />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}

export default App;
