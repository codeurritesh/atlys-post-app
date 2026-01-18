import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  type ReactNode,
} from "react";
import { useCredentials } from "../CredentialsContext";

type User = {
  userName: string;
};

type AuthContextType = {
  user: User | null;
  isAuthenticated: boolean;
  login: (userName: string, password: string) => boolean;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

type AuthProviderProps = {
  children: ReactNode;
};

const STORAGE_KEY = "auth_user";

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const { validateUser } = useCredentials();
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const storedUser = sessionStorage.getItem(STORAGE_KEY);
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const login = (userName: string, password: string): boolean => {
    const isValid = validateUser(userName, password);

    if (isValid) {
      const userData = { userName };
      setUser(userData);
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(userData));
    }

    return isValid;
  };

  const logout = () => {
    alert("Logged Out Successfully");
    sessionStorage.removeItem(STORAGE_KEY);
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
