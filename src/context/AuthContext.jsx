import { createContext, useContext, useEffect, useState } from "react";
import {
  createEvaluationRequest,
  createUserRequest,
  deleteUserRequest,
  getProfileRequest,
  getUsersRequest,
  loginRequest,
  logoutRequest,
  updateUserRequest,
} from "../services/authService";

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [errors, setErrors] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const profile = getProfileRequest();
      profile.then((res) => {
        setUser(res.data);
        setIsAuthenticated(true);
        setLoading(false);
      }).catch(() => {
        setUser(null);
        setIsAuthenticated(false);
        setLoading(false);
      });
    } catch {
      setLoading(false);
    }
  }, []);

  const login = async (data) => {
    try {
      setErrors([]);
      await loginRequest(data);
      const profile = await getProfileRequest();
      setUser(profile.data);
      setIsAuthenticated(true);
      return true;
    } catch (error) {
      setErrors([error.response?.data?.message || "Error en login"]);
      throw error;
    }
  };

  const logout = () => {
    logoutRequest();
    setUser(null);
    setIsAuthenticated(false);
  };

  const createUser = async (data) => {
    try {
      setErrors([]);
      return (await createUserRequest(data)).data;
    } catch (error) {
      setErrors([error.response?.data?.message || "Error al crear el usuario"]);
      throw error;
    }
  };

  const getUsers = async () => (await getUsersRequest()).data;

  const updateUser = async (id, data) => {
    try {
      const result = await updateUserRequest(id, data);
      if (user?.id_usuario === Number(id)) {
        const profile = await getProfileRequest();
        setUser(profile.data);
      }
      return result.data || true;
    } catch (error) {
      setErrors([
        error.response?.data?.message || "Error al actualizar el usuario",
      ]);
      throw error;
    }
  };

  const deleteUser = async (id) => {
    await deleteUserRequest(id);
    return true;
  };

  const sendEvaluation = async (data) =>
    (await createEvaluationRequest(data)).data;

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated,
        login,
        logout,
        getUsers,
        updateUser,
        deleteUser,
        createUser,
        sendEvaluation,
        errors,
        loading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
