import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface StatsCardProps {
    label: string;
    value: string | number;
    icon: LucideIcon;
    trend?: string;
    trendUp?: boolean;
}

export function StatsCard({ label, value, icon: Icon, trend, trendUp }: StatsCardProps) {
    return (
        <div className="rounded border border-white/10 bg-secondary p-6">
            <div className="flex items-center justify-between">
                <p className="text-xs font-bold uppercase tracking-wider text-muted">
                    {label}
                </p>
                <Icon className="h-4 w-4 text-accent/50" />
            </div>

            <div className="mt-4 flex items-baseline gap-2">
                <h3 className="font-heading text-3xl font-bold text-white">{value}</h3>
            </div>

            {trend && (
                <p className={cn("mt-1 text-xs font-medium", trendUp ? "text-accent" : "text-red-500")}>
                    {trend}
                </p>
            )}
        </div>
    );
}
