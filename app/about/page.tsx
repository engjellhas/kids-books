export default function AboutPage() {
  return (
    <main className="container mx-auto max-w-6xl px-4 py-14 space-y-12">
      <section className="text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-3">Made with love for little readers</h1>
        <p className="text-[#385064] text-lg">We help families create bonding bedtime moments—one story at a time.</p>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="rounded-2xl p-6 bg-white shadow-[0_12px_36px_rgba(142,202,230,0.2)]">
          <h3 className="font-semibold mb-2">Our mission</h3>
          <p className="text-[#385064]">Spark imagination and kindness through personalized stories children truly see themselves in.</p>
        </div>
        <div className="rounded-2xl p-6 bg-white shadow-[0_12px_36px_rgba(255,215,0,0.25)]">
          <h3 className="font-semibold mb-2">Safety & privacy</h3>
          <p className="text-[#385064]">Your uploads never leave the app during generation. No public sharing without your consent.</p>
        </div>
        <div className="rounded-2xl p-6 bg-white shadow-[0_12px_36px_rgba(255,105,180,0.2)]">
          <h3 className="font-semibold mb-2">Designed for families</h3>
          <p className="text-[#385064]">Big buttons, simple flows, and square pages that look great on any device.</p>
        </div>
      </section>

      <section className="text-center">
        <a href="/#make-book" className="inline-block rounded-2xl bg-[#FFD700] text-[#1F2937] px-8 py-4 font-semibold shadow-lg hover:brightness-95">Start creating</a>
      </section>
    </main>
  );
}


