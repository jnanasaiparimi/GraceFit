import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ allowedRoles, user, children }) => {
  if (!user) {
    // Not logged in — redirect to login or landing page
    return <Navigate to="/login" replace />;
  }

  if (!allowedRoles.includes(user.role)) {
    // Logged in but unauthorized role — you can redirect or show a message
    return <Navigate to="/home" replace />;
  }

  // Authorized — render children
  return children;
};

export default ProtectedRoute;
