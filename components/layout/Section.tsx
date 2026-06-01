import { cn } from "@/lib/utils";

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
    children: React.ReactNode;
    width?: "default" | "full" | "narrow";
    className?: string;
    id?: string;
}

export function Section({
    children,
    width = "default",
    className,
    id,
    ...props
}: SectionProps) {
    return (
        <section
            id={id}
            className={cn("relative w-full py-16 md:py-24 lg:py-32", className)}
            {...props}
        >
            <div
                className={cn(
                    "container mx-auto px-4 md:px-6 lg:px-8",
                    width === "narrow" && "max-w-4xl",
                    width === "full" && "max-w-none px-0"
                )}
            >
                {children}
            </div>
        </section>
    );
}
