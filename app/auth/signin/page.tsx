"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Shape } from "@/components/ui/shape";
import Link from "next/link";

export default function SignInPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const result = await signIn("credentials", {
        email,
        password,
        redirect: false,
      });

      if (result?.error) {
        setError("Email ose fjalëkalimi i pasaktë");
      } else {
        router.push("/");
        router.refresh();
      }
    } catch (err) {
      setError("Ndodhi një gabim. Ju lutemi provoni përsëri.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center relative overflow-hidden pt-20 pb-10">
      <Shape variant="pill" color="accent" size="xl" className="top-[10%] right-[-10%] opacity-10 rotate-45" />
      <Shape variant="circle" color="primary" size="lg" className="bottom-[-5%] left-[5%] opacity-10" />

      <div className="container mx-auto max-w-6xl px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Illustration */}
          <div className="hidden lg:block">
            <img
              src="/images/auth_illustration.png"
              alt="Welcome back"
              className="w-full h-auto max-w-md mx-auto drop-shadow-2xl"
            />
          </div>

          {/* Right: Form */}
          <div className="w-full max-w-md mx-auto lg:mx-0">
            <div className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-2xl border-2 border-border">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-foreground mb-2">Welcome Back</h2>
                <p className="text-muted-foreground">Sign in to your account to continue</p>
              </div>

              <form className="space-y-6" onSubmit={handleSubmit}>
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-base font-semibold ml-1">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="h-12 rounded-xl bg-white/50 border-2 focus:border-primary"
                    placeholder="emri@shembull.com"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password" className="text-base font-semibold ml-1">Password</Label>
                  <Input
                    id="password"
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="h-12 rounded-xl bg-white/50 border-2 focus:border-primary"
                    placeholder="••••••••"
                  />
                </div>

                {error && (
                  <div className="bg-destructive/10 text-destructive text-sm p-3 rounded-lg text-center font-medium">
                    {error}
                  </div>
                )}

                <Button
                  type="submit"
                  className="w-full h-12 text-lg font-bold rounded-full bg-secondary hover:bg-secondary/90 shadow-lg hover:shadow-xl transition-all hover:-translate-y-0.5"
                  disabled={loading}
                >
                  {loading ? "Signing in..." : "Sign In"}
                </Button>

                <div className="text-center text-sm text-muted-foreground pt-4">
                  Don't have an account?{" "}
                  <Link href="/auth/register" className="text-secondary font-bold hover:underline">
                    Sign up here
                  </Link>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
