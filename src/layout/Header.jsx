import { useNavigate, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../redux/slice/authSlice';

function Header() {
  const navigation = useNavigate();
  const dispatch = useDispatch();

  const { currentUser, isAuthenticated } = useSelector((state) => state.auth);

  function handleHomeNavigation() {
    navigation('/');
  }

  function handleLoginNavigation() {
    navigation('/login');
  }

  function handleRegisterNavigation() {
    navigation('/register');
  }

  function handleLogout() {
    dispatch(logout());
    navigation('/');
  }

  return (
    <header className="bg-dark text-white py-3 shadow-sm">
      <div className="container d-flex justify-content-between align-items-center">
        <div className="d-flex align-items-center">
        <h2
          onClick={handleHomeNavigation}
          className="mb-0"
          style={{ cursor: 'pointer' }}
        >
          Sony Rental
        </h2>

        {isAuthenticated &&
          (currentUser?.isAdmin ? (
            <div className="d-flex align-items-center gap-2 ms-3">
              <Link
                to="/reservations"
                className="btn btn-outline-light px-4 py-2 fw-semibold rounded-3"
              >
                Rezervacije
              </Link>

              <Link
                to="/games-management"
                className="btn btn-outline-light px-4 py-2 fw-semibold rounded-3"
              >
                Igrice
              </Link>
            </div>
          ) : (
            <Link
              to="/my-reservations"
              className="btn btn-outline-light ms-3 px-4 py-2 fw-semibold rounded-3"
            >
              Moje rezervacije
            </Link>
          ))}
      </div>

        {!isAuthenticated ? (
          <div className="d-flex gap-2">
            <button
              onClick={handleLoginNavigation}
              className="btn btn-outline-light"
            >
              Login
            </button>

            <button
              onClick={handleRegisterNavigation}
              className="btn btn-primary"
            >
              Register
            </button>
          </div>
        ) : (
          <div className="d-flex align-items-center gap-3">
            <span className="mb-0">
              Zdravo, <strong>{currentUser?.name}</strong>
            </span>

            <button onClick={handleLogout} className="btn btn-danger">
              Logout
            </button>
          </div>
        )}
      </div>
    </header>
  );
}

export default Header;