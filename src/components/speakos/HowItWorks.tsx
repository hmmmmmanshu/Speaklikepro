const STEPS = [
  {
    title: "Pick a question",
    body: "Choose a subject, then one question worth thinking about. Philosophy, science, startups, films and more.",
  },
  {
    title: "Read for 3 minutes",
    body: "A short, focused essay. No highlights, no tabs, no feed. When the timer runs out, the page closes.",
  },
  {
    title: "Speak for 3 minutes",
    body: "Explain the idea out loud, in your own words, with nothing to look at. Just you and what you actually took in.",
  },
  {
    title: "See where it\u2019s thin",
    body: "Get scored on clarity, structure, depth and original thought, with specific notes on what to tighten next time.",
  },
];

export const HowItWorks = () => (
  <section id="how-it-works" className="mt-28 scroll-mt-24 fade-up">
    <div className="max-w-xl mx-auto text-center">
      <p className="text-[12px] tracking-[0.22em] uppercase text-premium mb-5 font-medium">
        How it works
      </p>
      <h2 className="font-serif text-[30px] sm:text-[38px] leading-tight text-ink">
        Six minutes. One idea.
        <br className="hidden sm:block" /> Find out if you really get it.
      </h2>
      <p className="mt-5 text-[15px] leading-[1.8] text-whisper">
        Reading feels like understanding. Speaking shows you whether it is.
      </p>
    </div>

    <div className="mt-14 grid items-center gap-10 lg:gap-14 lg:grid-cols-[1fr_1.35fr] text-left">
      <ol className="relative space-y-8 lg:order-1 order-2">
        <span
          aria-hidden
          className="absolute left-[17px] top-3 bottom-3 w-px bg-hairline"
        />
        {STEPS.map((s, i) => (
          <li key={s.title} className="relative flex gap-5">
            <span className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-premium/40 bg-paper font-serif text-[16px] text-premium">
              {i + 1}
            </span>
            <div className="pt-1">
              <h3 className="text-[16px] font-medium text-ink">{s.title}</h3>
              <p className="mt-1.5 text-[14px] leading-relaxed text-whisper">
                {s.body}
              </p>
            </div>
          </li>
        ))}
      </ol>

      <div className="lg:order-2 order-1">
        <div className="overflow-hidden rounded-2xl border border-hairline bg-paper-tint shadow-[0_24px_60px_-28px_rgba(0,0,0,0.35)]">
          <div className="flex items-center gap-1.5 border-b border-hairline bg-paper px-4 py-3">
            <span className="h-2.5 w-2.5 rounded-full bg-black/10" />
            <span className="h-2.5 w-2.5 rounded-full bg-black/10" />
            <span className="h-2.5 w-2.5 rounded-full bg-black/10" />
            <span className="ml-3 text-[12px] text-whisper">
              comprehendly.org
            </span>
          </div>
          <video
            src="/comprehendly-preview.mp4"
            className="block h-auto w-full"
            autoPlay
            muted
            loop
            playsInline
            controls
            preload="metadata"
          />
        </div>
        <p className="mt-4 text-center text-[13px] text-whisper">
          A full session, start to finish.
        </p>
      </div>
    </div>
  </section>
);
