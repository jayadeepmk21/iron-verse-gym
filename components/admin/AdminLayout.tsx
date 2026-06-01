import { ReactNode } from "react";
import Link from "next/link";
import { LogOut } from "lucide-react";
import { siteConfig } from "@/config/site";

export function AdminLayout({ children }: { children: ReactNode }) {
    return (
        <div className="min-h-screen bg-black font-body text-white">
            {/* Top Bar */}
            <header className="sticky top-0 z-50 border-b border-white/10 bg-black/80 backdrop-blur-md">
                <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center gap-4">
                        <span className="font-heading text-xl font-bold uppercase tracking-widest text-white">
                            {siteConfig.name}
                        </span>
                        <span className="rounded bg-accent/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest text-accent">
                            Admin Panel
                        </span>
                    </div>

                    <form action="/api/auth/logout" method="POST">
                        <button type="submit" className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-muted hover:text-white transition-colors">
                            <LogOut className="h-4 w-4" />
                            Logout
                        </button>
                    </form>
                </div>
            </header>

            {/* Admin Navigation */}
            <nav className="border-b border-white/10 bg-secondary/50">
                <div className="mx-auto flex max-w-7xl gap-6 px-4 py-3 sm:px-6 lg:px-8 overflow-x-auto">
                    <Link href="/admin" className="text-sm font-bold uppercase tracking-wider text-muted hover:text-accent">Applicants</Link>
                    <Link href="/admin/members" className="text-sm font-bold uppercase tracking-wider text-muted hover:text-accent">Members</Link>
                    <Link href="/admin/classes" className="text-sm font-bold uppercase tracking-wider text-muted hover:text-accent">Classes</Link>
                    <Link href="/admin/settings" className="text-sm font-bold uppercase tracking-wider text-muted hover:text-accent">Site Settings</Link>
                </div>
            </nav>

            {/* Main Content */}
            <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
                {children}
            </main>
        </div>
    );
}
