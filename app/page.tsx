import { Hero } from "@/components/sections/Hero";
import { Features } from "@/components/sections/Features";
import { Lab } from "@/components/sections/Lab";
import { Membership } from "@/components/sections/Membership";

export default function Home() {
    return (
        <main className="flex min-h-screen flex-col items-center justify-between">
            <Hero />
            <Features />
            <Lab />
            <Membership />
        </main>
    );
}
