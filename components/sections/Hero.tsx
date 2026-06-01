"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";

export function Hero() {
    return (
        <section className="relative flex min-h-[100dvh] w-full items-center justify-center overflow-hidden pt-20">

            {/* Background Grid/Glow (Subtle) */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-accent/5 via-primary to-primary opacity-50" />

            <div className="container relative z-10 grid gap-12 px-4 md:grid-cols-2 md:gap-8 lg:px-8">

                {/* Left Column: Content */}
                <div className="flex flex-col justify-center space-y-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                    >
                        <div className="inline-block border border-accent/20 bg-accent/5 px-3 py-1 text-xs font-bold uppercase tracking-[0.2em] text-accent backdrop-blur-sm">
                            {siteConfig.hero.badge}
                        </div>

                        <h1 className="mt-6 font-heading text-6xl font-bold uppercase keeping-all leading-[0.9] text-white sm:text-7xl md:text-8xl lg:text-9xl">
                            {siteConfig.hero.title.first} <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-white opacity-90">
                                {siteConfig.hero.title.second}
                            </span>
                        </h1>

                        <p className="mt-6 max-w-[500px] text-lg leading-relaxed text-muted md:text-xl">
                            {siteConfig.hero.description}
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
                        className="flex flex-col gap-4 sm:flex-row"
                    >
                        <Button
                            size="lg"
                            className="w-full sm:w-auto"
                            onClick={() => {
                                document.getElementById(siteConfig.hero.cta.primaryHref.substring(1))?.scrollIntoView({ behavior: "smooth" });
                            }}
                        >
                            {siteConfig.hero.cta.primary}
                        </Button>
                        <Button
                            variant="outline"
                            size="lg"
                            className="w-full sm:w-auto"
                            onClick={() => {
                                document.getElementById(siteConfig.hero.cta.secondaryHref.substring(1))?.scrollIntoView({ behavior: "smooth" });
                            }}
                        >
                            {siteConfig.hero.cta.secondary}
                        </Button>
                    </motion.div>

                    {/* Social Proof / Tech Specs */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.8, delay: 0.5 }}
                        className="flex items-center gap-6 pt-4 text-xs font-mono text-muted/50"
                    >
                        {siteConfig.hero.stats.map((stat, i) => (
                            <span key={i}>
                                {stat}
                                {i < siteConfig.hero.stats.length - 1 && <span className="mx-4">//</span>}
                            </span>
                        ))}
                    </motion.div>
                </div>

                {/* Right Column: Visual (Placeholder for now) */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                    className="relative hidden aspect-square h-full w-full items-center justify-center md:flex"
                >
                    {/* This would be a 3D Model or High-End Video in Prod */}
                    <div className="relative h-[80%] w-[80%] border border-accent/10 bg-secondary/50 backdrop-blur-sm overflow-hidden">
                        <Image
                            src="https://images.unsplash.com/photo-1599058945522-28d584b6f0ff?q=80&w=1080&auto=format&fit=crop"
                            alt={siteConfig.hero.visual.alt}
                            fill
                            className="object-cover opacity-60 grayscale transition-all duration-700 hover:opacity-100 hover:grayscale-0"
                            priority
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />

                        {/* Decoration Corners */}
                        <div className="absolute top-0 left-0 h-8 w-8 border-l border-t border-accent" />
                        <div className="absolute bottom-0 right-0 h-8 w-8 border-r border-b border-accent" />
                    </div>
                </motion.div>

            </div>
        </section>
    );
}
