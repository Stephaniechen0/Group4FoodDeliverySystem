import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom';

import Login from './components/Login/Login';
import Cart from './components/CartCheckout/Cart';
import Checkout from './components/CartCheckout/Checkout';
import NotFound from './components/NotFound/NotFound';

function AppRoutes() {
  const navigate = useNavigate();

  return (
    <Routes>
      <Route path="/" element={<Login />} />

      <Route
        path="/cart"
        element={
          <Cart onCheckout={() => navigate('/checkout')} />
        }
      />

      <Route
        path="/checkout"
        element={
          <Checkout onBack={() => navigate('/cart')} />
        }
      />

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
