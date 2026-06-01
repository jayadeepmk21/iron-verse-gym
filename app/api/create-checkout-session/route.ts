import { NextResponse } from "next/server";
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
    apiVersion: "2023-10-16",
});

export async function POST(req: Request) {
    try {
        const { tier, price } = await req.json();

        // In production, map 'tier' to actual Stripe Price IDs
        // For this implementation, we use 'price_data' for dynamic generation to keep it simple as requested.

        // Safe conversion of price string "$149" -> 14900
        const unitAmount = parseInt(price.replace("$", "")) * 100;

        if (!stripe) {
            console.error("Stripe Secret Key is missing in .env.local");
            return NextResponse.json(
                { message: "Payment system not configured (Missing Keys). Check server logs." },
                { status: 500 }
            );
        }

        const session = await stripe.checkout.sessions.create({
            payment_method_types: ["card"],
            line_items: [
                {
                    price_data: {
                        currency: "usd",
                        product_data: {
                            name: `Iron Verse - ${tier} Membership`,
                            description: "Monthly Access Protocol",
                            // images: ["https://your-domain.com/logo.png"], 
                        },
                        unit_amount: unitAmount,
                        recurring: {
                            interval: "month"
                        }
                    },
                    quantity: 1,
                },
            ],
            mode: "subscription",
            success_url: `${process.env.NEXT_PUBLIC_URL || "http://localhost:3000"}/success?session_id={CHECKOUT_SESSION_ID}`,
            cancel_url: `${process.env.NEXT_PUBLIC_URL || "http://localhost:3000"}/`,
            metadata: {
                tier,
            },
        });

        return NextResponse.json({ url: session.url });
    } catch (err: any) {
        console.error("Stripe Error:", err);
        return NextResponse.json({ message: "Checkout failed" }, { status: 500 });
    }
}
