import './App.css';
import { BrowserRouter, Routes, Route, Link, useNavigate } from 'react-router-dom';

import RestaurantMenu from './components/RestaurantMenu/RestaurantMenu';
import DishDetails from './components/DishDetails/DishDetails';
import Login from './components/Login/Login';
import Cart from './components/CartCheckout/Cart';
import Checkout from './components/CartCheckout/Checkout';
import NotFound from './components/NotFound/NotFound';

function AppRoutes() {
  const navigate = useNavigate();

  return (
    <Routes>
      <Route path="/restaurants/:id/menu" element={<RestaurantMenu />} />
      <Route path="/dishes/:id" element={<DishDetails />} />
      <Route path="/" element={<Login />} />
      <Route path="/cart" element={<Cart onCheckout={() => navigate('/checkout')} />}/>
      <Route path="/checkout" element={<Checkout onBack={() => navigate('/cart')} />}/>
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/restaurants/1/menu">Restaurant Menu</Link> |{' '}
        <Link to="/dishes/1">Dish Details</Link> |{' '}
        <Link to="/cart">Cart</Link>
      </nav>
      <AppRoutes />
    </BrowserRouter>
  );
}

export default App;
