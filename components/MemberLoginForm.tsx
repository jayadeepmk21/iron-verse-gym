"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";

export function MemberLoginForm() {
    const [phone, setPhone] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        try {
            const res = await fetch("/api/auth/member-login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ phone, password }),
            });

            const data = await res.json();

            if (data.success) {
                window.location.href = "/dashboard";
            } else {
                setError(data.message || "Invalid credentials.");
            }
        } catch (err) {
            setError("Network error. Try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="w-full max-w-md rounded-xl border border-white/10 bg-secondary p-8 shadow-2xl">
            <h1 className="font-heading text-3xl font-bold uppercase text-white text-center">
                Member Login
            </h1>
            <p className="mt-2 text-center text-sm text-muted">
                Enter your phone number and password provided by the front desk.
            </p>

            <form onSubmit={handleSubmit} className="mt-8 space-y-6">
                {error && (
                    <div className="rounded bg-red-500/10 p-3 text-center text-sm text-red-500 border border-red-500/20">
                        {error}
                    </div>
                )}

                <div className="space-y-4">
                    <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-wider text-muted">Phone Number</label>
                        <input
                            type="tel"
                            required
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            className="w-full bg-primary border border-white/10 px-4 py-3 text-sm text-white focus:border-accent focus:outline-none"
                            placeholder="+91 90000 00000"
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-wider text-muted">Password</label>
                        <input
                            type="password"
                            required
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full bg-primary border border-white/10 px-4 py-3 text-sm text-white focus:border-accent focus:outline-none"
                            placeholder="******"
                        />
                    </div>
                </div>

                <Button type="submit" className="w-full" disabled={loading}>
                    {loading ? "AUTHENTICATING..." : "LOGIN"}
                </Button>
            </form>
        </div>
    );
}
