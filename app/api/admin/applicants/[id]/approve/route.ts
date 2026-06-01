import { NextResponse } from "next/server";
import connectToDatabase from "@/lib/db";
import Applicant from "@/lib/models/Applicant";
import Member from "@/lib/models/Member";
import bcrypt from "bcryptjs";

export async function POST(req: Request, { params }: { params: { id: string } }) {
    try {
        await connectToDatabase();
        const applicant = await Applicant.findById(params.id);
        
        if (!applicant) {
            return NextResponse.json({ success: false, message: "Applicant not found" }, { status: 404 });
        }

        // Check if member already exists
        const existingMember = await Member.findOne({ phone: applicant.phone });
        if (existingMember) {
            return NextResponse.json({ success: false, message: "A member with this phone number already exists." }, { status: 400 });
        }

        // Generate a random 6 digit password for the new member
        const plainPassword = Math.floor(100000 + Math.random() * 900000).toString();
        const hashedPassword = await bcrypt.hash(plainPassword, 10);

        // Calculate expiry date based on package (basic logic)
        let monthsToAdd = 1;
        const pkg = applicant.package || "";
        if (pkg.includes("3 Months")) monthsToAdd = 3;
        if (pkg.includes("1 Year") || pkg.includes("12 Months")) monthsToAdd = 12;
        
        const expiryDate = new Date();
        expiryDate.setMonth(expiryDate.getMonth() + monthsToAdd);

        // Create Member
        const newMember = await Member.create({
            name: applicant.name,
            phone: applicant.phone,
            password: hashedPassword,
            package: applicant.package,
            expiryDate: expiryDate,
            status: "Active"
        });

        // Update Applicant Status
        applicant.status = "paid";
        await applicant.save();

        // In a real app, send WhatsApp/Email with `plainPassword` here.
        // For prototype, we'll return the password to the admin so they can share it.

        return NextResponse.json({ 
            success: true, 
            message: "Member created successfully", 
            password: plainPassword // Return password to show in alert
        });
    } catch (error) {
        console.error("Approve applicant error:", error);
        return NextResponse.json({ success: false, message: "Server error" }, { status: 500 });
    }
}
