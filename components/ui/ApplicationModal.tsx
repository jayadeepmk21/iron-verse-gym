"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";

interface ApplicationModalProps {
    isOpen: boolean;
    onClose: () => void;
    defaultPlan?: string;
}

export function ApplicationModal({ isOpen, onClose, defaultPlan }: ApplicationModalProps) {
    const [step, setStep] = useState<"form" | "success">("form");
    const [loading, setLoading] = useState(false);

    // Close on ESC
    useEffect(() => {
        const handleEsc = (e: KeyboardEvent) => {
            if (e.key === "Escape") onClose();
        };
        window.addEventListener("keydown", handleEsc);
        return () => window.removeEventListener("keydown", handleEsc);
    }, [onClose]);

    // Lock Body Scroll
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "unset";
        }
        return () => {
            document.body.style.overflow = "unset";
        };
    }, [isOpen]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        // Get form data
        const formData = new FormData(e.target as HTMLFormElement);
        const data = {
            name: formData.get("name"),
            email: formData.get("email"),
            phone: formData.get("phone"),
            fitnessGoal: formData.get("fitnessGoal"),
        };

        try {
            const response = await fetch("/api/apply", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(data),
            });

            const result = await response.json();

            if (response.ok) {
                setStep("success");
            } else {
                console.error("Submission failed:", result.message);
                alert(result.message || "Something went wrong. Please try again.");
            }
        } catch (error) {
            console.error("Network error:", error);
            alert("Network error. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 z-[60] bg-black/80 backdrop-blur-sm"
                    />

                    {/* Modal Content */}
                    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 20 }}
                            className="relative w-full max-w-lg overflow-hidden border border-white/10 bg-secondary shadow-2xl"
                        >
                            <button
                                onClick={onClose}
                                className="absolute right-4 top-4 z-10 text-muted hover:text-white"
                            >
                                <X className="h-6 w-6" />
                            </button>

                            <div className="p-8 md:p-10">
                                {step === "form" ? (
                                    <>
                                        <h2 className="font-heading text-3xl font-bold uppercase text-white">
                                            Request Access
                                        </h2>
                                        <p className="mt-2 text-sm text-muted">
                                            Start your application. Spaces are limited.
                                        </p>

                                        <form onSubmit={handleSubmit} className="mt-8 space-y-6">
                                            <div className="space-y-4">
                                                <div className="grid gap-4 md:grid-cols-2">
                                                    <div className="space-y-2">
                                                        <label className="text-xs font-bold uppercase tracking-wider text-muted">Full Name</label>
                                                        <input name="name" required type="text" className="w-full bg-primary border border-white/10 px-4 py-3 text-sm text-white focus:border-accent focus:outline-none" placeholder="JOHN DOE" />
                                                    </div>
                                                    <div className="space-y-2">
                                                        <label className="text-xs font-bold uppercase tracking-wider text-muted">Phone</label>
                                                        <input name="phone" required type="tel" className="w-full bg-primary border border-white/10 px-4 py-3 text-sm text-white focus:border-accent focus:outline-none" placeholder="+1 (555) 000-0000" />
                                                    </div>
                                                </div>

                                                <div className="space-y-2">
                                                    <label className="text-xs font-bold uppercase tracking-wider text-muted">Email</label>
                                                    <input name="email" required type="email" className="w-full bg-primary border border-white/10 px-4 py-3 text-sm text-white focus:border-accent focus:outline-none" placeholder="JOHN@EXAMPLE.COM" />
                                                </div>

                                                <div className="space-y-2">
                                                    <label className="text-xs font-bold uppercase tracking-wider text-muted">Primary Goal</label>
                                                    <select name="fitnessGoal" defaultValue={defaultPlan} className="w-full bg-primary border border-white/10 px-4 py-3 text-sm text-white focus:border-accent focus:outline-none">
                                                        <option>Hypertrophy (Muscle Growth)</option>
                                                        <option>Strength & Power</option>
                                                        <option>Athletic Performance</option>
                                                        <option>Recovery & Optimization</option>
                                                    </select>
                                                </div>
                                            </div>

                                            <Button
                                                type="submit"
                                                className="w-full"
                                                disabled={loading}
                                            >
                                                {loading ? "PROCESSING..." : "SUBMIT APPLICATION"}
                                            </Button>
                                        </form>
                                    </>
                                ) : (
                                    <div className="flex flex-col items-center justify-center py-8 text-center">
                                        <motion.div
                                            initial={{ scale: 0 }}
                                            animate={{ scale: 1 }}
                                            transition={{ type: "spring", stiffness: 200, damping: 10 }}
                                        >
                                            <CheckCircle className="h-16 w-16 text-accent" />
                                        </motion.div>
                                        <h3 className="mt-6 font-heading text-3xl font-bold uppercase text-white">
                                            Application Received
                                        </h3>
                                        <p className="mt-2 max-w-xs text-sm text-muted">
                                            Your profile is under review. A concierge will contact you within 24 hours to schedule your calibration.
                                        </p>
                                        <Button onClick={onClose} variant="outline" className="mt-8">
                                            Close
                                        </Button>
                                    </div>
                                )}
                            </div>

                            {/* Decorative progress bar for 'loading' look */}
                            {loading && (
                                <div className="absolute top-0 left-0 h-1 w-full overflow-hidden bg-primary">
                                    <motion.div
                                        initial={{ x: "-100%" }}
                                        animate={{ x: "100%" }}
                                        transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                                        className="h-full w-1/3 bg-accent"
                                    />
                                </div>
                            )}
                        </motion.div>
                    </div>
                </>
            )}
        </AnimatePresence>
    );
}
