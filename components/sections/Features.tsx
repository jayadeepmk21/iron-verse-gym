"use client";

import { Section } from "@/components/layout/Section";
import { FeatureCard } from "@/components/ui/FeatureCard";
import { siteConfig } from "@/config/site";

export function Features() {
    return (
        <Section id="programs" className="bg-primary/50 relative overflow-hidden">
            {/* Background Decor */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

            <div className="mb-16 md:text-center max-w-2xl mx-auto">
                <span className="text-accent text-xs font-bold uppercase tracking-[0.2em]">
                    {siteConfig.features.badge}
                </span>
                <h2 className="mt-4 font-heading text-4xl md:text-5xl font-bold uppercase text-white tracking-wide">
                    {siteConfig.features.title.first} <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-white/50">
                        {siteConfig.features.title.second}
                    </span>
                </h2>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                {siteConfig.features.items.map((feature, idx) => (
                    <FeatureCard key={feature.title} {...feature} index={idx} />
                ))}
            </div>
        </Section>
    );
}
