"use client";

import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface FeatureCardProps {
    icon: LucideIcon;
    title: string;
    description: string;
    index: number;
}

export function FeatureCard({ icon: Icon, title, description, index }: FeatureCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ y: -5 }}
            className="group relative overflow-hidden bg-secondary border border-white/5 p-8 transition-colors hover:border-accent/30"
        >
            {/* Hover Gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

            <div className="relative z-10 flex flex-col gap-4">
                <div className="flex h-12 w-12 items-center justify-center bg-primary border border-white/10 group-hover:border-accent/50 transition-colors">
                    <Icon className="h-6 w-6 text-white group-hover:text-accent transition-colors" />
                </div>

                <h3 className="font-heading text-2xl font-bold uppercase tracking-wider text-white">
                    {title}
                </h3>

                <p className="text-sm leading-relaxed text-muted group-hover:text-white/80 transition-colors">
                    {description}
                </p>
            </div>

            {/* Decorative Corner */}
            <div className="absolute top-0 right-0 h-16 w-16 translate-x-8 translate-y--8 bg-accent/5 blur-xl group-hover:bg-accent/10 transition-colors" />
        </motion.div>
    );
}
