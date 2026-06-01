import { NextResponse } from "next/server";
import { headers } from "next/headers";
import Stripe from "stripe";
import connectToDatabase from "@/lib/db";
import Member from "@/lib/models/Member";

const stripe = process.env.STRIPE_SECRET_KEY
    ? new Stripe(process.env.STRIPE_SECRET_KEY as string)
    : null;
const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

export async function POST(req: Request) {
    if (!stripe || !webhookSecret) {
        return NextResponse.json({ message: "Stripe not configured" }, { status: 500 });
    }

    const body = await req.text();
    const signature = headers().get("stripe-signature") as string;

    let event: Stripe.Event;

    try {
        if (!webhookSecret) throw new Error("Webhook secret missing");

        event = stripe.webhooks.constructEvent(
            body,
            signature,
            webhookSecret
        );
    } catch (err: any) {
        console.error(`Webhook signature verification failed.`, err.message);
        return NextResponse.json({ message: "Webhook Error" }, { status: 400 });
    }

    // Handle successful payment
    if (event.type === 'checkout.session.completed') {
        const session = event.data.object as Stripe.Checkout.Session;

        // Extract customer details
        const customerEmail = session.customer_details?.email;
        const customerName = session.customer_details?.name;
        const tier = session.metadata?.tier || "Unknown";
        const amountTotal = session.amount_total ? session.amount_total / 100 : 0;

        if (customerEmail) {
            try {
                await connectToDatabase();

                // Upsert member (prevent duplicates)
                await Member.findOneAndUpdate(
                    { email: customerEmail },
                    {
                        name: customerName,
                        stripeCustomerId: session.customer,
                        membershipTier: tier,
                        paymentStatus: "active",
                        amountPaid: amountTotal,
                    },
                    { upsert: true, new: true }
                );
                console.log(`NEW MEMBER SECURED: ${customerEmail} - ${tier}`);
            } catch (dbError) {
                console.error("Database save failed:", dbError);
            }
        }
    }

    return NextResponse.json({ received: true });
}
