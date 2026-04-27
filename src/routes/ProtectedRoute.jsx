import { useSelector } from 'react-redux';
import { Navigate } from 'react-router-dom';

function ProtectedRoute({
  children,
  requireAdmin = false,
  requireUser = false,
}) {
  const { isAuthenticated, currentUser } = useSelector((state) => state.auth);

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (requireAdmin && !currentUser?.isAdmin) {
    return <Navigate to="/" replace />;
  }

  if (requireUser && currentUser?.isAdmin) {
    return <Navigate to="/reservations" replace />;
  }

  return children;
}

export default ProtectedRoute;