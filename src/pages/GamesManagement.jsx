import { useEffect, useState } from 'react';
import { createGame, deleteGame, getAllGames } from '../api/gameApi';

function GamesManagement() {
  const [games, setGames] = useState([]);
  const [newGameName, setNewGameName] = useState('');
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  async function loadGames() {
    try {
      const data = await getAllGames();
      setGames(data);
    } catch (error) {
      setErrorMessage(
        error.response?.data?.message ||
          'Došlo je do greške pri učitavanju igrica.'
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadGames();
  }, []);

  async function handleAddGame(e) {
    e.preventDefault();

    setErrorMessage('');
    setSuccessMessage('');

    if (!newGameName.trim()) {
      setErrorMessage('Morate uneti naziv igrice.');
      return;
    }

    try {
      await createGame(newGameName);
      setNewGameName('');
      setSuccessMessage('Igrica je uspešno dodata.');
      await loadGames();
    } catch (error) {
      setErrorMessage(
        error.response?.data?.message ||
          'Došlo je do greške pri dodavanju igrice.'
      );
    }
  }

  async function handleDeleteGame(id) {
    setErrorMessage('');
    setSuccessMessage('');

    try {
      await deleteGame(id);
      setSuccessMessage('Igrica je uspešno obrisana.');
      await loadGames();
    } catch (error) {
      setErrorMessage(
        error.response?.data?.message ||
          'Došlo je do greške pri brisanju igrice.'
      );
    }
  }

  return (
    <div className="container py-5">
      <h1 className="mb-4">Upravljanje igricama</h1>

      <div className="card shadow-sm border-0 rounded-4 mb-4">
        <div className="card-body p-4">
          <h4 className="mb-3">Dodaj novu igricu</h4>

          <form onSubmit={handleAddGame} className="d-flex gap-2">
            <input
              type="text"
              className="form-control"
              placeholder="Unesite naziv igrice"
              value={newGameName}
              onChange={(e) => setNewGameName(e.target.value)}
            />

            <button type="submit" className="btn btn-primary px-4">
              Dodaj
            </button>
          </form>
        </div>
      </div>

      {errorMessage && (
        <div className="alert alert-danger">{errorMessage}</div>
      )}

      {successMessage && (
        <div className="alert alert-success">{successMessage}</div>
      )}

      <div className="card shadow-sm border-0 rounded-4">
        <div className="card-body p-4">
          <h4 className="mb-3">Lista igrica</h4>

          {loading ? (
            <p>Učitavanje igrica...</p>
          ) : games.length === 0 ? (
            <div className="alert alert-info mb-0">
              Trenutno nema dodatih igrica.
            </div>
          ) : (
            <div className="table-responsive">
              <table className="table table-striped align-middle mb-0">
                <thead className="table-dark">
                  <tr>
                    <th>ID</th>
                    <th>Naziv igrice</th>
                    <th className="text-center">Akcija</th>
                  </tr>
                </thead>
                <tbody>
                  {games.map((game) => (
                    <tr key={game.id}>
                      <td>{game.id}</td>
                      <td>{game.name}</td>
                      <td className="text-center">
                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() => handleDeleteGame(game.id)}
                        >
                          Obriši
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default GamesManagement;