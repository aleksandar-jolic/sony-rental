import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { Navigate, useNavigate } from 'react-router-dom';
import BackgroundLayout from '../layout/BackgroundLayout';
import { getAllGames } from '../api/gameApi';

function Home() {
  const navigation = useNavigate();
  const { currentUser, isAuthenticated } = useSelector((state) => state.auth);

  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');

  if (isAuthenticated && currentUser?.isAdmin) {
    return <Navigate to="/reservations" replace />;
  }

  function handleNavigation() {
    navigation('/rent');
  }

  useEffect(() => {
    async function fetchGames() {
      try {
        const data = await getAllGames();
        setGames(data);
      } catch (error) {
        setErrorMessage('Došlo je do greške pri učitavanju igrica.');
      } finally {
        setLoading(false);
      }
    }

    fetchGames();
  }, []);

  return (
    <BackgroundLayout>
      <div className="container py-5">
        <h1 className="text-center">
          Zakažite već sada vaše dane korišćenja Sony PlayStationa
        </h1>

        <button
          onClick={handleNavigation}
          className="btn btn-primary px-4 py-2 mx-auto d-block mt-4 rounded-pill shadow"
          style={{
            fontSize: '1.1rem',
            fontWeight: '600',
            minWidth: '170px',
          }}
        >
          Zakažite
        </button>

        <div className="mt-5">
          <h3>Igrice koje dobijate uz sony playstation:</h3>

          {loading && <p>Učitavanje igrica...</p>}
          {errorMessage && <p className="text-danger">{errorMessage}</p>}

          {!loading && !errorMessage && (
            <ul>
              {games.map((game) => (
                <li key={game.id}>{game.name}</li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </BackgroundLayout>
  );
}

export default Home;