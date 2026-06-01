"use client";

import { Section } from "@/components/layout/Section";
import { FacilityCard } from "@/components/ui/FacilityCard";
import { siteConfig } from "@/config/site";

export function Lab() {
    return (
        <Section id="lab" className="bg-primary relative">

            {/* Heavy Header */}
            <div className="mb-12 md:mb-20 flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/10 pb-8">
                <div>
                    <span className="text-muted text-xs font-bold uppercase tracking-[0.2em]">
                        {siteConfig.lab.badge}
                    </span>
                    <h2 className="mt-2 font-heading text-5xl md:text-6xl font-bold uppercase text-white tracking-wide">
                        {siteConfig.lab.title}
                    </h2>
                </div>
                <p className="max-w-md text-muted text-sm leading-relaxed mb-1">
                    {siteConfig.lab.description}
                </p>
            </div>

            {/* Asymmetric Grid */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:gap-6 lg:gap-8 auto-rows-[300px]">
                {siteConfig.lab.cards.map((card, idx) => (
                    <FacilityCard
                        key={card.title}
                        {...card}
                    />
                ))}
            </div>
        </Section>
    );
}
