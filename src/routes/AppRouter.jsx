import { Routes, Route } from 'react-router-dom';
import Home from '../pages/Home';
import Login from '../pages/Login';
import Register from '../pages/Register';
import Rent from '../pages/Rent';
import MyReservations from '../pages/MyReservations';
import Reservations from '../pages/Reservations';
import ProtectedRoute from './ProtectedRoute';
import GamesManagement from '../pages/GamesManagement';

function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route
        path="/rent"
        element={
          <ProtectedRoute requireUser={true}>
            <Rent />
          </ProtectedRoute>
        }
      />

      <Route
        path="/my-reservations"
        element={
          <ProtectedRoute requireUser={true}>
            <MyReservations />
          </ProtectedRoute>
        }
      />

      <Route
        path="/reservations"
        element={
          <ProtectedRoute requireAdmin={true}>
            <Reservations />
          </ProtectedRoute>
        }
      />

      <Route
        path="/games-management"
        element={
          <ProtectedRoute requireAdmin={true}>
            <GamesManagement />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}

export default AppRouter;