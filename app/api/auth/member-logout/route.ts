import { NextResponse } from "next/server";
import { cookies } from "next/headers";

export async function POST() {
    cookies().delete("member_session");
    
    // Redirect to login page
    return NextResponse.redirect(new URL("/login", process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"));
}
