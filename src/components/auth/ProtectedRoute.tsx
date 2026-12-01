import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../../context/useAuth";

type Props = {
  children: React.ReactNode;
  requiredRole?: string;
};

function ProtectedRoute({ children, requiredRole }: Props) {
  const { isLoggedIn, isLoading, user } = useAuth();

  // Warten, bis die Sitzung geprüft wurde
  if (isLoading) {
    return <div>Lade Benutzersitzung...</div>;
  }

  // Nicht angemeldet
  if (!isLoggedIn) {
    return <Navigate to="/login" replace />;
  }

  // Fehlende Berechtigung
  if (requiredRole && user?.role !== requiredRole) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
}

export default ProtectedRoute;
