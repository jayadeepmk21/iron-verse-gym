import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import connectToDatabase from "@/lib/db";
import Applicant from "@/lib/models/Applicant";

export async function DELETE(
    request: Request,
    { params }: { params: { id: string } }
) {
    const session = await getSession();

    if (!session) {
        return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    try {
        const id = params.id;
        await connectToDatabase();

        await Applicant.findByIdAndDelete(id);

        return NextResponse.json({ success: true });
    } catch (e) {
        return NextResponse.json(
            { message: "Failed to delete applicant" },
            { status: 500 }
        );
    }
}
