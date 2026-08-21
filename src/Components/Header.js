import { Link, useNavigate } from 'react-router-dom';

function Header({ user, setUser }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('user');
    setUser(null);
    navigate('/');
  };

  return (
    <nav className="navbar navbar-expand-lg bg-danger-subtle shadow-sm">
      <div className="container">
        <Link className="navbar-brand fw-bold text-danger" to="/">
          PinkCart
        </Link>

        <div className="d-flex align-items-center gap-3">
          <Link className="text-decoration-none text-dark fs-5 fw-semibold" to="/products">
            Products
          </Link>

          {user && (
            <>
              <Link className="text-decoration-none text-dark" to="/cart">
                Cart
              </Link>
              <Link className="text-decoration-none text-dark" to="/orders">
                Orders
              </Link>
            </>
          )}

          {!user ? (
            <>
              <Link className="btn btn-outline-danger fs-5 px-3" to="/login">
                Login
              </Link>
              <Link className="btn btn-danger fs-5 px-3" to="/register">
                Register
              </Link>
            </>
          ) : (
            <>
              <span className="fw-bold">Hi, {user.name}</span>
              <button className="btn btn-outline-danger btn-sm" onClick={handleLogout}>
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Header;