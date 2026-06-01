import { NextResponse } from "next/server";
import { signSession } from "@/lib/auth";
import { cookies } from "next/headers";

export async function POST(req: Request) {
    try {
        const { password } = await req.json();
        const ADMIN_SECRET = process.env.ADMIN_SECRET;

        if (!ADMIN_SECRET) {
            return NextResponse.json(
                { success: false, message: "Server misconfiguration: No ADMIN_SECRET set." },
                { status: 500 }
            );
        }

        if (password !== ADMIN_SECRET) {
            return NextResponse.json(
                { success: false, message: "Invalid credentials." },
                { status: 401 }
            );
        }

        // Success - Create Session
        const token = await signSession();

        // Set HTTP-only Cookie
        cookies().set("admin_session", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
            maxAge: 60 * 60 * 24, // 1 day
            path: "/",
        });

        return NextResponse.json({ success: true });
    } catch (e) {
        return NextResponse.json(
            { success: false, message: "Server error" },
            { status: 500 }
        );
    }
}
