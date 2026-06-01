import { getMemberSession } from "@/lib/auth";
import { MemberLoginForm } from "@/components/MemberLoginForm";
import { redirect } from "next/navigation";

export default async function LoginPage() {
    const session = await getMemberSession();

    if (session && session.role === "member") {
        redirect("/dashboard");
    }

    return (
        <main className="flex min-h-screen items-center justify-center bg-black px-4">
            <MemberLoginForm />
        </main>
    );
}
