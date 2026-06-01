"use client";

import { Section } from "@/components/layout/Section";
import { PricingCard } from "@/components/ui/PricingCard";
import { siteConfig } from "@/config/site";
import { useEffect, useState } from "react";

export function Membership() {
    const [packages, setPackages] = useState(siteConfig.membership.tiers); // fallback to static initially
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchConfig() {
            try {
                const res = await fetch("/api/admin/config");
                const result = await res.json();
                if (result.success && result.data?.packages?.length > 0) {
                    setPackages(result.data.packages);
                }
            } catch (error) {
                console.error("Failed to load dynamic packages:", error);
            } finally {
                setLoading(false);
            }
        }
        fetchConfig();
    }, []);

    return (
        <Section id="membership" className="relative overflow-hidden">
            <div className="mb-16 md:text-center">
                <h2 className="font-heading text-4xl font-bold uppercase text-white md:text-5xl">
                    {siteConfig.membership.title} <span className="text-gradient">{siteConfig.membership.highlight}</span>
                </h2>
                <p className="mt-4 max-w-2xl text-muted md:mx-auto">
                    {siteConfig.membership.description}
                </p>
            </div>

            {loading ? (
                <div className="flex justify-center text-muted">LOADING PACKAGES...</div>
            ) : (
                <div className="grid gap-8 md:grid-cols-3">
                    {packages.map((tier: any) => (
                        <PricingCard
                            key={tier.title}
                            {...tier}
                        />
                    ))}
                </div>
            )}
        </Section>
    );
}
