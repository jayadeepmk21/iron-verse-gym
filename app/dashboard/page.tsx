import { getMemberSession } from "@/lib/auth";
import { redirect } from "next/navigation";
import connectToDatabase from "@/lib/db";
import Member from "@/lib/models/Member";
import { LogOut, Calendar, User as UserIcon, Activity } from "lucide-react";
import Link from "next/link";

export default async function MemberDashboard() {
    const session = await getMemberSession();

    if (!session || session.role !== "member") {
        redirect("/login");
    }

    await connectToDatabase();
    const member = await Member.findById(session.id).lean();

    if (!member) {
        // Session invalid or member deleted
        redirect("/login");
    }

    // Calculate days left
    const expiryDate = new Date(member.expiryDate);
    const today = new Date();
    const diffTime = expiryDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    const isExpired = diffDays <= 0;

    return (
        <div className="min-h-screen bg-black font-body text-white">
            {/* Top Bar */}
            <header className="sticky top-0 z-50 border-b border-white/10 bg-black/80 backdrop-blur-md">
                <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center gap-4">
                        <span className="font-heading text-xl font-bold uppercase tracking-widest text-white">
                            IRON VERSE
                        </span>
                        <span className="rounded bg-accent/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest text-accent">
                            Member Portal
                        </span>
                    </div>

                    <form action="/api/auth/member-logout" method="POST">
                        <button type="submit" className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-muted hover:text-white transition-colors">
                            <LogOut className="h-4 w-4" />
                            Logout
                        </button>
                    </form>
                </div>
            </header>

            <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
                <div className="mb-8">
                    <h1 className="font-heading text-3xl font-bold uppercase text-white">
                        Welcome, {member.name}
                    </h1>
                    <p className="mt-2 text-sm text-muted">
                        Here is an overview of your fitness journey.
                    </p>
                </div>

                <div className="grid gap-6 md:grid-cols-3 mb-8">
                    <div className="rounded border border-white/10 bg-secondary p-6">
                        <div className="flex items-center gap-3 mb-2">
                            <UserIcon className="h-5 w-5 text-accent" />
                            <p className="text-xs font-bold uppercase tracking-wider text-muted">Active Package</p>
                        </div>
                        <h3 className="font-heading text-2xl font-bold text-white">{member.package}</h3>
                        <p className="mt-2 text-sm text-muted">Status: <span className={member.status === 'Active' ? 'text-green-500' : 'text-red-500'}>{member.status}</span></p>
                    </div>

                    <div className="rounded border border-white/10 bg-secondary p-6">
                        <div className="flex items-center gap-3 mb-2">
                            <Calendar className="h-5 w-5 text-accent" />
                            <p className="text-xs font-bold uppercase tracking-wider text-muted">Expiry Date</p>
                        </div>
                        <h3 className="font-heading text-2xl font-bold text-white">
                            {expiryDate.toLocaleDateString()}
                        </h3>
                        <p className="mt-2 text-sm">
                            {isExpired ? (
                                <span className="text-red-500 font-bold">EXPIRED</span>
                            ) : (
                                <span className="text-muted">{diffDays} days remaining</span>
                            )}
                        </p>
                    </div>

                    <div className="rounded border border-white/10 bg-secondary p-6">
                        <div className="flex items-center gap-3 mb-2">
                            <Activity className="h-5 w-5 text-accent" />
                            <p className="text-xs font-bold uppercase tracking-wider text-muted">Quick Actions</p>
                        </div>
                        <div className="mt-4 flex flex-col gap-2">
                            <Link href="/dashboard/classes" className="w-full text-center rounded bg-white/5 px-4 py-2 text-sm font-bold uppercase text-white hover:bg-accent hover:text-black transition-colors">
                                Book a Class
                            </Link>
                            {isExpired && (
                                <Link href="/#membership" className="w-full text-center rounded bg-accent px-4 py-2 text-sm font-bold uppercase text-black hover:bg-white transition-colors">
                                    Renew Membership
                                </Link>
                            )}
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
