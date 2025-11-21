import { headers } from "next/headers";
import { NextResponse } from "next/server";
import Stripe from "stripe";
import { stripe } from "@/lib/stripe";
import { addCredits } from "@/lib/credits";

export async function POST(req: Request) {
    const body = await req.text();
    const signature = (await headers()).get("Stripe-Signature") as string;

    let event: Stripe.Event;

    try {
        event = stripe.webhooks.constructEvent(
            body,
            signature,
            process.env.STRIPE_WEBHOOK_SECRET!
        );
    } catch (error: any) {
        return new NextResponse(`Webhook Error: ${error.message}`, { status: 400 });
    }

    const session = event.data.object as Stripe.Checkout.Session;

    if (event.type === "checkout.session.completed") {
        const userEmail = session.metadata?.userEmail;
        const creditsStr = session.metadata?.credits;

        if (!userEmail || !creditsStr) {
            return new NextResponse("Webhook Error: Missing metadata", { status: 400 });
        }

        const credits = parseInt(creditsStr);

        try {
            await addCredits(userEmail, credits);
        } catch (error) {
            console.error("Error adding credits:", error);
            return new NextResponse("Error adding credits", { status: 500 });
        }
    }

    return new NextResponse(null, { status: 200 });
}
