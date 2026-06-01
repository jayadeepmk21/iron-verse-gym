"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface FacilityCardProps {
    title: string;
    label?: string;
    imageSrc?: string; // Optional for now, fallback logic included
    className?: string;
    priority?: boolean;
}

export function FacilityCard({
    title,
    label,
    imageSrc,
    className,
    priority = false,
}: FacilityCardProps) {
    // Styles for the gray placeholder if no image is provided
    const placeholderBg = "bg-secondary";

    return (
        <motion.div
            whileHover="hover"
            className={cn(
                "group relative overflow-hidden bg-secondary border border-white/5",
                className
            )}
        >
            {/* Background Image Container */}
            <div className="relative h-full w-full overflow-hidden">
                {imageSrc ? (
                    <motion.div
                        variants={{
                            hover: { scale: 1.05 }
                        }}
                        transition={{ duration: 0.4, ease: "easeOut" }}
                        className="h-full w-full"
                    >
                        <Image
                            src={imageSrc}
                            alt={title}
                            fill
                            className="object-cover"
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                            priority={priority}
                        />
                    </motion.div>
                ) : (
                    /* Placeholder Fallback */
                    <div className={cn("h-full w-full flex items-center justify-center text-white/10 font-mono text-xs", placeholderBg)}>
                        NO_SIGNAL_DETECTED
                    </div>
                )}
            </div>

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent transition-opacity duration-300 group-hover:from-black/95" />

            {/* Content Content - Anchor Bottom Left */}
            <div className="absolute bottom-0 left-0 w-full p-6 md:p-8">
                <motion.div
                    variants={{
                        hover: { y: -4 }
                    }}
                    transition={{ duration: 0.3 }}
                >
                    {label && (
                        <span className="mb-2 block text-xs font-bold uppercase tracking-[0.2em] text-accent">
                            {label}
                        </span>
                    )}
                    <h3 className="font-heading text-2xl font-bold uppercase tracking-wide text-white md:text-3xl lg:text-4xl">
                        {title}
                    </h3>
                </motion.div>
            </div>

            {/* Hover Decoration Line */}
            <div className="absolute bottom-0 left-0 h-1 w-0 bg-accent transition-all duration-300 group-hover:w-full" />
        </motion.div>
    );
}
