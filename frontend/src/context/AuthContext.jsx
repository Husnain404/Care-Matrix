import { createContext, useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate(); // Changed from 'router' to 'navigate' for clarity

  // Check if user is logged in
  useEffect(() => {
    const checkLoggedIn = async () => {
      try {
        const storedToken = localStorage.getItem('token');
        if (!storedToken) {
          setLoading(false);
          return;
        }

        const res = await axios.get('/api/auth/me', {
          headers: {
            Authorization: `Bearer ${storedToken}`
          }
        });

        setUser(res.data.data);
        setToken(storedToken);
      } catch (err) {
        localStorage.removeItem('token');
        setUser(null);
        setToken(null);
      } finally {
        setLoading(false);
      }
    };

    checkLoggedIn();
  }, []);

  // Login user
  const login = async (username, password) => {
    try {
      const res = await axios.post('http://localhost:3000/api/auth/login', { username, password });
       console.log('Login response:', res.data);
      
      localStorage.setItem('token', res.data.token);
      setToken(res.data.token);
      setUser({ ...res.data.user, role: res.data.user.role });
      
      // Redirect based on role
      switch(res.data.role) {
        case 'admin':
          navigate('/LabAdmin');
          break;
        case 'lab_technician':
          navigate('/Lab');
          break;
        case 'receptionist':
          navigate('/OPD');
          break;
        default:
          navigate('/');
      }
    } catch (err) {
      throw err;
    }
  };

  // Logout user
  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
    setToken(null);
    navigate('/login');
  };

  // Check if user has required role
  const hasRole = (requiredRole) => {
    if (!user) return false;
    return user.role === requiredRole;
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      token, 
      loading, 
      login, 
      logout, 
      hasRole 
    }}>
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook for consuming auth context
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

// Default export (optional - only include if needed elsewhere)
export default AuthContext;