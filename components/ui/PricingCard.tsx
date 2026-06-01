"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { UPICheckoutModal } from "@/components/ui/UPICheckoutModal";

interface PricingCardProps {
    title: string;
    price: string;
    features: string[];
    recommended?: boolean;
    delay?: number;
}

export function PricingCard({
    title,
    price,
    features,
    recommended = false,
    delay = 0,
}: PricingCardProps) {
    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleCheckout = () => {
        setIsModalOpen(true);
    };

    return (
        <>
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay }}
                className={cn(
                    "relative flex flex-col rounded-xl border p-8 transition-all duration-300 hover:border-accent/50 hover:shadow-[0_0_30px_-10px_rgba(212,255,0,0.1)]",
                    recommended
                        ? "border-accent bg-white/[0.03]"
                        : "border-white/10 bg-secondary"
                )}
            >
                {recommended && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded bg-accent px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-black">
                        Most Popular
                    </div>
                )}

                <div className="mb-8">
                    <h3 className="font-heading text-2xl font-bold uppercase text-white">
                        {title}
                    </h3>
                    <div className="mt-4 flex items-baseline gap-1">
                        <span className="font-heading text-4xl font-bold text-white">
                            {price}
                        </span>
                        {/* Removed /month since packages are bulk */}
                    </div>
                </div>

                <ul className="mb-8 flex-1 space-y-4">
                    {features.map((feature) => (
                        <li key={feature} className="flex items-start gap-3 text-sm text-muted">
                            <Check className="h-4 w-4 shrink-0 text-accent" />
                            <span>{feature}</span>
                        </li>
                    ))}
                </ul>

                <Button
                    variant={recommended ? "primary" : "outline"}
                    className="w-full"
                    onClick={handleCheckout}
                >
                    JOIN NOW
                </Button>

                {/* Decorative Corner for Tech Feel */}
                <div className="absolute bottom-0 right-0 h-4 w-4 border-b border-r border-white/10" />
            </motion.div>

            <UPICheckoutModal 
                isOpen={isModalOpen} 
                onClose={() => setIsModalOpen(false)} 
                tierName={title}
                tierPrice={price}
            />
        </>
    );
}
