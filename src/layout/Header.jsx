import { useNavigate } from 'react-router-dom';

function Header() {
  const navigation = useNavigate();

  function handleHomeNavigation() {
    navigation('/');
  }

  function handleLoginNavigation() {
    navigation('/login');
  }

  function handleRegisterNavigation() {
    navigation('/register');
  }

  return (
    <header className="bg-dark text-white py-3 shadow-sm">
      <div className="container d-flex justify-content-between align-items-center">
        <h2
          onClick={handleHomeNavigation}
          className="mb-0 d-inline-block"
          style={{ cursor: 'pointer' }}
        >
          Sony Rental
        </h2>

        <div className="d-flex gap-2">
          <button
            onClick={handleLoginNavigation}
            className="btn btn-outline-light btn-sm"
          >
            Login
          </button>

          <button
            onClick={handleRegisterNavigation}
            className="btn btn-primary btn-sm"
          >
            Register
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;