import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { ShineText } from "./ShineText";

/* Bento grid: the scenes from the old preview video, rebuilt as live UI.
   A one-second clock drives every card while the grid is on screen; it
   stops offscreen and never starts for people who prefer reduced motion. */

const useLiveClock = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), {
      threshold: 0.2,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const live = visible && !reduced;
  useEffect(() => {
    if (!live) return;
    const id = window.setInterval(() => setTick((t) => t + 1), 1000);
    return () => window.clearInterval(id);
  }, [live]);

  return { ref, tick, live, seen: visible || reduced };
};

const clock = (s: number) =>
  `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

const Card = ({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) => (
  <div
    className={cn(
      "relative overflow-hidden rounded-2xl border border-hairline bg-paper p-6 sm:p-7 shadow-[0_18px_40px_-30px_rgba(0,0,0,0.35)] transition-all duration-500 hover:-translate-y-0.5 hover:shadow-[0_24px_50px_-28px_rgba(0,0,0,0.4)]",
      className,
    )}
  >
    {children}
  </div>
);

const Step = ({ n, title, sub }: { n: string; title: string; sub: string }) => (
  <>
    <p className="text-[11px] font-medium tracking-[0.18em] text-premium">{n}</p>
    <h3 className="mt-2 font-serif text-[28px] leading-none text-ink">{title}</h3>
    <p className="mt-2 text-[14px] text-whisper">{sub}</p>
  </>
);

const ARTICLES = [
  { tag: "Startups", title: "Why most pitches fail in the first minute", pos: "left-0 top-0 -rotate-2" },
  { tag: "Science", title: "How memory actually forms", pos: "right-0 top-12 rotate-2" },
  { tag: "Economics", title: "The quiet logic of interest rates", pos: "left-2 top-[118px] -rotate-1" },
  { tag: "History", title: "What the printing press really changed", pos: "right-3 top-[164px] rotate-1" },
];

// Fixed peak heights so the waveform is the same on every render.
const WAVE = [6, 14, 9, 22, 12, 28, 16, 8, 24, 30, 14, 20, 10, 26, 18, 7, 22, 12, 28, 9, 16, 24, 11, 19, 6, 21, 13, 27, 8, 15];

// Each new session is rescored, so the bars move between these.
const SCORE_SETS = [
  [82, 68, 56],
  [74, 81, 63],
  [88, 72, 70],
];
const SCORE_LABELS = ["Clarity", "Structure", "Depth"];

const READ_SECONDS = 20;
const SPEAK_SECONDS = 180;

export const HowItWorks = () => {
  const { ref, tick, live, seen } = useLiveClock();

  const readLeft = READ_SECONDS - (tick % (READ_SECONDS + 1));
  const readReset = readLeft === READ_SECONDS;
  const readingLine = Math.floor(tick / 2) % 3;
  const speakLeft = SPEAK_SECONDS - (tick % (SPEAK_SECONDS + 1));
  const scores = SCORE_SETS[Math.floor(tick / 5) % SCORE_SETS.length];
  const pickedArticle = Math.floor(tick / 3) % ARTICLES.length;

  return (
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

      <div
        ref={ref}
        className={cn(
          "mt-14 grid gap-4 text-left md:grid-cols-6",
          !live && "bento-paused",
        )}
      >
        {/* The problem: a pile of saved articles, one picked at a time */}
        <Card className="md:col-span-4 grid gap-6 sm:grid-cols-[1.1fr_1fr] items-center">
          <div>
            <p className="text-[11px] tracking-[0.2em] uppercase text-whisper">
              The problem with reading
            </p>
            <h3 className="mt-4 font-serif text-[30px] sm:text-[34px] leading-[1.1] text-ink">
              You read 100 articles a week.{" "}
              <span className="italic text-premium">Can you explain one?</span>
            </h3>
            <p className="mt-4 text-[14px] text-whisper">
              Recognising information isn&rsquo;t the same as understanding it.
            </p>
          </div>
          <div aria-hidden className="relative h-[240px] hidden sm:block">
            {ARTICLES.map((a, i) => {
              const picked = live && i === pickedArticle;
              return (
                <div key={a.tag} className={cn("absolute w-[62%]", a.pos)}>
                  <div
                    className="bento-float"
                    style={{ animationDelay: `${i * -1.3}s` }}
                  >
                    <div
                      className={cn(
                        "rounded-lg border bg-paper p-3 transition-all duration-700",
                        picked
                          ? "border-premium/60 shadow-[0_16px_32px_-14px_rgba(0,0,0,0.35)] -translate-y-1"
                          : "border-hairline shadow-[0_10px_24px_-14px_rgba(0,0,0,0.3)]",
                      )}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[9px] font-medium tracking-[0.16em] uppercase text-premium">
                          {a.tag}
                        </span>
                        <span
                          className={cn(
                            "h-2.5 w-2 rounded-[1px] transition-colors duration-700",
                            picked ? "bg-premium" : "bg-premium/40",
                          )}
                        />
                      </div>
                      <p className="mt-1.5 font-serif text-[13px] leading-snug text-ink-soft">
                        {a.title}
                      </p>
                      <div className="mt-2 h-1 rounded-full bg-hairline overflow-hidden">
                        <div
                          className="h-full rounded-full bg-premium/60 transition-all duration-[2800ms] ease-linear"
                          style={{ width: picked ? "80%" : "0%" }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        {/* 01 Read: the clock runs down while a cursor moves through the text */}
        <Card className="md:col-span-2">
          <Step n="01" title="Read" sub="A short article. 3 minutes." />
          <div className="mt-6 rounded-xl bg-paper-tint p-4">
            <div className="flex items-end justify-between">
              <span className="text-[10px] tracking-[0.16em] uppercase text-whisper">
                {readLeft === 0 ? "Time\u2019s up" : "Reading"}
              </span>
              <span className="font-serif text-[22px] leading-none text-ink tabular-nums">
                {clock(readLeft)}
              </span>
            </div>
            <div className="mt-3 h-1.5 rounded-full bg-hairline">
              <div
                className={cn(
                  "h-full rounded-full bg-premium",
                  !readReset && "transition-[width] duration-1000 ease-linear",
                )}
                style={{ width: `${(readLeft / READ_SECONDS) * 100}%` }}
              />
            </div>
            <div className="mt-4 space-y-1.5">
              {["w-full", "w-11/12", "w-3/4"].map((w, i) => (
                <div
                  key={w}
                  className={cn(
                    "h-1 rounded-full transition-colors duration-500",
                    w,
                    live && i === readingLine ? "bg-premium/50" : "bg-hairline",
                  )}
                />
              ))}
            </div>
          </div>
        </Card>

        {/* 02 Speak: live waveform and a three-minute countdown */}
        <Card className="md:col-span-2">
          <Step n="02" title="Speak" sub="Explain it. No notes." />
          <div className="mt-6 rounded-xl bg-paper-tint p-4">
            <div className="flex items-end justify-between">
              <span className="flex items-center gap-1.5 text-[10px] tracking-[0.16em] uppercase text-whisper">
                <span
                  className={cn(
                    "h-1.5 w-1.5 rounded-full bg-red-500",
                    live && "animate-pulse",
                  )}
                />
                From memory
              </span>
              <span className="font-serif text-[22px] leading-none text-ink tabular-nums">
                {clock(speakLeft)}
              </span>
            </div>
            <div aria-hidden className="mt-4 flex h-8 items-center justify-between">
              {WAVE.map((h, i) => (
                <span
                  key={i}
                  className="bento-wave w-[2px] rounded-full bg-ink/80"
                  style={{
                    height: `${h}px`,
                    animationDuration: `${0.7 + ((i * 7) % 6) * 0.12}s`,
                    animationDelay: `${((i * 5) % 9) * -0.13}s`,
                  }}
                />
              ))}
            </div>
          </div>
        </Card>

        {/* 03 Feedback: bars fill when seen, then rescore every few seconds */}
        <Card className="md:col-span-2">
          <Step n="03" title="Feedback" sub="Plus a full transcript." />
          <div className="mt-6 space-y-3 rounded-xl bg-paper-tint p-4">
            {SCORE_LABELS.map((label, i) => {
              const value = seen ? scores[i] : 0;
              return (
                <div key={label}>
                  <div className="flex items-baseline justify-between text-[11px]">
                    <span className="text-ink-soft">{label}</span>
                    <span className="tabular-nums text-whisper">{value}</span>
                  </div>
                  <div className="mt-1 h-1.5 rounded-full bg-hairline">
                    <div
                      className="h-full rounded-full bg-premium transition-[width] duration-1000"
                      style={{
                        width: `${value}%`,
                        transitionDelay: `${i * 120}ms`,
                        transitionTimingFunction: "var(--transition-quiet)",
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        {/* Not your accent */}
        <Card className="md:col-span-2 flex flex-col justify-center text-center bg-paper-tint">
          <h3 className="font-serif text-[26px] leading-[1.15] text-ink">
            It checks comprehension,{" "}
            <ShineText className="italic text-premium">not your accent.</ShineText>
          </h3>
          <p className="mt-3 text-[13px] text-whisper">
            A thinking tool, not a public-speaking app.
          </p>
        </Card>
      </div>
    </section>
  );
};
