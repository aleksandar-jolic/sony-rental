import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { login } from '../api/authApi';
import { useDispatch } from 'react-redux';
import { loginSuccess } from '../redux/slice/authSlice';

function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();

    setErrorMessage('');
    setLoading(true);

    try {
      const data = await login(email, password);

      dispatch(loginSuccess(data.user));

      navigate('/');
    } catch (error) {
      setErrorMessage(
        error.response?.data?.message || 'Došlo je do greške prilikom prijave.'
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-12 col-md-8 col-lg-5">
          <div
            className="card border-0 shadow-lg rounded-4"
            style={{ background: 'rgba(255,255,255,0.92)' }}
          >
            <div className="card-body p-4 p-md-5">
              <div className="text-center mb-4">
                <h1 className="h2 fw-bold mb-2">Dobrodošli nazad</h1>
                <p className="text-muted mb-0">
                  Prijavite se na vaš Sony Rental nalog
                </p>
              </div>

              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label htmlFor="email" className="form-label fw-semibold">
                    Email adresa
                  </label>
                  <input
                    type="email"
                    className="form-control form-control-lg rounded-3"
                    id="email"
                    placeholder="Unesite email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="password" className="form-label fw-semibold">
                    Lozinka
                  </label>
                  <input
                    type="password"
                    className="form-control form-control-lg rounded-3"
                    id="password"
                    placeholder="Unesite lozinku"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>

                {errorMessage && (
                  <div className="alert alert-danger py-2" role="alert">
                    {errorMessage}
                  </div>
                )}

                <button
                  type="submit"
                  className="btn btn-primary w-100 py-3 rounded-pill fw-semibold shadow"
                  disabled={loading}
                >
                  {loading ? 'Prijava u toku...' : 'Prijavite se'}
                </button>
              </form>

              <div className="text-center mt-4">
                <span className="text-muted">Nemate nalog? </span>
                <Link to="/register" className="text-decoration-none fw-semibold">
                  Registrujte se
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;