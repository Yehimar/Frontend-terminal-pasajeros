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
      }, 3500); 
      return () => clearTimeout(timer);
    }
  }, [auth.isAuthenticated]);

  if (isChecking) {
    return null; 7
  }

  if (shouldRedirect) {
    return <Navigate to="/login" replace />;
  }


  return children ? children : <Outlet />;
};

export default RouteProtected;
