"use client";

import { useState, useMemo } from "react";
// import { format } from "date-fns"; // Standard JS Date works too if date-fns is not installed, sticking to native JS to avoid dep bloat as per "simple" rule.
import { Search, Trash2, Filter } from "lucide-react";

interface Applicant {
    _id: string;
    name: string;
    email: string;
    phone: string;
    fitnessGoal: string;
    package: string;
    amount: string;
    utr: string;
    status: string;
    createdAt: string;
}

export function ApplicantsTable({ initialData }: { initialData: Applicant[] }) {
    const [data, setData] = useState(initialData);
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("All");

    const filteredData = useMemo(() => {
        return data.filter((item) => {
            const matchesSearch =
                item.name.toLowerCase().includes(search.toLowerCase()) ||
                item.email.toLowerCase().includes(search.toLowerCase());
            const matchesFilter = filter === "All" || item.fitnessGoal === filter;
            return matchesSearch && matchesFilter;
        });
    }, [data, search, filter]);

    const handleDelete = async (id: string) => {
        if (!confirm("Are you sure you want to completely remove this record?")) return;

        // Optimistic update
        setData((prev) => prev.filter((item) => item._id !== id));

        try {
            await fetch(`/api/admin/applicants/${id}`, { method: "DELETE" });
        } catch (e) {
            alert("Failed to delete from server.");
        }
    };

    const handleApprove = async (id: string, name: string) => {
        if (!confirm(`Approve ${name} and create a Member account?`)) return;

        try {
            const res = await fetch(`/api/admin/applicants/${id}/approve`, { method: "POST" });
            const data = await res.json();
            
            if (data.success) {
                alert(`Success! Generated Password: ${data.password}\nPlease share this with the member.`);
                // Optimistically update status
                setData(prev => prev.map(item => item._id === id ? { ...item, status: "paid" } : item));
            } else {
                alert(`Error: ${data.message}`);
            }
        } catch (e) {
            alert("Failed to communicate with server.");
        }
    };

    return (
        <div className="space-y-6">
            {/* Controls */}
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div className="relative w-full md:w-96">
                    <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-muted">
                        <Search className="h-4 w-4" />
                    </div>
                    <input
                        type="text"
                        placeholder="Search applicants..."
                        className="w-full rounded bg-secondary border border-white/10 py-2 pl-10 pr-4 text-sm text-white placeholder-muted focus:border-accent focus:outline-none"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>

                <div className="flex items-center gap-2">
                    <Filter className="h-4 w-4 text-muted" />
                    <select
                        className="bg-secondary border border-white/10 text-sm text-white py-2 px-3 rounded focus:border-accent focus:outline-none"
                        value={filter}
                        onChange={(e) => setFilter(e.target.value)}
                    >
                        <option value="All">All Goals</option>
                        <option value="Weight Loss">Weight Loss</option>
                        <option value="Muscle Gain">Muscle Gain</option>
                        <option value="General Fitness">General Fitness</option>
                        <option value="CrossFit / Athlete">CrossFit</option>
                    </select>
                </div>
            </div>

            {/* Table */}
            <div className="overflow-hidden rounded border border-white/10 bg-secondary">
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm text-muted">
                        <thead className="border-b border-white/10 bg-primary text-xs uppercase tracking-wider text-white">
                            <tr>
                                <th className="px-6 py-4 font-medium">Name / Contact</th>
                                <th className="px-6 py-4 font-medium">Goal</th>
                                <th className="px-6 py-4 font-medium">Package / UTR</th>
                                <th className="px-6 py-4 font-medium">Status</th>
                                <th className="px-6 py-4 font-medium">Applied</th>
                                <th className="px-6 py-4 font-medium text-right">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            {filteredData.length === 0 ? (
                                <tr>
                                    <td colSpan={6} className="px-6 py-8 text-center text-muted">
                                        No applicants found.
                                    </td>
                                </tr>
                            ) : (
                                filteredData.map((item) => (
                                    <tr key={item._id} className="group hover:bg-white/[0.02] transition-colors">
                                        <td className="px-6 py-4">
                                            <div className="font-bold text-white mb-1">{item.name}</div>
                                            <div className="text-xs">{item.email}</div>
                                            <div className="text-xs opacity-70">{item.phone}</div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className="inline-flex rounded bg-white/5 px-2 py-1 text-xs font-bold text-white group-hover:bg-accent/10 group-hover:text-accent transition-colors">
                                                {item.fitnessGoal}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="font-bold text-white mb-1">{item.package || "N/A"}</div>
                                            <div className="text-xs text-accent">{item.amount}</div>
                                            <div className="text-xs text-muted font-mono mt-1">UTR: {item.utr || "N/A"}</div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={`inline-flex rounded px-2 py-1 text-xs font-bold ${item.status === 'paid' ? 'bg-green-500/10 text-green-500' : 'bg-yellow-500/10 text-yellow-500'}`}>
                                                {item.status.toUpperCase()}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            {new Date(item.createdAt).toLocaleDateString()}
                                        </td>
                                        <td className="px-6 py-4 text-right flex justify-end gap-2 items-center">
                                            {item.status !== "paid" && (
                                                <button
                                                    onClick={() => handleApprove(item._id, item.name)}
                                                    className="rounded bg-accent/20 px-2 py-1 text-xs font-bold text-accent hover:bg-accent hover:text-black transition-colors"
                                                    title="Approve Payment & Create Member"
                                                >
                                                    APPROVE
                                                </button>
                                            )}
                                            <button
                                                onClick={() => handleDelete(item._id)}
                                                className="text-muted hover:text-red-500 transition-colors p-2"
                                                title="Delete Applicant"
                                            >
                                                <Trash2 className="h-4 w-4" />
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            <div className="text-xs text-muted text-right">
                Showing {filteredData.length} record(s)
            </div>
        </div>
    );
}
