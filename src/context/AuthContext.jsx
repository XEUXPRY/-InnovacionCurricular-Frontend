import { createContext, useContext, useCallback } from 'react';
import { useAuth } from '../hooks/useAuth';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const auth = useAuth();

  return (
    <AuthContext.Provider value={auth}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuthContext = () => {
  const contexto = useContext(AuthContext);
  if (!contexto) {
    throw new Error('useAuthContext debe usarse dentro de AuthProvider');
  }
  return contexto;
};