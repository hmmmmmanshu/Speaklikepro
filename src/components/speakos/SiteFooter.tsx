import type { TopicWithSubtopics } from "@/types/speakos";
import { ShineText } from "./ShineText";

type FooterLink = { label: string; onClick: () => void };

const FooterColumn = ({
  title,
  links,
}: {
  title: string;
  links: FooterLink[];
}) => (
  <div>
    <p className="text-[13px] text-white/45 mb-4">{title}</p>
    <ul className="space-y-3">
      {links.map((l) => (
        <li key={l.label}>
          <button
            onClick={l.onClick}
            className="text-[14px] font-medium text-white/90 transition-colors duration-300 hover:text-[#FFDE5C]"
          >
            {l.label}
          </button>
        </li>
      ))}
    </ul>
  </div>
);

export const SiteFooter = ({
  topics,
  onStart,
  onScrollTo,
  onPickTopic,
}: {
  topics: TopicWithSubtopics[];
  onStart: () => void;
  onScrollTo: (id: string) => void;
  onPickTopic: (topic: TopicWithSubtopics) => void;
}) => {
  const year = new Date().getFullYear();
  const subjects = topics.slice(0, 8).map((t) => ({
    label: t.name,
    onClick: () => onPickTopic(t),
  }));
  const half = Math.ceil(subjects.length / 2);

  return (
    <>
      {/* Closing call to action */}
      <section className="px-6 pt-8 pb-24 text-center">
        <h2 className="font-serif text-[36px] sm:text-[52px] leading-[1.1] tracking-tight text-ink">
          See what you <span className="text-premium">really understand.</span>
        </h2>
        <button onClick={onStart} className="btn-quiet mt-8">
          Start a session&nbsp;&rarr;
        </button>
      </section>

      <footer className="relative overflow-hidden rounded-t-[32px] sm:rounded-t-[48px] bg-ink text-white">
        {/* Soft glow, top right */}
        <div
          aria-hidden
          className="pointer-events-none absolute -top-40 -right-40 h-[480px] w-[480px] rounded-full opacity-[0.14] blur-3xl"
          style={{ background: "#FFDE5C" }}
        />

        <div className="relative max-w-6xl mx-auto px-6 sm:px-10 pt-14 sm:pt-16">
          <div className="grid gap-12 md:grid-cols-[1.3fr_2fr]">
            {/* Brand */}
            <div>
              <button
                onClick={onStart}
                className="flex items-center gap-3 text-left"
              >
                <img
                  src="/android-chrome-192x192.png"
                  alt=""
                  className="h-9 w-9"
                />
                <span className="font-serif text-[24px] tracking-tight">
                  Comprehendly
                </span>
              </button>
              <p className="mt-4 text-[14px] leading-relaxed text-white/70">
                Read for 3 minutes. Speak for 3.
                <br />
                Find out what you actually understand.
              </p>
            </div>

            {/* Link columns */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-10">
              <FooterColumn
                title="Product"
                links={[
                  { label: "Start a session", onClick: onStart },
                  { label: "How it works", onClick: () => onScrollTo("how-it-works") },
                ]}
              />
              <FooterColumn
                title="Comprehendly"
                links={[
                  { label: "Who it\u2019s for", onClick: () => onScrollTo("who") },
                  { label: "About", onClick: () => onScrollTo("about") },
                  { label: "Questions", onClick: () => onScrollTo("questions") },
                ]}
              />
              <FooterColumn title="Subjects" links={subjects.slice(0, half)} />
              <FooterColumn
                title={"\u00a0"}
                links={subjects.slice(half)}
              />
            </div>
          </div>

        </div>

        {/* Oversized slogan — spans the full footer width */}
        <p
          aria-hidden
          className="relative mt-16 sm:mt-20 select-none whitespace-nowrap text-center font-serif leading-[0.9] tracking-tight text-white/[0.09] text-[8.8vw]"
        >
          <ShineText tone="light">Know it. Articulate it.</ShineText>
        </p>

        <div className="relative max-w-6xl mx-auto px-6 sm:px-10">
          <div className="mt-8 sm:mt-10 flex flex-col-reverse gap-4 border-t border-white/10 py-6 text-[13px] text-white/60 sm:flex-row sm:items-center sm:justify-between">
            <p>&copy; {year} Comprehendly. All rights reserved.</p>
            <button
              onClick={onStart}
              className="self-start transition-colors duration-300 hover:text-white sm:self-auto"
            >
              Back to top&nbsp;&uarr;
            </button>
          </div>
        </div>
      </footer>
    </>
  );
};
