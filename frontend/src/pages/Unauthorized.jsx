import { useContext } from 'react';
import { useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Unauthorized = () => {
  const { state } = useLocation();
  const { user } = useContext(AuthContext); // Properly get user from context

  return (
    <div className="p-4 max-w-md mx-auto">
      <h1 className="text-2xl font-bold text-red-600">Access Denied</h1>
      <p className="mt-2">
        {state?.message || 'You are not authorized to view this page'}
      </p>
      
      {state?.requiredRoles && (
        <div className="mt-4 space-y-2">
          <p>Required roles: {state.requiredRoles.join(', ')}</p>
          <p>Your role: {user?.role || 'Not available'}</p>
        </div>
      )}
    </div>
  );
};

export default Unauthorized;