"use client";

import { Button } from "@/components/ui/button";
import { Check, Sparkles } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useEffect, Suspense } from "react";
import { Shape } from "@/components/ui/shape";

function PricingContent() {
  const searchParams = useSearchParams();
  const success = searchParams.get("success");
  const canceled = searchParams.get("canceled");

  useEffect(() => {
    if (success) {
      alert("Payment successful! Credits have been added to your account.");
    }
    if (canceled) {
      alert("Payment canceled.");
    }
  }, [success, canceled]);

  const handleCheckout = async (priceId: string, credits: number) => {
    try {
      const response = await fetch("/api/stripe/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ priceId, credits }),
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(errorText || "Checkout failed");
      }

      const { url } = await response.json();
      window.location.href = url;
    } catch (error: any) {
      console.error(error);
      alert(`Error: ${error.message || "Something went wrong."}`);
    }
  };

  return (
    <div className="min-h-screen w-full relative overflow-hidden py-20 px-4">
      <Shape variant="blob" color="primary" size="xl" className="top-[-10%] left-[-10%] opacity-10 rotate-12" />
      <Shape variant="circle" color="secondary" size="lg" className="bottom-[10%] right-[-5%] opacity-10" />
      <Shape variant="pill" color="accent" size="md" className="top-[20%] right-[10%] opacity-20 rotate-45" />

      <div className="max-w-6xl mx-auto text-center space-y-16 relative z-10">
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm border border-border">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-muted-foreground">Invest in Imagination</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-foreground">
            Simple & <span className="text-transparent bg-clip-text bg-linear-to-r from-primary to-secondary">Transparent</span> Pricing
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Choose the package that fits your needs. No monthly subscriptions, pay only for what you use.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {/* Starter Pack */}
          <div className="bg-white p-8 rounded-[2.5rem] shadow-xl border-2 border-transparent hover:border-primary/20 transition-all hover:-translate-y-2">
            <div className="w-20 h-20 mx-auto mb-4">
              <img src="/images/pricing_starter.png" alt="Starter" className="w-full h-full object-contain" />
            </div>
            <h3 className="text-2xl font-bold text-foreground mb-2 text-center">Starter</h3>
            <div className="text-5xl font-extrabold text-primary mb-4 text-center">5€</div>
            <p className="text-muted-foreground mb-8 font-medium">To try the magic</p>
            <ul className="space-y-4 text-left mb-8">
              <li className="flex items-center gap-3">
                <div className="bg-primary/10 p-1 rounded-full"><Check className="w-4 h-4 text-primary" /></div>
                <span className="text-foreground font-medium">3 Complete Books</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="bg-primary/10 p-1 rounded-full"><Check className="w-4 h-4 text-primary" /></div>
                <span className="text-foreground font-medium">PDF Download</span>
              </li>
            </ul>
            <Button onClick={() => handleCheckout("price_1SVzJcBNRBHTNej5HpLI6VZJ", 3)} className="w-full py-6 text-lg rounded-2xl bg-primary/10 text-primary hover:bg-primary hover:text-white font-bold shadow-none hover:shadow-lg transition-all">
              Choose Starter
            </Button>
          </div>

          {/* Popular Pack */}
          <div className="bg-white p-8 rounded-[2.5rem] shadow-2xl border-4 border-secondary relative transform md:-translate-y-6 z-10">
            <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-secondary text-white px-6 py-2 rounded-full text-sm font-bold uppercase tracking-wide shadow-lg">
              Most Popular
            </div>
            <div className="w-20 h-20 mx-auto mb-4 mt-4">
              <img src="/images/pricing_adventurer.png" alt="Adventurer" className="w-full h-full object-contain" />
            </div>
            <h3 className="text-2xl font-bold text-foreground mb-2 text-center">Adventurer</h3>
            <div className="text-5xl font-extrabold text-secondary mb-4 text-center">10€</div>
            <p className="text-muted-foreground mb-8 font-medium">For little storytellers</p>
            <ul className="space-y-4 text-left mb-8">
              <li className="flex items-center gap-3">
                <div className="bg-secondary/10 p-1 rounded-full"><Check className="w-4 h-4 text-secondary" /></div>
                <span className="text-foreground font-medium">8 Complete Books</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="bg-secondary/10 p-1 rounded-full"><Check className="w-4 h-4 text-secondary" /></div>
                <span className="text-foreground font-medium">High-Quality PDF Download</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="bg-secondary/10 p-1 rounded-full"><Check className="w-4 h-4 text-secondary" /></div>
                <span className="text-foreground font-medium">Priority Generation</span>
              </li>
            </ul>
            <Button onClick={() => handleCheckout("price_1SVzJcBNRBHTNej5HpLI6VZJ", 8)} className="w-full py-6 text-lg rounded-2xl bg-secondary text-white hover:bg-secondary/90 font-bold shadow-lg hover:shadow-xl transition-all hover:-translate-y-1">
              Choose Adventurer
            </Button>
          </div>

          {/* Family Pack */}
          <div className="bg-white p-8 rounded-[2.5rem] shadow-xl border-2 border-transparent hover:border-accent/20 transition-all hover:-translate-y-2">
            <div className="w-20 h-20 mx-auto mb-4">
              <img src="/images/pricing_family.png" alt="Family" className="w-full h-full object-contain" />
            </div>
            <h3 className="text-2xl font-bold text-foreground mb-2 text-center">Family</h3>
            <div className="text-5xl font-extrabold text-accent mb-4 text-center">20€</div>
            <p className="text-muted-foreground mb-8 font-medium">For the complete library</p>
            <ul className="space-y-4 text-left mb-8">
              <li className="flex items-center gap-3">
                <div className="bg-accent/10 p-1 rounded-full"><Check className="w-4 h-4 text-accent" /></div>
                <span className="text-foreground font-medium">20 Complete Books</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="bg-accent/10 p-1 rounded-full"><Check className="w-4 h-4 text-accent" /></div>
                <span className="text-foreground font-medium">All Features Included</span>
              </li>
            </ul>
            <Button onClick={() => handleCheckout("price_1SVzJcBNRBHTNej5HpLI6VZJ", 20)} className="w-full py-6 text-lg rounded-2xl bg-accent/10 text-accent hover:bg-accent hover:text-white font-bold shadow-none hover:shadow-lg transition-all">
              Choose Family
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function PricingPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Loading...</div>}>
      <PricingContent />
    </Suspense>
  );
}
