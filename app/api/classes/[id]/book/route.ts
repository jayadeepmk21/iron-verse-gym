import { NextResponse } from "next/server";
import connectToDatabase from "@/lib/db";
import GymClass from "@/lib/models/GymClass";
import { getMemberSession } from "@/lib/auth";

export async function POST(req: Request, { params }: { params: { id: string } }) {
    try {
        const session = await getMemberSession();
        if (!session || !session.id) {
            return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
        }

        const memberId = session.id as string;

        await connectToDatabase();
        const gymClass = await GymClass.findById(params.id);

        if (!gymClass) {
            return NextResponse.json({ success: false, message: "Class not found" }, { status: 404 });
        }

        // Check if already booked
        if (gymClass.attendees.includes(memberId as any)) {
            return NextResponse.json({ success: false, message: "You have already booked this class." }, { status: 400 });
        }

        // Check capacity
        if (gymClass.attendees.length >= gymClass.capacity) {
            return NextResponse.json({ success: false, message: "Class is full." }, { status: 400 });
        }

        // Book
        gymClass.attendees.push(memberId as any);
        await gymClass.save();

        return NextResponse.json({ success: true, message: "Class booked successfully!" }, { status: 200 });
    } catch (error) {
        console.error("Book class error:", error);
        return NextResponse.json({ success: false, message: "Server error" }, { status: 500 });
    }
}
