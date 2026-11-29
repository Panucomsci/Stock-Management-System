import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";

import { GuestRoute, ProtectedRoute } from "@/components/auth_guard";
import MainLayout from "@/layouts/main";
import LoginPage from "@/pages/login/login_pages";
import CarsPage from "@/pages/cars/cars_page";
import SettingPage from "@/pages/setting/setting_page";
import { getAccessToken } from "@/services/session";

function FallbackRedirect() {
    return <Navigate to={getAccessToken() ? "/cars" : "/login"} replace />;
}

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route element={<GuestRoute />}>
                    <Route path="/login" element={<LoginPage />} />
                </Route>

                <Route element={<ProtectedRoute />}>
                    <Route element={<MainLayout />}>
                        <Route path="/cars" element={<CarsPage />} />
                        <Route path="/setting" element={<SettingPage />} />
                    </Route>
                </Route>

                <Route path="*" element={<FallbackRedirect />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
