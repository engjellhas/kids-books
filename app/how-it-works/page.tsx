export default function HowItWorksPage() {
  return (
    <main className="container mx-auto max-w-6xl px-4 py-14 space-y-14">
      <section className="text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-3">Bedtime magic in minutes</h1>
        <p className="text-[#385064] text-lg">From a few details to a cozy, illustrated storybook—no design skills required.</p>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="rounded-2xl p-6 bg-white shadow-[0_12px_36px_rgba(142,202,230,0.2)]">
          <div className="text-3xl mb-2">🧸</div>
          <h3 className="font-semibold text-lg mb-1">1. Tell us about your child</h3>
          <p className="text-[#385064]">Name, age, gender, interests—and an optional photo for reference.</p>
        </div>
        <div className="rounded-2xl p-6 bg-white shadow-[0_12px_36px_rgba(255,215,0,0.25)]">
          <div className="text-3xl mb-2">✨</div>
          <h3 className="font-semibold text-lg mb-1">2. We write and illustrate</h3>
          <p className="text-[#385064]">The AI drafts a story and creates adorable, square illustrations for key scenes.</p>
        </div>
        <div className="rounded-2xl p-6 bg-white shadow-[0_12px_36px_rgba(255,105,180,0.2)]">
          <div className="text-3xl mb-2">📕</div>
          <h3 className="font-semibold text-lg mb-1">3. Download your book</h3>
          <p className="text-[#385064]">We build a picture‑book PDF with full‑bleed images and captions.</p>
        </div>
      </section>

      <section className="text-center">
        <a href="/#make-book" className="inline-block">
          <span className="rounded-2xl bg-[#FFD700] text-[#1F2937] px-8 py-4 font-semibold shadow-lg hover:brightness-95 transition">Make my first book</span>
        </a>
        <p className="text-sm text-[#385064] mt-3">Try it free. No sign‑in required.</p>
      </section>
    </main>
  );
}


