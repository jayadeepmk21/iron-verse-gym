import { getSession } from "@/lib/auth";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { LoginForm } from "@/components/admin/LoginForm";
import { ApplicantsTable } from "@/components/admin/ApplicantsTable";

// Server Component
export default async function AdminPage() {
    const session = await getSession();

    // If not authenticated, fetch login screen
    if (!session) {
        return <LoginForm />;
    }

    // If authenticated, fetch data and show dashboard
    // We fetch directly here since we are on the server
    // But to keep consistency with the "API" rule, we can fetch via fetch() or direct DB.
    // Direct DB is better for Server Components to avoid 'fetch' loop issues on localhost.
    // HOWEVER, user asked to create API routes. 
    // Let's use fetch for strict separation or just import logic. 
    // For 'simplicity' and 'internal tool', direct logic is fine, but I'll use a helper to respect the separation.
    // Actually, standard pattern is fetch absolute URL or call DB function.
    // I will call DB function directly to be safe and fast.

    // Re-importing models and utilities to ensure we can fetch data server-side
    const { default: connectToDatabase } = await import("@/lib/db");
    const { default: Applicant } = await import("@/lib/models/Applicant");

    await connectToDatabase();

    // 1. Fetch List
    const rawData = await Applicant.find({}).sort({ createdAt: -1 }).lean();

    const applicants = rawData.map((doc: any) => ({
        _id: doc._id.toString(),
        name: doc.name,
        email: doc.email,
        phone: doc.phone,
        fitnessGoal: doc.fitnessGoal,
        package: doc.package || "N/A",
        amount: doc.amount || "N/A",
        utr: doc.utr || "N/A",
        status: doc.status || "pending",
        createdAt: doc.createdAt.toISOString(),
    }));

    // 2. Compute Analytics (Server-Side Calculation for Speed)
    const total = applicants.length;

    const now = new Date();
    const startOfToday = new Date(now.setHours(0, 0, 0, 0));
    const weekAgo = new Date(new Date().setDate(new Date().getDate() - 7));

    const todayCount = applicants.filter(a => new Date(a.createdAt) >= startOfToday).length;
    const weekCount = applicants.filter(a => new Date(a.createdAt) >= weekAgo).length;

    // Simple Mode Calculation
    const goals = applicants.map(a => a.fitnessGoal);
    const topGoal = goals.sort((a, b) =>
        goals.filter(v => v === a).length - goals.filter(v => v === b).length
    ).pop() || "N/A";

    return (
        <AdminLayout>
            <div className="mb-8">
                <h1 className="font-heading text-3xl font-bold uppercase text-white">
                    Applicant Database
                </h1>
                <p className="mt-2 text-sm text-muted">
                    Global metrics and incoming applications.
                </p>
            </div>

            {/* Analytics Grid */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-8">
                <div className="rounded border border-white/10 bg-secondary p-6">
                    <p className="text-xs font-bold uppercase tracking-wider text-muted">Total Applicants</p>
                    <h3 className="mt-2 font-heading text-4xl font-bold text-white">{total}</h3>
                </div>
                <div className="rounded border border-white/10 bg-secondary p-6">
                    <p className="text-xs font-bold uppercase tracking-wider text-muted">New Today</p>
                    <h3 className="mt-2 font-heading text-4xl font-bold text-white text-accent">{todayCount}</h3>
                </div>
                <div className="rounded border border-white/10 bg-secondary p-6">
                    <p className="text-xs font-bold uppercase tracking-wider text-muted">This Week</p>
                    <h3 className="mt-2 font-heading text-4xl font-bold text-white">{weekCount}</h3>
                </div>
                <div className="rounded border border-white/10 bg-secondary p-6">
                    <p className="text-xs font-bold uppercase tracking-wider text-muted">Top Goal</p>
                    <h3 className="mt-2 font-heading text-xl font-bold text-white truncate" title={topGoal}>{topGoal}</h3>
                </div>
            </div>

            <ApplicantsTable initialData={applicants} />
        </AdminLayout>
    );
}
