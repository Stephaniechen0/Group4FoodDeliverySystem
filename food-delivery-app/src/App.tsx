import './App.css';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import RestaurantMenu from './components/RestaurantMenu/RestaurantMenu';
import DishDetails from './components/DishDetails/DishDetails';

function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/restaurants/1/menu">Restaurant Menu</Link> |{' '}
        <Link to="/dishes/1">Dish Details</Link>
      </nav>

      <Routes>
        <Route path="/restaurants/:id/menu" element={<RestaurantMenu />} />
        <Route path="/dishes/:id" element={<DishDetails />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
