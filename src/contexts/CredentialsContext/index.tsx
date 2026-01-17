import React, {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from "react";

type Credential = {
  email: string;
  password: string;
};

type CredentialsContextType = {
  credentials: Credential[];
  validateUser: (email: string, password: string) => boolean;
  signup: (email: string, password: string) => boolean;
};

const CredentialsContext = createContext<CredentialsContextType | undefined>(
  undefined
);

//Create the test user as mentioned in the sheet
const initialCredentials: Credential[] = [
  { email: "demo@example.com", password: "password123" },
  { email: "test@user.com", password: "testpass" },
];

type CredentialsProviderProps = {
  children: ReactNode;
};

export const CredentialsProvider: React.FC<CredentialsProviderProps> = ({
  children,
}) => {
  const [credentials, setCredentials] =
    useState<Credential[]>(initialCredentials);

  const validateUser = (email: string, password: string): boolean => {
    return credentials.some(
      (user) => user.email === email && user.password === password
    );
  };

  const signup = (email: string, password: string): boolean => {
    const exists = credentials.some((user) => user.email === email);
    if (exists) return false;

    setCredentials((prev) => [...prev, { email, password }]);
    return true;
  };

  return (
    <CredentialsContext.Provider value={{ credentials, validateUser, signup }}>
      {children}
    </CredentialsContext.Provider>
  );
};

export const useCredentials = (): CredentialsContextType => {
  const context = useContext(CredentialsContext);
  if (!context) {
    throw new Error("useCredentials must be used within a CredentialsProvider");
  }
  return context;
};
