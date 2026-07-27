import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../auth/AuthProvider';
import { useLoader } from '../context/LoaderContext';
import { useEffect, useState } from 'react';

const RouteProtected = ({ children }) => {
  const auth = useAuth();
  const { showLoader, hideLoader } = useLoader();
  const [shouldRedirect, setShouldRedirect] = useState(false);
  const [isChecking, setIsChecking] = useState(false);

  useEffect(() => {
    if (!auth.isAuthenticated) {
      showLoader();
      setIsChecking(true);
      const timer = setTimeout(() => {
        setShouldRedirect(true);
        hideLoader();
        setIsChecking(false);
      }, 3500); // ⏱ mismo tiempo que handleLogout
      return () => clearTimeout(timer);
    }
  }, [auth.isAuthenticated]);

  if (isChecking) {
    return null; // se asume que el loader está activo visualmente
  }

  if (shouldRedirect) {
    return <Navigate to="/login" replace />;
  }

  // Si está autenticado, renderiza el contenido
  return children ? children : <Outlet />;
};

export default RouteProtected;
