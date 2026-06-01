"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowRight } from "lucide-react";
import { useScroll } from "@/hooks/use-scroll";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/config/site";

export function Navbar() {
    const scrolled = useScroll(20);
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            <header
                className={cn(
                    "fixed top-0 z-50 w-full transition-all duration-300",
                    scrolled
                        ? "bg-primary/80 backdrop-blur-md border-b border-white/5 py-4"
                        : "bg-transparent py-6"
                )}
            >
                <div className="container flex items-center justify-between px-4 lg:px-8">
                    {/* Logo */}
                    <Link href="/" className="z-50 flex items-center gap-2">
                        <span className="font-heading text-2xl font-bold uppercase tracking-widest text-white md:text-3xl">
                            {siteConfig.name}
                        </span>
                    </Link>

                    {/* Desktop Nav */}
                    <nav className="hidden items-center gap-8 md:flex">
                        {siteConfig.nav.map((link) => (
                            <button
                                key={link.label}
                                onClick={() => {
                                    document.getElementById(link.href.substring(1))?.scrollIntoView({ behavior: "smooth" });
                                }}
                                className="text-sm font-bold uppercase tracking-widest text-muted transition-colors hover:text-accent"
                            >
                                {link.label}
                            </button>
                        ))}
                    </nav>

                    {/* Desktop Actions */}
                    <div className="hidden items-center gap-4 md:flex">
                        <Button
                            size="sm"
                            variant="primary"
                            onClick={() => {
                                document.getElementById(siteConfig.hero.cta.primaryHref.substring(1))?.scrollIntoView({ behavior: "smooth" });
                            }}
                        >
                            {siteConfig.hero.cta.primary}
                        </Button>
                    </div>

                    {/* Mobile Toggle */}
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="group z-50 flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 md:hidden"
                        aria-label="Toggle Menu"
                    >
                        {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                    </button>
                </div>
            </header>

            {/* Mobile Navigation Overlay */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: "-100%" }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: "-100%" }}
                        transition={{ duration: 0.4, ease: "circOut" }}
                        className="fixed inset-0 z-40 flex flex-col items-center justify-center bg-primary pt-20"
                    >
                        <nav className="flex flex-col items-center gap-8">
                            {siteConfig.nav.map((link, idx) => (
                                <motion.div
                                    key={link.label}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.1 + idx * 0.1 }}
                                >
                                    <button
                                        onClick={() => {
                                            setIsOpen(false);
                                            document.getElementById(link.href.substring(1))?.scrollIntoView({ behavior: "smooth" });
                                        }}
                                        className="font-heading text-4xl font-bold uppercase tracking-wider text-white hover:text-accent"
                                    >
                                        {link.label}
                                    </button>
                                </motion.div>
                            ))}
                        </nav>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.5 }}
                            className="mt-12"
                        >
                            <Button size="lg" className="w-64" onClick={() => setIsOpen(false)}>
                                {siteConfig.hero.cta.primary} <ArrowRight className="ml-2 h-4 w-4" />
                            </Button>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
