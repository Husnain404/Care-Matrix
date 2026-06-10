import { useContext } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext.jsx';

const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user, loading } = useContext(AuthContext);
  const location = useLocation();

  console.log('Current user:', user); 
  console.log('Allowed roles:', allowedRoles); 
  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (!user) {
    // Redirect to login page, saving the current location they were trying to access
    return <Navigate to="/Login" state={{ from: location }} replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    // User doesn't have the required role
    return (
      <Navigate 
        to="/unauthorized" 
        state={{ 
          message: `You don't have permission to access this page`,
          requiredRoles: allowedRoles,
          userRole: user.role
        }} 
        replace 
      />
    );
  }

  // User is authenticated and has the required role
  return children;
};

export default ProtectedRoute;