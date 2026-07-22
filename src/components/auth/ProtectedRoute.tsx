import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth} from "../../context/AuthContext";

type Props = {
  children: React.ReactNode;
};

function ProtectedRoute({ children }: Props) {
  // Später kommt dieser Wert aus AuthContext
  const { isLoggedIn } = useAuth();
  
  if (!isLoggedIn) {
    return <Navigate to="/login" replace />;
  }
  return <>{children}</>
}

export default ProtectedRoute;