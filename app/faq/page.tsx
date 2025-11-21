export default function FaqPage() {
  const faqs = [
    {
      q: "Do I need to sign in?",
      a: "You can generate a first book without signing in. Sign in to save books for later.",
    },
    {
      q: "Are the images safe for kids?",
      a: "We guide the model with gentle, child‑friendly prompts and review failures gracefully.",
    },
    {
      q: "What about my child's photo?",
      a: "Photos are used only during generation and not shared. You can skip the photo entirely.",
    },
    {
      q: "Can I print the PDF?",
      a: "Yes! We generate square (1:1) pages that look great on screens and in print.",
    },
    {
      q: "How many scenes do you include?",
      a: "We pick 3–5 key scenes to illustrate for a short, cozy bedtime experience.",
    },
  ];

  return (
    <main className="container mx-auto max-w-6xl px-4 py-14 space-y-10">
      <section className="text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-3">Frequently asked questions</h1>
        <p className="text-[#385064] text-lg">Everything you need to know to get started quickly.</p>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {faqs.map((f, i) => (
          <div key={i} className="rounded-2xl p-6 bg-white shadow-[0_12px_36px_rgba(142,202,230,0.2)]">
            <div className="font-semibold mb-1">{f.q}</div>
            <div className="text-[#385064]">{f.a}</div>
          </div>
        ))}
      </section>

      <section className="text-center">
        <a href="/#make-book" className="inline-block rounded-2xl bg-[#FFD700] text-[#1F2937] px-8 py-4 font-semibold shadow-lg hover:brightness-95">Create a storybook</a>
      </section>
    </main>
  );
}


