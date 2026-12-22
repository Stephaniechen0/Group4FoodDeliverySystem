import type { FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import './Login.css';

function Login() {
  const navigate = useNavigate();

  const handleSubmit = async () => {
    // Validate login credentials here

    // If login is successful:
    localStorage.setItem('isLoggedIn', 'true');

    navigate('/restaurants/1/menu');
  };

  return (
    <main className="login-page container-fluid">
      <div className="row min-vh-100">
        <section className="login-panel col-12 d-flex align-items-center justify-content-center">
          <div className="login-content">
            <a
              className="brand-lockup mobile-brand"
              href="/"
              aria-label="Food Delivery Service home"
            >
              <span className="brand-mark" aria-hidden="true">:)</span>
              <span>Food Delivery System</span>
            </a>

            <div className="login-heading">
              <span className="welcome-label">WELCOME BACK</span>
              <h2>Sign in to your account</h2>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label" htmlFor="email">
                  Email address
                </label>
                <input
                  className="form-control form-control-lg"
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  required
                />
              </div>

              <div className="mb-3">
                <div className="d-flex justify-content-between align-items-center">
                  <label className="form-label" htmlFor="password">
                    Password
                  </label>
                </div>
                <input
                  className="form-control form-control-lg"
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  required
                />
              </div>

              <br />

              <button
                className="btn btn-primary btn-lg w-100 login-button"
                type="submit"
              >
                Sign in
              </button>
            </form>
          </div>
        </section>
      </div>
    </main>
  );
}

export default Login;
