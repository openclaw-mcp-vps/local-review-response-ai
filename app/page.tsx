export default function Home() {
  const faqs = [
    {
      q: "How does the AI learn my brand voice?",
      a: "You fill out a short brand voice profile — tone, keywords, and example phrases. The AI uses this context every time it drafts a response."
    },
    {
      q: "Can I edit responses before posting?",
      a: "Yes. Every AI-generated response is a suggestion. You review, edit if needed, then approve. Nothing posts without your sign-off."
    },
    {
      q: "What happens with negative reviews?",
      a: "The AI detects negative sentiment and applies a diplomatic, empathetic tone — acknowledging the issue and offering a resolution path."
    }
  ];

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-xs text-[#58a6ff] uppercase tracking-widest">
          AI for Local Business
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Reply to Google Reviews<br />
          <span className="text-[#58a6ff]">in Your Brand Voice</span>
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          Connect your Google My Business account, set your tone, and get AI-drafted responses to every review — positive or negative — ready to approve in one click.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-8 py-3 rounded-lg transition-colors text-base"
        >
          Start Free Trial — $14/mo
        </a>
        <p className="mt-3 text-xs text-[#6e7681]">No credit card required for trial. Cancel anytime.</p>

        {/* Social proof strip */}
        <div className="mt-12 flex flex-wrap justify-center gap-6 text-sm text-[#8b949e]">
          <span>⭐ Saves 3+ hrs/week</span>
          <span>⭐ Works with any GMB listing</span>
          <span>⭐ Handles 1-star reviews gracefully</span>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20">
        <div className="rounded-2xl border border-[#30363d] bg-[#161b22] p-8 text-center">
          <p className="text-xs uppercase tracking-widest text-[#58a6ff] mb-2">Single Plan</p>
          <p className="text-5xl font-bold text-white mb-1">$14<span className="text-xl font-normal text-[#8b949e]">/mo</span></p>
          <p className="text-sm text-[#8b949e] mb-6">Everything you need, no tiers</p>
          <ul className="text-left space-y-3 mb-8 text-sm">
            {[
              "Unlimited review responses",
              "Google My Business integration",
              "Custom brand voice profile",
              "Negative review diplomacy mode",
              "One-click approve & post",
              "Email digest of pending replies"
            ].map((f) => (
              <li key={f} className="flex items-center gap-2">
                <span className="text-[#58a6ff] font-bold">✓</span>
                <span>{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold py-3 rounded-lg transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {faqs.map(({ q, a }) => (
            <div key={q} className="rounded-xl border border-[#30363d] bg-[#161b22] p-6">
              <p className="font-semibold text-white mb-2">{q}</p>
              <p className="text-sm text-[#8b949e]">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center pb-10 text-xs text-[#6e7681]">
        © {new Date().getFullYear()} ReviewReply AI. All rights reserved.
      </footer>
    </main>
  );
}
