import { NextResponse } from "next/server";
import connectToDatabase from "@/lib/db";
import GymClass from "@/lib/models/GymClass";

export async function GET() {
    try {
        await connectToDatabase();
        const classes = await GymClass.find().sort({ date: 1, time: 1 }).populate("attendees", "name phone");
        return NextResponse.json({ success: true, data: classes }, { status: 200 });
    } catch (error) {
        return NextResponse.json({ success: false, message: "Server error" }, { status: 500 });
    }
}

export async function POST(req: Request) {
    try {
        const body = await req.json();
        await connectToDatabase();
        const newClass = await GymClass.create(body);
        return NextResponse.json({ success: true, data: newClass }, { status: 201 });
    } catch (error) {
        return NextResponse.json({ success: false, message: "Server error" }, { status: 500 });
    }
}
