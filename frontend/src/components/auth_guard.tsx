import { Navigate, Outlet } from "react-router-dom";
import { getAccessToken } from "@/services/session";

export function ProtectedRoute() {
    if (!getAccessToken()) {
        return <Navigate to="/login" replace />;
    }

    return <Outlet />;
}

export function GuestRoute() {
    if (getAccessToken()) {
        return <Navigate to="/cars" replace />;
    }

    return <Outlet />;
}
