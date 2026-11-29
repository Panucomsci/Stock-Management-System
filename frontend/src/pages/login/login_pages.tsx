
import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { CarFront, Lock, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import authService from "@/services/auth_service";
import { getApiMessage } from "@/services/api";

export default function LoginPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        setError("");
        setLoading(true);

        try {
            await authService.login({ email, password });

            navigate("/cars", { replace: true });
        } catch (err) {
            if (axios.isAxiosError(err)) {
                const status = err.response?.status;

                if (status === 401) {
                    setError("Invalid email or password.");
                } else if (status === 400) {
                    setError(getApiMessage(err, "Please check your input."));
                } else if (!err.response) {
                    setError("Cannot connect to server. Please try again.");
                } else {
                    setError(err.response.data?.message || "Something went wrong. Please try again.");
                }
            } else {
                setError("An unexpected error occurred.");
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
            <div className="w-full max-w-md rounded-2xl border bg-white p-8 shadow-sm">
                <div className="mb-8 text-center">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl bg-blue-600 text-white">
                        <CarFront size={30} />
                    </div>

                    <h1 className="mt-4 text-2xl font-bold text-slate-900">
                        Car Management System
                    </h1>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                        <label className="mb-2 block text-sm font-medium text-slate-700">
                            Email Address
                        </label>

                        <div className="flex items-center gap-3 rounded-lg border px-3 focus-within:ring-2 focus-within:ring-blue-500">
                            <Mail size={18} className="text-slate-400" />

                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="admin@example.com"
                                className="h-11 w-full bg-transparent text-sm outline-none"
                                required
                                disabled={loading}
                            />
                        </div>
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-medium text-slate-700">
                            Password
                        </label>

                        <div className="flex items-center gap-3 rounded-lg border px-3 focus-within:ring-2 focus-within:ring-blue-500">
                            <Lock size={18} className="text-slate-400" />

                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Enter your password"
                                className="h-11 w-full bg-transparent text-sm outline-none"
                                required
                                disabled={loading}
                            />
                        </div>
                    </div>

                    {error && (
                        <div
                            role="alert"
                            className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600"
                        >
                            {error}
                        </div>
                    )}

                    <Button
                        type="submit"
                        className="h-11 w-full"
                        disabled={loading}
                    >
                        {loading ? "Signing in..." : "Sign In"}
                    </Button>
                </form>
            </div>
        </div>
    );
}
