"use client";

import { useEffect, useState } from "react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { Button } from "@/components/ui/Button";

export default function AdminClassesPage() {
    const [classes, setClasses] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    
    // New Class Form State
    const [name, setName] = useState("");
    const [instructor, setInstructor] = useState("");
    const [date, setDate] = useState("");
    const [time, setTime] = useState("");
    const [capacity, setCapacity] = useState(20);

    const fetchClasses = async () => {
        setLoading(true);
        const res = await fetch("/api/admin/classes");
        const data = await res.json();
        if (data.success) setClasses(data.data);
        setLoading(false);
    };

    useEffect(() => {
        fetchClasses();
    }, []);

    const handleCreate = async (e: React.FormEvent) => {
        e.preventDefault();
        const res = await fetch("/api/admin/classes", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name, instructor, date, time, capacity })
        });
        const data = await res.json();
        if (data.success) {
            alert("Class Scheduled!");
            fetchClasses();
            // Reset form
            setName(""); setInstructor(""); setDate(""); setTime(""); setCapacity(20);
        } else {
            alert("Error scheduling class.");
        }
    };

    return (
        <AdminLayout>
            <div className="mb-8">
                <h1 className="font-heading text-3xl font-bold uppercase text-white">Class Schedule</h1>
                <p className="mt-2 text-sm text-muted">Manage gym classes like Zumba, CrossFit, etc.</p>
            </div>

            <div className="grid gap-8 lg:grid-cols-3">
                {/* Create Form */}
                <div className="rounded border border-white/10 bg-secondary p-6 h-fit lg:col-span-1">
                    <h2 className="font-heading text-xl font-bold text-white mb-6">Schedule New Class</h2>
                    <form onSubmit={handleCreate} className="space-y-4">
                        <div>
                            <label className="text-xs font-bold uppercase text-muted">Class Name</label>
                            <input required value={name} onChange={e => setName(e.target.value)} className="w-full mt-1 bg-primary border border-white/10 px-3 py-2 text-sm text-white" placeholder="Zumba" />
                        </div>
                        <div>
                            <label className="text-xs font-bold uppercase text-muted">Instructor</label>
                            <input required value={instructor} onChange={e => setInstructor(e.target.value)} className="w-full mt-1 bg-primary border border-white/10 px-3 py-2 text-sm text-white" placeholder="Rahul" />
                        </div>
                        <div>
                            <label className="text-xs font-bold uppercase text-muted">Date</label>
                            <input required type="date" value={date} onChange={e => setDate(e.target.value)} className="w-full mt-1 bg-primary border border-white/10 px-3 py-2 text-sm text-white" />
                        </div>
                        <div>
                            <label className="text-xs font-bold uppercase text-muted">Time</label>
                            <input required type="time" value={time} onChange={e => setTime(e.target.value)} className="w-full mt-1 bg-primary border border-white/10 px-3 py-2 text-sm text-white" />
                        </div>
                        <div>
                            <label className="text-xs font-bold uppercase text-muted">Capacity</label>
                            <input required type="number" value={capacity} onChange={e => setCapacity(Number(e.target.value))} className="w-full mt-1 bg-primary border border-white/10 px-3 py-2 text-sm text-white" />
                        </div>
                        <Button type="submit" className="w-full">SCHEDULE CLASS</Button>
                    </form>
                </div>

                {/* Class List */}
                <div className="rounded border border-white/10 bg-secondary p-6 lg:col-span-2">
                    <h2 className="font-heading text-xl font-bold text-white mb-6">Upcoming Classes</h2>
                    {loading ? (
                        <p className="text-muted">Loading...</p>
                    ) : classes.length === 0 ? (
                        <p className="text-muted">No classes scheduled.</p>
                    ) : (
                        <div className="space-y-4">
                            {classes.map(c => (
                                <div key={c._id} className="border border-white/10 bg-primary p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
                                    <div>
                                        <div className="flex items-center gap-2">
                                            <h3 className="font-bold text-white text-lg">{c.name}</h3>
                                            <span className="text-xs bg-white/10 px-2 py-0.5 rounded text-muted">{c.date} @ {c.time}</span>
                                        </div>
                                        <p className="text-sm text-accent mt-1">Instructor: {c.instructor}</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-sm font-bold text-white">{c.attendees?.length || 0} / {c.capacity}</p>
                                        <p className="text-xs text-muted">Booked</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </AdminLayout>
    );
}
