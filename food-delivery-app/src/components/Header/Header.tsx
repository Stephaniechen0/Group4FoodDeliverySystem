import { Link } from "react-router-dom";
import { UseUser } from "../Context/UserContext";

function Header() {
  const { user, setUser } = UseUser();

  return (
    <header className="cart-header">
      <Link className="cart-brand" to="/">
        <span className="cart-brand-mark">:)</span>
        Food Delivery Service
      </Link>

      <nav className="cart-header-actions">
        {user ? (
          <>
            <span>Welcome, {user.name}!</span>
            <button
              className="btn header-login-link"
              onClick={() => setUser(null)}
            >
              Logout
            </button>
          </>
        ) : (
          <Link to="/login" className="btn header-login-link">
            Login
          </Link>
        )}

        <Link className="btn header-cart-link" to="/cart">
          Cart
        </Link>
      </nav>
    </header>
  );
}

export default Header;