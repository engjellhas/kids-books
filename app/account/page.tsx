import { auth } from "@/lib/auth";

export default async function AccountPage() {
  const session = await auth();
  if (!session) {
    return (
      <main className="container mx-auto max-w-4xl px-4 py-10">
        <h1 className="text-2xl font-semibold mb-4">Account</h1>
        <p>Please sign in to view your account.</p>
      </main>
    );
  }

  return (
    <main className="container mx-auto max-w-4xl px-4 py-10 min-h-screen">
      <h1 className="text-2xl font-semibold mb-4">Welcome, {session.user?.name ?? "Friend"}</h1>
      <p className="text-muted-foreground">Your saved storybooks will appear here (coming soon).</p>
    </main>
  );
}


