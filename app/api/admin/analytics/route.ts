import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import connectToDatabase from "@/lib/db";
import Applicant from "@/lib/models/Applicant";

export async function GET() {
    const session = await getSession();

    if (!session) {
        return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    try {
        await connectToDatabase();

        const now = new Date();
        const startOfToday = new Date(now.setHours(0, 0, 0, 0));
        const startOfWeek = new Date(now.setDate(now.getDate() - 7));

        // Parallel Aggregation
        const [total, today, week, topGoal] = await Promise.all([
            Applicant.countDocuments({}),
            Applicant.countDocuments({ createdAt: { $gte: startOfToday } }),
            Applicant.countDocuments({ createdAt: { $gte: startOfWeek } }),
            Applicant.aggregate([
                { $group: { _id: "$fitnessGoal", count: { $sum: 1 } } },
                { $sort: { count: -1 } },
                { $limit: 1 },
            ]),
        ]);

        // Simple 7-day trend
        const dailyStats = await Applicant.aggregate([
            {
                $match: { createdAt: { $gte: startOfWeek } }
            },
            {
                $group: {
                    _id: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } },
                    count: { $sum: 1 }
                }
            },
            { $sort: { _id: 1 } }
        ]);

        return NextResponse.json({
            total,
            today,
            week,
            topGoal: topGoal[0]?._id || "N/A",
            dailyStats
        });
    } catch (e) {
        return NextResponse.json(
            { message: "Failed to fetch analytics" },
            { status: 500 }
        );
    }
}
