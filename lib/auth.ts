import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";

const SECRET_KEY = process.env.ADMIN_SECRET || "default-unsafe-secret-do-not-use-in-prod";
const key = new TextEncoder().encode(SECRET_KEY);

export async function signSession() {
    const jwt = await new SignJWT({ admin: true })
        .setProtectedHeader({ alg: "HS256" })
        .setIssuedAt()
        .setExpirationTime("24h")
        .sign(key);
    return jwt;
}

export async function verifySession(token: string | undefined) {
    if (!token) return null;
    try {
        const { payload } = await jwtVerify(token, key, {
            algorithms: ["HS256"],
        });
        return payload;
    } catch (e) {
        return null;
    }
}

export async function getSession() {
    const cookieStore = cookies();
    const token = cookieStore.get("admin_session")?.value;
    return verifySession(token);
}

export async function getMemberSession() {
    const cookieStore = cookies();
    const token = cookieStore.get("member_session")?.value;
    return verifySession(token);
}
