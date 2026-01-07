import { Navigate, Outlet } from "react-router-dom";

export default function RequireAuth() {
    const raw = localStorage.getItem("user");
    const user = raw ? JSON.parse(raw) : null;

    if (!user?.loggedIn) return <Navigate to="/login" replace />;

    return <Outlet />;
}
