"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useSession, signOut } from "next-auth/react";
import { Shape } from "@/components/ui/shape";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export default function Header() {
  const { data: session } = useSession();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-lg border-b border-border/50 shadow-sm">
      <Shape variant="blob" color="primary" size="sm" className="top-0 right-[20%] opacity-5" />

      <div className="container mx-auto max-w-7xl px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 text-2xl font-bold tracking-tight hover:opacity-80 transition-opacity group">
            {/* <div className="w-10 h-10 bg-linear-to-br from-primary to-secondary rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
              <BookOpen className="w-6 h-6 text-white" />
            </div> */}
            <span>Nano<span className="text-primary">Banana</span></span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link href="/how-it-works" className="text-base font-medium text-muted-foreground hover:text-foreground transition-colors">How it Works</Link>
            <Link href="/pricing" className="text-base font-medium text-muted-foreground hover:text-foreground transition-colors">Pricing</Link>
            <Link href="/faq" className="text-base font-medium text-muted-foreground hover:text-foreground transition-colors">FAQ</Link>
          </nav>

          {/* Desktop Auth Buttons */}
          <div className="hidden md:flex items-center gap-3">
            {session ? (
              <>
                <Link href="/account"><Button variant="ghost" className="rounded-full">Account</Button></Link>
                <Button onClick={() => signOut()} variant="outline" className="rounded-full border-2">Sign Out</Button>
              </>
            ) : (
              <>
                <Link href="/auth/signin"><Button variant="outline" className="rounded-full">Sign In</Button></Link>
                <Link href="/auth/register"><Button className="btn-primary">Get Started</Button></Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 rounded-xl hover:bg-muted transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden pt-4 pb-6 border-t border-border/50 mt-4 space-y-4 animate-in slide-in-from-top-2">
            <Link href="/how-it-works" className="block py-2 text-base font-medium text-muted-foreground hover:text-foreground transition-colors">How it Works</Link>
            <Link href="/pricing" className="block py-2 text-base font-medium text-muted-foreground hover:text-foreground transition-colors">Pricing</Link>
            <Link href="/faq" className="block py-2 text-base font-medium text-muted-foreground hover:text-foreground transition-colors">FAQ</Link>
            <div className="pt-4 border-t border-border/50 space-y-2">
              {session ? (
                <>
                  <Link href="/account" className="block"><Button variant="ghost" className="w-full rounded-full">Account</Button></Link>
                  <Button onClick={() => signOut()} variant="outline" className="w-full rounded-full border-2">Sign Out</Button>
                </>
              ) : (
                <>
                  <Link href="/auth/signin" className="block"><Button variant="outline" className="w-full rounded-full">Sign In</Button></Link>
                  <Link href="/auth/register" className="block"><Button className="w-full btn-primary">Get Started</Button></Link>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
