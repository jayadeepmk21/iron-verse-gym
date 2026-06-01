import { NextResponse } from "next/server";
import { SignJWT } from "jose";
import { cookies } from "next/headers";
import connectToDatabase from "@/lib/db";
import Member from "@/lib/models/Member";
import bcrypt from "bcryptjs";

export async function POST(req: Request) {
    try {
        const { phone, password } = await req.json();

        if (!phone || !password) {
            return NextResponse.json({ success: false, message: "Missing credentials" }, { status: 400 });
        }

        await connectToDatabase();
        const member = await Member.findOne({ phone });

        if (!member) {
            return NextResponse.json({ success: false, message: "Invalid credentials." }, { status: 401 });
        }

        const isMatch = await bcrypt.compare(password, member.password);
        if (!isMatch) {
            return NextResponse.json({ success: false, message: "Invalid credentials." }, { status: 401 });
        }

        // Create JWT
        const secret = new TextEncoder().encode(process.env.ADMIN_SECRET || "fallback_secret");
        const token = await new SignJWT({ id: member._id, role: "member", name: member.name })
            .setProtectedHeader({ alg: "HS256" })
            .setIssuedAt()
            .setExpirationTime("7d")
            .sign(secret);

        cookies().set("member_session", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
            maxAge: 60 * 60 * 24 * 7, // 7 days
            path: "/",
        });

        return NextResponse.json({ success: true });
    } catch (e) {
        console.error("Member login error:", e);
        return NextResponse.json({ success: false, message: "Server error" }, { status: 500 });
    }
}
