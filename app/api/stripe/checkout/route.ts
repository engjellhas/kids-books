import { NextRequest, NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";
import { auth } from "@/lib/auth";

export async function POST(req: NextRequest) {
    try {
        if (!process.env.STRIPE_SECRET_KEY) {
            console.error("[STRIPE_CHECKOUT] Missing STRIPE_SECRET_KEY");
            return new NextResponse("Missing Stripe Configuration", { status: 500 });
        }

        const session = await auth();
        const userEmail = session?.user?.email;

        if (!userEmail) {
            console.error("[STRIPE_CHECKOUT] Unauthorized: No user email found");
            return new NextResponse("Unauthorized", { status: 401 });
        }

        const body = await req.json();
        const { priceId, credits } = body;

        if (!priceId || !credits) {
            console.error("[STRIPE_CHECKOUT] Missing priceId or credits", body);
            return new NextResponse("Missing priceId or credits", { status: 400 });
        }

        const appUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

        console.log("[STRIPE_CHECKOUT] Creating session for", userEmail, "price:", priceId);

        const checkoutSession = await stripe.checkout.sessions.create({
            mode: "payment",
            payment_method_types: ["card"],
            line_items: [
                {
                    price: priceId,
                    quantity: 1,
                },
            ],
            metadata: {
                userEmail,
                credits: credits.toString(),
            },
            success_url: `${appUrl}/pricing?success=true`,
            cancel_url: `${appUrl}/pricing?canceled=true`,
            customer_email: userEmail,
        });

        if (!checkoutSession.url) {
            console.error("[STRIPE_CHECKOUT] Failed to generate checkout URL");
            return new NextResponse("Failed to generate checkout URL", { status: 500 });
        }

        return NextResponse.json({ url: checkoutSession.url });
    } catch (error: any) {
        console.error("[STRIPE_CHECKOUT] Error:", error);
        return new NextResponse(`Internal Error: ${error.message}`, { status: 500 });
    }
}
