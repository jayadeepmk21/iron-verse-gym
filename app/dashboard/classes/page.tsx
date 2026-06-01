"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { ArrowLeft, Users } from "lucide-react";

export default function MemberClassesPage() {
    const [classes, setClasses] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [actionLoading, setActionLoading] = useState<string | null>(null);

    useEffect(() => {
        fetch("/api/classes")
            .then(res => res.json())
            .then(data => {
                if (data.success) setClasses(data.data);
                setLoading(false);
            });
    }, []);

    const handleBook = async (id: string) => {
        setActionLoading(id);
        try {
            const res = await fetch(`/api/classes/${id}/book`, { method: "POST" });
            const data = await res.json();
            
            if (data.success) {
                alert("Class booked successfully! We have reserved your spot.");
                // Refresh list
                const resList = await fetch("/api/classes");
                const listData = await resList.json();
                if (listData.success) setClasses(listData.data);
            } else {
                alert(data.message);
            }
        } catch (error) {
            alert("Failed to book class. Please try again.");
        } finally {
            setActionLoading(null);
        }
    };

    return (
        <div className="min-h-screen bg-black font-body text-white">
            <header className="sticky top-0 z-50 border-b border-white/10 bg-black/80 backdrop-blur-md">
                <div className="mx-auto flex h-16 max-w-7xl items-center px-4 sm:px-6 lg:px-8">
                    <Link href="/dashboard" className="flex items-center gap-2 text-sm font-bold uppercase text-muted hover:text-white transition-colors">
                        <ArrowLeft className="h-4 w-4" />
                        Back to Dashboard
                    </Link>
                </div>
            </header>

            <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
                <div className="mb-8">
                    <h1 className="font-heading text-3xl font-bold uppercase text-white">Live Classes</h1>
                    <p className="mt-2 text-sm text-muted">Book your spot for upcoming classes. Spaces are limited.</p>
                </div>

                {loading ? (
                    <div className="text-center py-12 text-muted">Loading schedule...</div>
                ) : classes.length === 0 ? (
                    <div className="text-center py-12 border border-white/10 bg-secondary rounded text-muted">
                        No upcoming classes scheduled. Check back later!
                    </div>
                ) : (
                    <div className="space-y-4">
                        {classes.map(c => {
                            const isFull = c.attendees.length >= c.capacity;
                            // Check if current user is in attendees - for simplicity, we check if they just booked. 
                            // Real app: API should return 'isBooked: true' or return current user ID
                            
                            return (
                                <div key={c._id} className="rounded border border-white/10 bg-secondary p-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
                                    <div className="flex-1">
                                        <div className="flex flex-wrap items-center gap-3 mb-2">
                                            <h3 className="font-heading text-2xl font-bold text-white">{c.name}</h3>
                                            <span className="rounded bg-accent/10 px-2 py-0.5 text-xs font-bold uppercase tracking-widest text-accent">
                                                {c.date}
                                            </span>
                                            <span className="rounded bg-white/10 px-2 py-0.5 text-xs font-bold uppercase tracking-widest text-white">
                                                {c.time}
                                            </span>
                                        </div>
                                        <p className="text-sm text-muted">Instructor: <span className="text-white">{c.instructor}</span></p>
                                    </div>
                                    
                                    <div className="flex items-center gap-6">
                                        <div className="text-right flex items-center gap-2">
                                            <Users className="h-4 w-4 text-muted" />
                                            <div className="flex flex-col items-end">
                                                <span className={`text-sm font-bold ${isFull ? 'text-red-500' : 'text-white'}`}>
                                                    {c.attendees.length} / {c.capacity}
                                                </span>
                                                <span className="text-[10px] uppercase text-muted">Seats Filled</span>
                                            </div>
                                        </div>

                                        <Button 
                                            variant={isFull ? "outline" : "primary"}
                                            onClick={() => handleBook(c._id)}
                                            disabled={isFull || actionLoading === c._id}
                                        >
                                            {actionLoading === c._id ? "BOOKING..." : isFull ? "FULL" : "BOOK SPOT"}
                                        </Button>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </main>
        </div>
    );
}
