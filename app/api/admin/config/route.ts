import { NextResponse } from "next/server";
import connectToDatabase from "@/lib/db";
import SiteConfig from "@/lib/models/SiteConfig";

export async function GET(req: Request) {
    try {
        await connectToDatabase();
        let config = await SiteConfig.findOne({ isDefault: true });

        // Seed default config if none exists
        if (!config) {
            config = await SiteConfig.create({
                isDefault: true,
                packages: [
                    {
                        title: "1 Month",
                        price: "₹2,500",
                        features: ["Full Gym Access", "Free Diet Chart", "Locker Room Access", "General Training"],
                        recommended: false,
                        delay: 0.1,
                    },
                    {
                        title: "3 Months (Pro)",
                        price: "₹6,500",
                        features: ["All 1 Month Features", "Save ₹1,000", "1 Free PT Session", "Steam Bath Access"],
                        recommended: true,
                        delay: 0.2,
                    },
                    {
                        title: "1 Year (VIP)",
                        price: "₹18,000",
                        features: ["Save ₹12,000 (Best Value)", "Unlimited Steam Bath", "Weekly Diet Updates", "Free Zumba & Yoga Classes"],
                        recommended: false,
                        delay: 0.3,
                    }
                ]
            });
        }

        return NextResponse.json({ success: true, data: config }, { status: 200 });
    } catch (error) {
        console.error("SiteConfig GET error:", error);
        return NextResponse.json({ success: false, message: "Server error" }, { status: 500 });
    }
}

export async function PUT(req: Request) {
    try {
        const body = await req.json();
        const { packages } = body;

        await connectToDatabase();
        
        let config = await SiteConfig.findOne({ isDefault: true });
        if (!config) {
            config = new SiteConfig({ isDefault: true });
        }

        config.packages = packages;
        await config.save();

        return NextResponse.json({ success: true, data: config }, { status: 200 });
    } catch (error) {
        console.error("SiteConfig PUT error:", error);
        return NextResponse.json({ success: false, message: "Server error" }, { status: 500 });
    }
}
