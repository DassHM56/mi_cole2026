import { Navigate } from 'react-router-dom';
import authService from '../services/authService';

function ProtectedRoute({ children }) {
  if (!authService.estaAutenticado()) {
    return <Navigate to="/" replace />;
  }
  return children;
}

export default ProtectedRoute;
