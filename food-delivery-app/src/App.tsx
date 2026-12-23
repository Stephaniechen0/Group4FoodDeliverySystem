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
import { UserProvider, UseUser } from './components/Context/UserContext';
import Layout from "./components/Layout/Layout";

function ProtectedRoutes() {
  const { user } = UseUser();

  return user ? <Outlet /> : <Navigate to="/login" replace />;
}

function AppRoutes() {
  const navigate = useNavigate();

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/restaurants" element={<Restaurants />} />

        <Route element={<ProtectedRoutes />}>
          <Route path="/restaurants/:id/menu" element={<RestaurantMenu />} />
          <Route path="/dishes/:id" element={<DishDetails />} />
        </Route>
      </Route>

      <Route element={<ProtectedRoutes />}>
        <Route
          path="/cart"
          element={<Cart onCheckout={() => navigate("/checkout")} />}
        />
        <Route
          path="/checkout"
          element={<Checkout onBack={() => navigate("/cart")} />}
        />
      </Route>

      <Route path="/login" element={<Login />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

function App() {
  return (
    <UserProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </UserProvider>
  );
}

export default App;
