// /Protected Routes (Basic Authentication)

import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
  const isLoggedIn = localStorage.getItem("token");

  return isLoggedIn ? children : <Navigate to="/" />;
};

export default ProtectedRoute;


// Token exists → allow

// Token missing → redirect to login