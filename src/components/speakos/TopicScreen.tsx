import { useState } from "react";
import { AnimatedShinyText } from "@/components/magicui/animated-shiny-text";
import { cn } from "@/lib/utils";
import { ShineText } from "@/components/speakos/ShineText";
import { useTopics } from "@/hooks/use-content";
import type { SubtopicSelection, TopicWithSubtopics } from "@/types/speakos";
import { HowItWorks } from "./HowItWorks";
import { SiteFooter } from "./SiteFooter";

const FAQS = [
  {
    q: "Why this tool?",
    a: "Because you read 100 articles a week and can\u2019t explain a single one of them. We mistake recognizing information for actually understanding it. If you\u2019ve ever felt like you lack depth in your favorite topics, this is the cure.",
  },
  {
    q: "Is this a public speaking app?",
    a: "No. This is a thinking app. Public speaking apps care about your hand gestures and filler words. We care about whether your brain actually holds original, structured thoughts.",
  },
  {
    q: "How does the AI judge me?",
    a: "It doesn\u2019t care about your accent or if you stuttered once. It listens for structure, depth of understanding, and originality. Did you just memorize the article, or did you actually synthesize the ideas?",
  },
  {
    q: "Why only 3 minutes?",
    a: "Constraints breed clarity. If you can\u2019t explain a concept in 3 minutes, you don\u2019t understand it well enough. We force you to get to the point.",
  },
];

const AUDIENCES = [
  {
    who: "Founders",
    why: "You know your market cold, then freeze when an investor asks you to explain it in a minute. Practise turning what you know into a pitch that holds together.",
  },
  {
    who: "Students",
    why: "Reading the chapter isn\u2019t the same as being able to defend it. Find out whether you can explain the idea before the viva, the seminar or the exam does.",
  },
  {
    who: "Interview candidates",
    why: "\u201CWalk me through it\u201D is where prepared answers fall apart. Build the habit of structuring your thinking out loud, under a clock.",
  },
  {
    who: "Curious readers",
    why: "A brain full of bookmarks and a mouth full of \u201Cumm\u201D. If you read a lot but struggle to explain what any of it actually said, start here.",
  },
];

const FaqItem = ({ q, a }: { q: string; a: string }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className="py-5">
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center justify-between text-left group"
        aria-expanded={open}
      >
        <span className="text-[15px] text-ink-soft group-hover:text-ink transition-colors duration-300">
          {q}
        </span>
        <span
          className="text-whisper text-[18px] leading-none transition-all duration-500 ml-4 group-hover:text-premium"
          style={{
            transform: open ? "rotate(45deg)" : "rotate(0deg)",
            color: open ? "hsl(var(--premium))" : undefined,
            transitionTimingFunction: "var(--transition-quiet)",
          }}
        >
          +
        </span>
      </button>
      <div
        className="grid transition-all duration-500"
        style={{
          gridTemplateRows: open ? "1fr" : "0fr",
          transitionTimingFunction: "var(--transition-quiet)",
        }}
      >
        <div className="overflow-hidden">
          <p className="pt-3 text-[14px] text-whisper leading-relaxed max-w-xl">
            {a}
          </p>
        </div>
      </div>
    </div>
  );
};

export const TopicScreen = ({
  onSelect,
}: {
  onSelect: (s: SubtopicSelection) => void;
}) => {
  const { data: topics } = useTopics();
  const [active, setActive] = useState<TopicWithSubtopics | null>(null);

  const scrollToId = (id: string) => {
    document
      .getElementById(id)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  const pickTopic = (t: TopicWithSubtopics) => {
    setActive(t);
    scrollToId("subjects");
  };

  return (
    <>
    <main className="min-h-screen px-6 pt-20 pb-24 fade-in relative">
      <nav className="fixed inset-x-0 top-0 z-40 border-b border-hairline bg-paper/85 backdrop-blur-md">
        <div className="max-w-5xl mx-auto px-6 h-14 flex items-center justify-between">
          <button
            onClick={scrollToTop}
            className="font-serif text-[19px] tracking-tight text-ink transition-colors duration-300 hover:text-premium"
          >
            Comprehendly
          </button>
          <div className="flex items-center gap-5 sm:gap-7">
            <button
              onClick={() => scrollToId("how-it-works")}
              className="text-[14px] text-ink-soft transition-colors duration-300 hover:text-ink"
            >
              How it works
            </button>
            <button
              onClick={() => scrollToId("who")}
              className="text-[14px] text-ink-soft transition-colors duration-300 hover:text-ink"
            >
              Who it&rsquo;s for
            </button>
            <button
              onClick={() => scrollToId("about")}
              className="text-[14px] text-ink-soft transition-colors duration-300 hover:text-ink"
            >
              About
            </button>
            <button
              onClick={() => scrollToId("questions")}
              className="text-[14px] text-ink-soft transition-colors duration-300 hover:text-ink"
            >
              Questions
            </button>
          </div>
        </div>
      </nav>

      <div className="w-full max-w-3xl mx-auto text-center">
        <div className="mb-10 flex justify-center fade-up">
          <div
            className={cn(
              "group rounded-full border border-black/5 bg-neutral-100 text-base text-white transition-all ease-in hover:cursor-pointer hover:bg-neutral-200 dark:border-white/5 dark:bg-neutral-900 dark:hover:bg-neutral-800",
            )}
          >
            <AnimatedShinyText className="inline-flex items-center justify-center px-4 py-1 transition ease-out hover:text-neutral-600 hover:duration-300 hover:dark:text-neutral-400">
              <span className="text-[13px] tracking-[0.22em] uppercase">
                Comprehendly
              </span>
            </AnimatedShinyText>
          </div>
        </div>

        <h1
          className="font-serif text-[40px] sm:text-[52px] leading-[1.15] text-ink fade-up"
          style={{ animationDelay: "80ms" }}
        >
          You know the topic.
          <br className="hidden sm:block" />{" "}
          <span className="text-premium">Can you articulate it?</span>
        </h1>

        <div
          className="w-12 h-1 bg-premium/60 mx-auto mt-8 rounded-full fade-up"
          style={{ animationDelay: "130ms" }}
        />

        <p
          className="mt-12 max-w-xl mx-auto text-[15px] leading-[1.8] text-whisper fade-up"
          style={{ animationDelay: "180ms" }}
        >
          Anyone can talk. Turning what you know into clear, structured
          thought out loud is a different skill. Read a topic for{" "}
          <span className="text-premium font-medium">3 minutes</span>, explain
          it for{" "}
          <span className="text-premium font-medium">3 minutes</span>, and see
          exactly where your{" "}
          <span className="text-ink">understanding</span> holds and where it
          thins out.
        </p>

        <p
          className="mt-8 text-[14px] text-ink font-medium tracking-wide fade-up"
          style={{ animationDelay: "220ms" }}
        >
          Pick a subject to start:
        </p>

        {/* Subject boxes: one expands in place to show its questions */}
        <div
          id="subjects"
          className="mt-10 grid grid-flow-row-dense grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 text-left fade-up relative z-10 scroll-mt-40"
          style={{ animationDelay: "260ms" }}
        >
          {(topics ?? []).map((c) => {
            const isActive = active?.id === c.id;

            if (isActive) {
              return (
                <div
                  key={c.id}
                  className="col-span-full rounded-2xl border border-premium/50 bg-paper p-5 sm:p-6 shadow-md fade-blur-in"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-serif text-[22px] text-ink">{c.name}</h3>
                      {c.description && (
                        <p className="mt-1 font-serif italic text-[15px] text-ink-soft leading-relaxed">
                          {c.description}
                        </p>
                      )}
                    </div>
                    <button
                      onClick={() => setActive(null)}
                      aria-label={`Close ${c.name}`}
                      className="shrink-0 rounded-full px-2 text-[20px] leading-none text-whisper transition-colors duration-300 hover:text-premium"
                    >
                      &times;
                    </button>
                  </div>
                  <p className="mt-5 text-[12px] tracking-[0.16em] uppercase text-whisper">
                    Pick a question
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {c.subtopics.map((s, j) => (
                      <button
                        key={s.id}
                        onClick={() =>
                          onSelect({
                            topicName: c.name,
                            subtopicId: s.id,
                            subtopicName: s.name,
                          })
                        }
                        className="inline-flex items-center rounded-full border border-ink/15 bg-paper px-4 py-2 text-[13px] text-ink shadow-sm transition-all duration-300 hover:border-premium hover:text-premium hover:-translate-y-px fade-up"
                        style={{
                          animationDelay: `${j * 40}ms`,
                          transitionTimingFunction: "var(--transition-quiet)",
                        }}
                      >
                        {s.name}
                      </button>
                    ))}
                  </div>
                </div>
              );
            }

            return (
              <button
                key={c.id}
                onClick={() => setActive(c)}
                aria-expanded={false}
                className="group flex min-h-[88px] flex-col justify-between rounded-2xl border border-hairline bg-paper p-4 text-left transition-all duration-300 hover:-translate-y-px hover:border-premium/50 hover:shadow-sm"
                style={{ transitionTimingFunction: "var(--transition-quiet)" }}
              >
                <span className="font-serif text-[18px] leading-tight text-ink group-hover:text-premium transition-colors duration-300">
                  {c.name}
                </span>
                <span className="mt-3 text-[12px] text-whisper">
                  {c.subtopics.length}{" "}
                  {c.subtopics.length === 1 ? "question" : "questions"}
                </span>
              </button>
            );
          })}

          {/* Bring your own topic, not built yet */}
          <div
            aria-disabled="true"
            className="flex min-h-[88px] flex-col justify-between rounded-2xl border border-dashed border-ink/20 bg-paper-tint p-4"
          >
            <span className="font-serif text-[18px] leading-tight text-ink-soft">
              Bring your own topic
            </span>
            <span className="mt-3 inline-flex w-fit items-center rounded-full bg-premium/15 px-2.5 py-0.5 text-[11px] font-medium tracking-wide text-premium">
              Coming soon
            </span>
          </div>
        </div>

        <p
          className="mt-16 text-[14px] italic fade-up"
          style={{ animationDelay: "500ms" }}
        >
          <ShineText>
            <span className="text-premium">Clarity</span>{" "}
            <span className="text-whisper">comes from</span>{" "}
            <span className="text-premium">articulation</span>.
          </ShineText>
        </p>

      </div>

      <div className="w-full max-w-5xl mx-auto">
        <HowItWorks />
      </div>

      <div className="w-full max-w-3xl mx-auto text-center">
        {/* Who it's for */}
        <section
          id="who"
          className="mt-24 max-w-3xl mx-auto scroll-mt-24 fade-up"
          style={{ animationDelay: "580ms" }}
        >
          <p className="text-[12px] tracking-[0.22em] uppercase text-premium mb-5 text-center font-medium">
            Who it&rsquo;s for
          </p>
          <h2 className="font-serif text-[28px] sm:text-[32px] leading-tight text-ink text-center">
            For people who know things
            <br className="hidden sm:block" />{" "}
            <span className="text-premium">and want to say them well.</span>
          </h2>
          <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-hairline bg-hairline sm:grid-cols-2 text-left">
            {AUDIENCES.map((a) => (
              <div key={a.who} className="bg-paper p-7">
                <h3 className="font-serif text-[20px] text-ink">{a.who}</h3>
                <p className="mt-3 text-[14px] leading-[1.75] text-whisper">
                  {a.why}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* About — why this exists */}
        <section
          id="about"
          className="mt-24 max-w-xl mx-auto text-left scroll-mt-24 fade-up"
          style={{ animationDelay: "600ms" }}
        >
          <p className="text-[12px] tracking-[0.22em] uppercase text-premium mb-5 text-center font-medium">
            About
          </p>
          <h2 className="font-serif text-[28px] sm:text-[32px] leading-tight text-ink text-center mb-8">
            Why this exists
          </h2>
          <div className="space-y-5 text-[16px] leading-[1.8] text-ink-soft">
            <p>
              I kept doing the same thing. I&rsquo;d read a long essay, highlight
              a paragraph, and close the tab feeling like I understood it. Then
              someone would ask what the argument actually was, and I&rsquo;d
              stall &mdash; I had the title, not the idea.
            </p>
            <p>
              Recognizing something is not the same as understanding it. Public
              speaking apps wanted better delivery. Flashcards wanted the right
              answer. Read-later apps just grew the pile. None of that was the
              problem: I could recognize an idea and still not hold it for three
              minutes in my own words.
            </p>
            <p>
              So I built a way to check. Read once. Close it. Speak. See where
              the thinking is thin. That&rsquo;s the whole tool.
            </p>
          </div>
        </section>

        <section
          id="questions"
          className="mt-24 max-w-xl mx-auto text-left scroll-mt-24 fade-up"
          style={{ animationDelay: "650ms" }}
        >
          <p className="text-[12px] tracking-[0.22em] uppercase text-premium mb-4 text-center font-medium">
            Questions
          </p>
          <div className="divide-y divide-hairline">
            {FAQS.map((f) => (
              <FaqItem key={f.q} {...f} />
            ))}
          </div>
        </section>

      </div>
    </main>

    <SiteFooter
      topics={topics ?? []}
      onStart={scrollToTop}
      onScrollTo={scrollToId}
      onPickTopic={pickTopic}
    />
    </>
  );
};
