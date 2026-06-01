"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, CheckCircle, QrCode } from "lucide-react";
import { Button } from "@/components/ui/Button";

interface UPICheckoutModalProps {
    isOpen: boolean;
    onClose: () => void;
    tierName: string;
    tierPrice: string;
}

export function UPICheckoutModal({ isOpen, onClose, tierName, tierPrice }: UPICheckoutModalProps) {
    const [step, setStep] = useState<"pay" | "form" | "success">("pay");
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

        const formData = new FormData(e.target as HTMLFormElement);
        const data = {
            name: formData.get("name"),
            email: formData.get("email"),
            phone: formData.get("phone"),
            fitnessGoal: formData.get("fitnessGoal"),
            package: tierName,
            amount: tierPrice,
            utr: formData.get("utr"),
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
                    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 overflow-y-auto">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 20 }}
                            className="relative w-full max-w-md overflow-hidden border border-white/10 bg-secondary shadow-2xl my-8"
                        >
                            <button
                                onClick={onClose}
                                className="absolute right-4 top-4 z-10 text-muted hover:text-white"
                            >
                                <X className="h-6 w-6" />
                            </button>

                            <div className="p-8 md:p-10">
                                {step === "pay" ? (
                                    <div className="text-center">
                                        <h2 className="font-heading text-2xl font-bold uppercase text-white">
                                            Scan to Pay
                                        </h2>
                                        <p className="mt-2 text-sm text-muted">
                                            Package: <strong>{tierName}</strong> ({tierPrice})
                                        </p>
                                        
                                        {/* QR Code Placeholder */}
                                        <div className="mt-6 mx-auto w-48 h-48 bg-white rounded-xl flex items-center justify-center p-2">
                                            {/* In a real app, replace this with an img src of the real QR */}
                                            <div className="w-full h-full border-4 border-dashed border-gray-300 flex flex-col items-center justify-center text-gray-500 rounded">
                                                <QrCode className="w-12 h-12 mb-2" />
                                                <span className="text-xs font-bold uppercase text-center px-2">Replace with<br/>GPay QR</span>
                                            </div>
                                        </div>

                                        <div className="mt-4 p-3 bg-primary rounded border border-white/10">
                                            <p className="text-xs uppercase tracking-widest text-muted mb-1">UPI ID</p>
                                            <p className="text-sm font-bold text-accent">ironverseraipur@okicici</p>
                                        </div>

                                        <p className="mt-6 text-xs text-muted">
                                            After successful payment on your phone, click next to enter your UTR / Transaction number.
                                        </p>

                                        <Button
                                            onClick={() => setStep("form")}
                                            className="w-full mt-6"
                                        >
                                            I HAVE PAID
                                        </Button>
                                    </div>
                                ) : step === "form" ? (
                                    <>
                                        <h2 className="font-heading text-2xl font-bold uppercase text-white">
                                            Verify Payment
                                        </h2>
                                        <p className="mt-2 text-sm text-muted">
                                            Enter your details and the 12-digit UTR number.
                                        </p>

                                        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                                            <div className="space-y-2">
                                                <label className="text-xs font-bold uppercase tracking-wider text-muted">Full Name</label>
                                                <input name="name" required type="text" className="w-full bg-primary border border-white/10 px-4 py-3 text-sm text-white focus:border-accent focus:outline-none" placeholder="Rahul Kumar" />
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-xs font-bold uppercase tracking-wider text-muted">WhatsApp Number</label>
                                                <input name="phone" required type="tel" className="w-full bg-primary border border-white/10 px-4 py-3 text-sm text-white focus:border-accent focus:outline-none" placeholder="+91 90000 00000" />
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-xs font-bold uppercase tracking-wider text-muted">Email (Optional)</label>
                                                <input name="email" type="email" defaultValue="no-email@ironverse.in" className="w-full bg-primary border border-white/10 px-4 py-3 text-sm text-white focus:border-accent focus:outline-none" placeholder="Optional" />
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-xs font-bold uppercase tracking-wider text-muted">Primary Goal</label>
                                                <select name="fitnessGoal" className="w-full bg-primary border border-white/10 px-4 py-3 text-sm text-white focus:border-accent focus:outline-none">
                                                    <option>Weight Loss</option>
                                                    <option>Muscle Gain</option>
                                                    <option>General Fitness</option>
                                                    <option>CrossFit / Athlete</option>
                                                </select>
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-xs font-bold uppercase tracking-wider text-accent">12-Digit UTR / Transaction ID</label>
                                                <input name="utr" required type="text" className="w-full bg-primary border border-accent/50 px-4 py-3 text-sm text-white focus:border-accent focus:outline-none" placeholder="e.g. 312456789012" />
                                            </div>

                                            <Button
                                                type="submit"
                                                className="w-full mt-4"
                                                disabled={loading}
                                            >
                                                {loading ? "VERIFYING..." : "SUBMIT FOR VERIFICATION"}
                                            </Button>
                                            <button 
                                                type="button" 
                                                onClick={() => setStep("pay")}
                                                className="w-full mt-2 text-xs text-muted hover:text-white"
                                            >
                                                Back to QR Code
                                            </button>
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
                                        <h3 className="mt-6 font-heading text-2xl font-bold uppercase text-white">
                                            Verification Pending
                                        </h3>
                                        <p className="mt-2 max-w-xs text-sm text-muted">
                                            We have received your UTR. Our team will verify the payment and activate your membership shortly.
                                        </p>
                                        <Button onClick={onClose} variant="outline" className="mt-8">
                                            Close
                                        </Button>
                                    </div>
                                )}
                            </div>
                        </motion.div>
                    </div>
                </>
            )}
        </AnimatePresence>
    );
}
