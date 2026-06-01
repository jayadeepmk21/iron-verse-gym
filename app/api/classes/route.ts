import { NextResponse } from "next/server";
import connectToDatabase from "@/lib/db";
import GymClass from "@/lib/models/GymClass";
import { getMemberSession } from "@/lib/auth";

export async function GET() {
    try {
        const session = await getMemberSession();
        if (!session) {
            return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
        }

        await connectToDatabase();
        // Return classes from today onwards
        const today = new Date().toISOString().split('T')[0];
        const classes = await GymClass.find({ date: { $gte: today } }).sort({ date: 1, time: 1 });
        
        return NextResponse.json({ success: true, data: classes }, { status: 200 });
    } catch (error) {
        return NextResponse.json({ success: false, message: "Server error" }, { status: 500 });
    }
}
