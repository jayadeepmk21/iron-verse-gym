import { NextResponse } from "next/server";
import connectToDatabase from "@/lib/db";
import Applicant from "@/lib/models/Applicant";

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { name, email, phone, fitnessGoal, package: selectedPackage, amount, utr } = body;

        // 1. Basic Server-Side Validation
        if (!name || !email || !phone || !fitnessGoal) {
            return NextResponse.json(
                { success: false, message: "All fields are required." },
                { status: 400 }
            );
        }

        // 2. Connect to DB
        await connectToDatabase();

        // 3. Create Applicant
        const newApplicant = await Applicant.create({
            name,
            email,
            phone,
            fitnessGoal,
            package: selectedPackage,
            amount,
            utr,
        });

        // 4. Trigger Async Emails (Do not await - Performance)
        // We import dynamically or just call the utility. 
        // Since this is a serverless function, we should verify execution.
        // However, Resend is fast. We can await it to ensure it sends, or fire-and-forget if Vercel allows background.
        // For critical transactionals, a short await is safer.

        // Import here to avoid circular dep issues if any, though unlikely.
        const { sendConfirmationEmail, sendAdminAlert } = await import("@/lib/email");

        // Run in parallel
        await Promise.allSettled([
            sendConfirmationEmail(name, email),
            sendAdminAlert({ name, email, phone, fitnessGoal, package: selectedPackage, amount, utr })
        ]);

        return NextResponse.json(
            { success: true, data: newApplicant },
            { status: 201 }
        );
    } catch (error: any) {
        console.error("Application Error:", error);

        // Check for duplicate key error (if we had unique constraints, e.g., email)
        if (error.code === 11000) {
            return NextResponse.json(
                { success: false, message: "This email has already applied." },
                { status: 400 }
            );
        }

        return NextResponse.json(
            { success: false, message: "Server error. Please try again later." },
            { status: 500 }
        );
    }
}
