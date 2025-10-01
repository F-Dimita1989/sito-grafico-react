import React from 'react';
import { Navigate } from 'react-router-dom';
import { useUser } from '../hooks/useUser';

interface PrivateRouteProps {
  children: React.ReactNode;
}

const PrivateRoute: React.FC<PrivateRouteProps> = ({ children }) => {
  const { user } = useUser();

  // Se l'utente non è loggato, reindirizza alla pagina di login
  if (!user || !user.loggedIn) {
    return <Navigate to="/login" replace />;
  }

  // Se l'utente è loggato, mostra il contenuto protetto
  return <>{children}</>;
};

export default PrivateRoute;
