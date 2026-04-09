import { Navigate } from "react-router-dom";

const PublicRoute = ({ children }) => {
  const token = localStorage.getItem("accessToken");
  const user = JSON.parse(localStorage.getItem("user"));

  if (token && user) {
    // Redirect to profile if already logged in
    return <Navigate to="/profile" replace />;
  }

  return children;
};

export default PublicRoute;
