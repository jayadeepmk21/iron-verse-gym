"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button"; // Reusing our premium button
import { Lock } from "lucide-react";

export function LoginForm() {
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        try {
            const res = await fetch("/api/auth/login", {
                method: "POST",
                body: JSON.stringify({ password }),
                headers: { "Content-Type": "application/json" },
            });

            if (res.ok) {
                router.refresh(); // Reload to hit server check
            } else {
                const data = await res.json();
                setError(data.message || "Access Denied");
            }
        } catch (err) {
            setError("System Error");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-black px-4">
            <div className="w-full max-w-md space-y-8 rounded border border-white/10 bg-secondary p-10 shadow-2xl">
                <div className="text-center">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary border border-white/10">
                        <Lock className="h-5 w-5 text-accent" />
                    </div>
                    <h2 className="mt-6 font-heading text-3xl font-bold uppercase tracking-wide text-white">
                        Admin Login
                    </h2>
                    <p className="mt-2 text-xs uppercase tracking-widest text-muted">
                        Sign in to your dashboard
                    </p>
                </div>

                <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
                    <div className="space-y-4">
                        <div>
                            <label htmlFor="password" className="sr-only">Password</label>
                            <input
                                id="password"
                                name="password"
                                type="password"
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="relative block w-full rounded border border-white/10 bg-primary px-4 py-3 text-white focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent sm:text-sm"
                                placeholder="Enter Password"
                            />
                        </div>
                    </div>

                    {error && (
                        <div className="text-center text-xs font-bold uppercase text-red-500">
                            {error}
                        </div>
                    )}

                    <Button type="submit" className="w-full" disabled={loading}>
                        {loading ? "LOGGING IN..." : "LOGIN"}
                    </Button>
                </form>
            </div>
        </div>
    );
}
