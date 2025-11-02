import { useContext } from "react";
import { Navigate } from "react-router";
import { AuthContext } from "./AuthProvider";

const ProtectedRoute = ({ children }) => {
  const { isLogin } = useContext(AuthContext);
  const id = localStorage.getItem("USER_ID");

  // If not logged in, redirect to login
  if (!isLogin || !id) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;
