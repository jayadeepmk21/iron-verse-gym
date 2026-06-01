import Link from "next/link";
import { CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function SuccessPage() {
    return (
        <div className="flex min-h-screen items-center justify-center bg-black px-4">
            <div className="max-w-md text-center">
                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-primary border border-white/10">
                    <CheckCircle className="h-10 w-10 text-accent" />
                </div>

                <h1 className="mt-8 font-heading text-4xl font-bold uppercase text-white">
                    Access Granted
                </h1>

                <p className="mt-4 text-muted">
                    Welcome to Iron Verse. Your membership protocol has been activated. A secure onboarding key has been sent to your email.
                </p>

                <div className="mt-10 space-y-4">
                    <div className="rounded border border-white/10 bg-secondary p-4">
                        <p className="text-xs font-bold uppercase tracking-wider text-muted">Next Protocol</p>
                        <p className="mt-1 text-sm text-white">Check your email for facility access codes.</p>
                    </div>

                    <Link href="/" className="block w-full">
                        <Button variant="outline" className="w-full">
                            Return to Portal
                        </Button>
                    </Link>
                </div>
            </div>
        </div>
    );
}
