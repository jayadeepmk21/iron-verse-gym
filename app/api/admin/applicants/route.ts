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

        const applicants = await Applicant.find({})
            .sort({ createdAt: -1 })
            .limit(100); // Limit fetching for simple safeguards

        return NextResponse.json(applicants);
    } catch (e) {
        return NextResponse.json(
            { message: "Failed to fetch applicants" },
            { status: 500 }
        );
    }
}
