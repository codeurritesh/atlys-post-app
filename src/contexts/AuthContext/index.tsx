import React, {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from "react";
import { useCredentials } from "../CredentialsContext";

type User = {
  email: string;
};

type AuthContextType = {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => boolean;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

type AuthProviderProps = {
  children: ReactNode;
};

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const { validateUser } = useCredentials();
  const [user, setUser] = useState<User | null>(null);

  const login = (email: string, password: string): boolean => {
    const isValid = validateUser(email, password);
    if (isValid) {
      setUser({ email });
    }
    return isValid;
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: Boolean(user),
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
