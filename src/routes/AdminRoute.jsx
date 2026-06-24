import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { isAdminRole } from "../utils/roles";

export default function AdminRoute() {
  const { user, loading } = useAuth();

  if (loading) return <div>Cargando...</div>;
  if (!isAdminRole(user?.rol)) return <Navigate to="/dashboard" replace />;

  return <Outlet />;
}
