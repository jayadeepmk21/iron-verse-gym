"use client";

import { useEffect, useState } from "react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { Button } from "@/components/ui/Button";

export default function AdminSettingsPage() {
    const [packages, setPackages] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        fetch("/api/admin/config")
            .then(res => res.json())
            .then(data => {
                if (data.success && data.data?.packages) {
                    setPackages(data.data.packages);
                }
                setLoading(false);
            });
    }, []);

    const handleChange = (index: number, field: string, value: any) => {
        const updated = [...packages];
        updated[index] = { ...updated[index], [field]: value };
        setPackages(updated);
    };

    const handleFeatureChange = (pkgIndex: number, featureIndex: number, value: string) => {
        const updated = [...packages];
        updated[pkgIndex].features[featureIndex] = value;
        setPackages(updated);
    };

    const handleSave = async () => {
        setSaving(true);
        try {
            const res = await fetch("/api/admin/config", {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ packages })
            });
            const result = await res.json();
            if (result.success) {
                alert("Settings saved successfully! The main website will now show these packages.");
            } else {
                alert("Failed to save.");
            }
        } catch (e) {
            console.error(e);
            alert("Error saving settings.");
        } finally {
            setSaving(false);
        }
    };

    if (loading) return <AdminLayout><div className="p-8 text-muted">Loading settings...</div></AdminLayout>;

    return (
        <AdminLayout>
            <div className="mb-8 flex items-center justify-between">
                <div>
                    <h1 className="font-heading text-3xl font-bold uppercase text-white">Site Settings</h1>
                    <p className="mt-2 text-sm text-muted">Manage the packages shown on the main website.</p>
                </div>
                <Button onClick={handleSave} disabled={saving}>
                    {saving ? "SAVING..." : "SAVE CHANGES"}
                </Button>
            </div>

            <div className="space-y-8">
                {packages.map((pkg, i) => (
                    <div key={i} className="rounded border border-white/10 bg-secondary p-6">
                        <div className="grid gap-6 md:grid-cols-2">
                            <div className="space-y-2">
                                <label className="text-xs font-bold uppercase tracking-wider text-muted">Package Name</label>
                                <input 
                                    value={pkg.title} 
                                    onChange={e => handleChange(i, 'title', e.target.value)}
                                    className="w-full bg-primary border border-white/10 px-4 py-2 text-sm text-white focus:border-accent focus:outline-none" 
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-bold uppercase tracking-wider text-muted">Price</label>
                                <input 
                                    value={pkg.price} 
                                    onChange={e => handleChange(i, 'price', e.target.value)}
                                    className="w-full bg-primary border border-white/10 px-4 py-2 text-sm text-white focus:border-accent focus:outline-none" 
                                />
                            </div>
                            <div className="space-y-2 md:col-span-2">
                                <label className="text-xs font-bold uppercase tracking-wider text-muted">Features</label>
                                <div className="space-y-2">
                                    {pkg.features.map((feat: string, j: number) => (
                                        <input 
                                            key={j}
                                            value={feat} 
                                            onChange={e => handleFeatureChange(i, j, e.target.value)}
                                            className="w-full bg-primary border border-white/10 px-4 py-2 text-sm text-white focus:border-accent focus:outline-none" 
                                        />
                                    ))}
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                <input 
                                    type="checkbox" 
                                    checked={pkg.recommended} 
                                    onChange={e => handleChange(i, 'recommended', e.target.checked)}
                                    className="h-4 w-4 bg-primary border-white/10 text-accent focus:ring-accent" 
                                />
                                <label className="text-xs font-bold uppercase tracking-wider text-muted">Mark as Recommended</label>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </AdminLayout>
    );
}
