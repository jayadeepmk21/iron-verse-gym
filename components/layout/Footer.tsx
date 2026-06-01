"use client";

import Link from "next/link";
import { Instagram, Youtube, Linkedin, Twitter } from "lucide-react";
import { siteConfig } from "@/config/site";

export function Footer() {
    return (
        <footer id="contact" className="w-full border-t border-white/5 bg-secondary pt-16 md:pt-20">
            <div className="container mx-auto px-4 md:px-6 lg:px-8">
                <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">

                    {/* Brand Column */}
                    <div className="space-y-6">
                        <Link href="/" className="inline-block">
                            <span className="font-heading text-2xl font-bold uppercase tracking-widest text-white">
                                {siteConfig.name}
                            </span>
                        </Link>
                        <p className="max-w-xs text-sm leading-relaxed text-muted">
                            {siteConfig.footer.description}
                        </p>
                        <div className="flex gap-4">
                            <Link href={siteConfig.links.instagram || "#"} className="group">
                                <div className="flex h-10 w-10 items-center justify-center border border-white/10 bg-primary transition-colors group-hover:border-accent">
                                    <Instagram className="h-4 w-4 text-white group-hover:text-accent" />
                                </div>
                            </Link>
                            <Link href={siteConfig.links.twitter || "#"} className="group">
                                <div className="flex h-10 w-10 items-center justify-center border border-white/10 bg-primary transition-colors group-hover:border-accent">
                                    <Twitter className="h-4 w-4 text-white group-hover:text-accent" />
                                </div>
                            </Link>
                            <Link href={siteConfig.links.youtube || "#"} className="group">
                                <div className="flex h-10 w-10 items-center justify-center border border-white/10 bg-primary transition-colors group-hover:border-accent">
                                    <Youtube className="h-4 w-4 text-white group-hover:text-accent" />
                                </div>
                            </Link>
                        </div>
                    </div>

                    {/* Navigation */}
                    <div>
                        <h4 className="mb-6 text-xs font-bold uppercase tracking-widest text-white">
                            Explore
                        </h4>
                        <ul className="space-y-4 text-sm text-muted">
                            {siteConfig.nav.map((link) => (
                                <li key={link.label}>
                                    <button
                                        onClick={() => {
                                            document.getElementById(link.href.substring(1))?.scrollIntoView({ behavior: "smooth" });
                                        }}
                                        className="hover:text-accent transition-colors text-left"
                                    >
                                        {link.label}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="mb-6 text-xs font-bold uppercase tracking-widest text-white">
                            Presence
                        </h4>
                        <ul className="space-y-4 text-sm text-muted">
                            <li>
                                <span className="block text-white/50 text-xs mb-1">Location</span>
                                {siteConfig.footer.contact.location}
                            </li>
                            <li>
                                <span className="block text-white/50 text-xs mb-1">Concierge</span>
                                {siteConfig.footer.contact.email}
                            </li>
                            <li>
                                <span className="block text-white/50 text-xs mb-1">Direct Line</span>
                                {siteConfig.footer.contact.phone}
                            </li>
                        </ul>
                    </div>

                    {/* Legal/Status */}
                    <div>
                        <h4 className="mb-6 text-xs font-bold uppercase tracking-widest text-white">
                            Status
                        </h4>
                        <div className="space-y-4">
                            <div className="flex items-center gap-2 text-xs font-bold uppercase text-accent">
                                <span className="relative flex h-2 w-2">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
                                </span>
                                {siteConfig.footer.status}
                            </div>
                            <p className="text-sm text-muted">
                                {siteConfig.footer.capacity_note}
                            </p>
                        </div>
                    </div>

                </div>

                {/* Bottom Strip */}
                <div className="mt-16 border-t border-white/5 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-xs text-white/30">
                        © {new Date().getFullYear()} {siteConfig.name} INC. ALL RIGHTS RESERVED.
                    </p>
                    <div className="flex gap-6 text-xs text-white/30">
                        {siteConfig.footer.bottom_links.map((link) => (
                            <Link key={link.label} href={link.href} className="hover:text-white transition-colors">
                                {link.label}
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
}
