import { createContext, useContext } from 'react';
import { Navigate } from 'react-router-dom';
import routes from '../../constants/routes';
import { useCredentialActions, useCurrentUser } from '../store/useCredentialsStore';
import { AuthenticatedUser, AuthenticationRequest } from './types/authentication-types';

interface AuthenticationProps {
  currentUser: AuthenticatedUser | null;
  authenticateUser(request: AuthenticationRequest): boolean;
  logoutUser(): void;
}

const AuthenticationContext = createContext<AuthenticationProps>(null!);

interface AuthenticationProviderProps {
  children: React.ReactNode;
}

function AuthenticationProvider({ children }: AuthenticationProviderProps) {
  const currentUser = useCurrentUser();
  const { setCurrentUser } = useCredentialActions();

  const authenticateUser = (request: AuthenticationRequest): boolean => {
    
    if (!request.username) return false;

    if (!request.password) return false;

    if(request.username !== '2' && request.password === '2'){
      alert('Bu şifre GörkemTakak kullanıcısının şifresidir, siz kullanamazsınız.')
    }

    if (request.password === '1' && request.username === '1') {
      setCurrentUser({
        name: 'Seyf',
        surname: 'Çank',
        userId: '1',
      });
      return true;
    }
    else if(request.password === '2' && request.username === '2'){
      setCurrentUser({
        name: 'Görkem',
        surname: 'Takak',
        userId: '2',
      });
      return true;
    }
    else{
      return false
    }
  };

  const logoutUser = () => {
    setCurrentUser(null);
  };

  const value = { currentUser, authenticateUser, logoutUser };

  return <AuthenticationContext.Provider value={value}>{children}</AuthenticationContext.Provider>;
}

function useAuthenticationContext() {
  return useContext(AuthenticationContext);
}

function RequireAuthentication({ children }: AuthenticationProviderProps) {
  const auth = useContext(AuthenticationContext);

  if (!auth.currentUser) {
    return <Navigate to={routes.login}></Navigate>;
  }

  return children;
}

export { AuthenticationProvider, RequireAuthentication, useAuthenticationContext };

