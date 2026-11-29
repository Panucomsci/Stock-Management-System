
import { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { CarFront, LogOut, Menu, Settings } from "lucide-react";

import { Button } from "@/components/ui/button";
import authService from "@/services/auth_service";
import { getAuthUser } from "@/services/session";

export default function MainLayout() {
    const navigate = useNavigate();
    const user = getAuthUser();
    const [menuOpen, setMenuOpen] = useState(false);

    function logout() {
        authService.logout();
        navigate("/login", { replace: true });
    }

    return (
        <div className="min-h-screen bg-slate-50">
            {menuOpen && (
                <button
                    type="button"
                    aria-label="Close menu"
                    className="fixed inset-0 z-30 bg-black/30 lg:hidden"
                    onClick={() => setMenuOpen(false)}
                />
            )}

            <aside
                className={`${menuOpen ? "block" : "hidden"} fixed inset-y-0 left-0 z-40 w-64 border-r bg-white lg:block`}
            >
                <div className="flex h-16 items-center gap-3 border-b px-6">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 text-white">
                        <CarFront size={22} />
                    </div>

                    <div>
                        <h1 className="font-bold text-slate-900">Car Management System</h1>
                    </div>
                </div>

                <nav className="space-y-1 p-4">
                    <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
                        Main Menu
                    </p>

                    <NavLink
                        to="/cars"
                        onClick={() => setMenuOpen(false)}
                        className={({ isActive }) =>
                            `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${isActive
                                ? "bg-blue-50 text-blue-700"
                                : "text-slate-600 hover:bg-slate-100"
                            }`
                        }
                    >
                        <CarFront size={19} />
                        Cars Management
                    </NavLink>

                    {user?.role === "ADMIN" && (
                        <NavLink
                            to="/setting"
                            onClick={() => setMenuOpen(false)}
                            className={({ isActive }) =>
                                `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${isActive
                                    ? "bg-blue-50 text-blue-700"
                                    : "text-slate-600 hover:bg-slate-100"
                                }`
                            }
                        >
                            <Settings size={19} />
                            Setting
                        </NavLink>
                    )}
                </nav>

                <div className="absolute bottom-0 w-full border-t p-4">
                    <Button
                        type="button"
                        variant="ghost"
                        className="w-full justify-start gap-3 text-slate-600"
                        onClick={logout}
                    >
                        <LogOut size={18} />
                        Logout
                    </Button>
                </div>
            </aside>

            {/* Main Content */}
            <div className="lg:pl-64">
                <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b bg-white px-6">
                    <div className="flex items-center gap-3">
                        <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            className="lg:hidden"
                            onClick={() => setMenuOpen(true)}
                        >
                            <Menu size={20} />
                        </Button>

                        <h2 className="font-semibold text-slate-800">
                            Car Management
                        </h2>
                    </div>

                    <div className="text-right">
                        <p className="text-sm font-medium text-slate-800">
                            {user?.name || "User"}
                        </p>
                        <p className="text-xs text-slate-500">
                            {user?.role === "ADMIN" ? "Admin" : "Staff"}
                            {user?.employeeCode ? ` · ${user.employeeCode}` : ""}
                        </p>
                    </div>
                </header>

                <main className="p-6">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}
