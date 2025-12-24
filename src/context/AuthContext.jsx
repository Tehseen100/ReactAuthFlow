import { createContext, useState } from "react";

const AuthContext = createContext();

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState({});
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isCredentialValid, setIsCredentialValid] = useState(true);

  const userData = {
    name: "Admin",
    username: "admin",
    email: "admin@gmail.com",
    phone: "12345",
  };

  const correctCredentials = {
    username: "admin",
    password: "admin123",
  };

  const login = ({ username, password }) => {
    const isValid =
      username === correctCredentials.username &&
      password === correctCredentials.password;

    if (!isValid) {
      setIsAuthenticated(false);
      setIsCredentialValid(false);
      return;
    }

    setIsCredentialValid(true);
    setIsAuthenticated(true);
    setUser(userData);
  };

  const logout = () => {
    setIsAuthenticated(false);
    setIsCredentialValid(true);
    setUser({});
  };

  return (
    <AuthContext.Provider
      value={{
        isCredentialValid,
        isAuthenticated,
        login,
        logout,
        user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export { AuthContext };
export default AuthProvider;
