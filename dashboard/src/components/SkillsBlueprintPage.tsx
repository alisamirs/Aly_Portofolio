import { useEffect, useRef, useState } from "react";
import { ThemePicker } from "./ThemePicker";

type Skill = {
  id: string;
  name: string;
  category: string;
  overview: string;
  details: string;
};

type AmbientAudio = {
  context: AudioContext;
  master: GainNode;
  voices: OscillatorNode[];
  timer: number;
};

const skills: Skill[] = [
  {
    id: "banking-audit",
    name: "Banking & financial services audit",
    category: "Industry experience",
    overview: "Audit experience across banks, financial institutions, and other sectors.",
    details: "Worked on external audit engagements in banking and financial services, as well as retail and manufacturing.",
  },
  {
    id: "internal-controls",
    name: "Internal controls",
    category: "Audit & assurance",
    overview: "Evaluate internal control components and test controls in a banking environment.",
    details: "Understand control design, perform tests of controls, and document the work and evidence gathered.",
  },
  {
    id: "financial-statements",
    name: "Financial statement analysis",
    category: "Financial reporting",
    overview: "Perform analytical procedures and review financial statement disclosures.",
    details: "Check disclosures for compliance with Egyptian accounting standards, applicable laws, and regulatory requirements.",
  },
  {
    id: "audit-evidence",
    name: "Audit evidence & working papers",
    category: "Audit & assurance",
    overview: "Design tailored audit procedures and document conclusions with appropriate evidence.",
    details: "Consider the nature of the account and circumstances of the engagement when performing procedures and preparing working papers.",
  },
  {
    id: "audit-reporting",
    name: "Audit reporting & documentation",
    category: "Audit & assurance",
    overview: "Prepare engagement documentation and auditor reporting for review.",
    details: "Document audit work in accordance with regulatory requirements and International Standards on Auditing.",
  },
  {
    id: "audit-platforms",
    name: "Atlas audit platform",
    category: "Technology",
    overview: "Experience using the Forvis Mazars Atlas online audit platform.",
    details: "Use audit technology to support engagement workflows and document the audit process.",
  },
  {
    id: "excel-python",
    name: "Microsoft Office & Python in Excel",
    category: "Technology",
    overview: "Use Microsoft Office tools, including Python in Excel.",
    details: "Apply spreadsheet and office tools to support professional work and analysis.",
  },
  {
    id: "communication",
    name: "Communication & adaptability",
    category: "Professional skills",
    overview: "Communicate effectively and adapt while working with people from different cultures.",
    details: "Bring presentation, time-management, and collaboration skills to professional engagements.",
  },
];

const chords = [
  [146.83, 220, 293.66],
  [116.54, 174.61, 233.08],
  [87.31, 130.81, 174.61],
  [130.81, 196, 261.63],
];

export default function SkillsBlueprintPage() {
  const [selectedSkillId, setSelectedSkillId] = useState<string | null>(null);
  const [activeSkillId, setActiveSkillId] = useState<string | null>(null);
  const [activeProfileSlide, setActiveProfileSlide] = useState(0);
  const [soundOn, setSoundOn] = useState(false);
  const [soundError, setSoundError] = useState("");
  const audioRef = useRef<AmbientAudio | null>(null);
  const slideViewportRef = useRef<HTMLDivElement>(null);
  const activeIndex = Math.max(0, skills.findIndex((skill) => skill.id === activeSkillId));

  useEffect(() => {
    if (!selectedSkillId) return;
    const viewport = slideViewportRef.current;
    const initialSlide = viewport?.querySelector<HTMLElement>('[data-profile-slide="0"]');
    initialSlide?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [selectedSkillId]);

  useEffect(
    () => () => {
      const audio = audioRef.current;
      if (!audio) return;
      window.clearInterval(audio.timer);
      audio.voices.forEach((voice) => voice.stop());
      void audio.context.close();
    },
    [],
  );

  function openSkill(skillId: string) {
    setActiveSkillId(skillId);
    setActiveProfileSlide(0);
    if (selectedSkillId === skillId) {
      goToProfileSlide(0);
    } else {
      setSelectedSkillId(skillId);
    }
  }

  function goToProfileSlide(index: number) {
    const slide = slideViewportRef.current?.querySelector<HTMLElement>(
      `[data-profile-slide="${index}"]`,
    );
    slide?.scrollIntoView({ behavior: "smooth", block: "start" });
    setActiveProfileSlide(index);
  }

  async function toggleSoundtrack() {
    const audio = audioRef.current;
    if (audio) {
      window.clearInterval(audio.timer);
      audio.master.gain.setTargetAtTime(0, audio.context.currentTime, 0.15);
      audio.voices.forEach((voice) => voice.stop(audio.context.currentTime + 0.6));
      audioRef.current = null;
      setTimeout(() => void audio.context.close(), 700);
      setSoundOn(false);
      return;
    }

    let context: AudioContext | null = null;
    try {
      context = new AudioContext();
      await context.resume();
      const master = context.createGain();
      master.gain.setValueAtTime(0, context.currentTime);
      master.gain.linearRampToValueAtTime(0.45, context.currentTime + 2.5);
      master.connect(context.destination);

      const voices = chords[0].map((frequency, index) => {
        const oscillator = context!.createOscillator();
        const voiceGain = context!.createGain();
        oscillator.type = index === 1 ? "triangle" : "sine";
        oscillator.frequency.value = frequency;
        voiceGain.gain.value = [0.12, 0.08, 0.055][index];
        oscillator.connect(voiceGain);
        voiceGain.connect(master);
        oscillator.start();
        return oscillator;
      });

      let chordIndex = 0;
      const timer = window.setInterval(() => {
        chordIndex = (chordIndex + 1) % chords.length;
        voices.forEach((voice, index) => {
          voice.frequency.setTargetAtTime(
            chords[chordIndex][index],
            context!.currentTime,
            1.8,
          );
        });
      }, 7000);

      audioRef.current = { context, master, voices, timer };
      setSoundOn(true);
      setSoundError("");
    } catch (error) {
      if (context) void context.close();
      console.error("Could not start the blueprint soundtrack.", error);
      setSoundError("The soundtrack could not start. Check your browser's audio settings.");
    }
  }

  function updateActiveSlide(event: React.UIEvent<HTMLDivElement>) {
    const viewport = event.currentTarget;
    const slides = Array.from(viewport.querySelectorAll<HTMLElement>("[data-profile-slide]"));
    const nearest = slides.reduce<HTMLElement | null>((closest, slide) => {
      if (!closest) return slide;
      return Math.abs(slide.offsetTop - viewport.scrollTop) <
        Math.abs(closest.offsetTop - viewport.scrollTop)
        ? slide
        : closest;
    }, null);
    const slideIndex = Number(nearest?.dataset.profileSlide);
    if (Number.isInteger(slideIndex)) setActiveProfileSlide(slideIndex);
  }

  const selectedSkill = skills.find((skill) => skill.id === selectedSkillId);
  const nextProfile = skills[activeIndex + 1];

  return (
    <main className="relative h-screen overflow-hidden bg-root text-text-primary">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_70%_38%,var(--glow-accent),transparent_52%),radial-gradient(ellipse_at_12%_85%,var(--color-accent-overlay-bg),transparent_42%)]"
      />
      <header className="absolute inset-x-0 top-0 z-30 flex h-20 items-center justify-between border-b border-border-subtle bg-root/80 px-5 backdrop-blur-xl sm:px-10">
        <div className="flex min-w-0 items-center gap-4">
          {selectedSkill ? (
            <button
              type="button"
              onClick={() => setSelectedSkillId(null)}
              className="rounded-full border border-border-medium px-4 py-2 text-xs uppercase tracking-[0.16em] text-text-secondary transition hover:border-accent/50 hover:text-accent"
            >
              ← Blueprint
            </button>
          ) : (
            <a
              href={import.meta.env.BASE_URL}
              className="rounded-full border border-border-medium px-4 py-2 text-xs uppercase tracking-[0.16em] text-text-secondary transition hover:border-accent/50 hover:text-accent"
            >
              ← Portfolio
            </a>
          )}
          <div className="hidden min-w-0 sm:block">
            <p className="truncate text-[10px] uppercase tracking-[0.3em] text-accent/70">Professional archive</p>
            <p className="truncate text-sm tracking-wide text-text-primary">Blueprint / Skills</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          {selectedSkill && skills.length > 0 && (
            <span className="hidden font-mono text-xs tracking-[0.2em] text-text-muted sm:inline">
              {String(activeIndex + 1).padStart(2, "0")} / {String(skills.length).padStart(2, "0")}
              <span className="mx-2 text-accent/50">·</span>
              SLIDE {String(activeProfileSlide + 1).padStart(2, "0")} / 02
            </span>
          )}
          <ThemePicker />
          <button
            type="button"
            aria-pressed={soundOn}
            aria-label={soundOn ? "Turn soundtrack off" : "Turn soundtrack on"}
            title={soundOn ? "Turn soundtrack off" : "Turn soundtrack on"}
            onClick={toggleSoundtrack}
            className={`flex h-10 w-10 items-center justify-center rounded-full border transition ${
              soundOn
                ? "border-accent/50 bg-accent/10 text-accent"
                : "border-border-medium text-text-secondary hover:border-accent/40 hover:text-accent"
            }`}
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
              <path d="M11 5 6 9H3v6h3l5 4V5Z" />
              {soundOn ? (
                <>
                  <path d="M15.5 8.5a5 5 0 0 1 0 7" />
                  <path d="M19 5a10 10 0 0 1 0 14" />
                </>
              ) : (
                <path d="m16 9 5 6m0-6-5 6" />
              )}
            </svg>
          </button>
        </div>
      </header>

      {soundError && (
        <p className="absolute right-5 top-24 z-30 max-w-sm rounded-lg border border-diff-changed/30 bg-elevated/95 px-4 py-3 text-sm text-diff-changed" role="status">
          {soundError}
        </p>
      )}

      {selectedSkill ? (
        <div
          ref={slideViewportRef}
          onScroll={updateActiveSlide}
          className="relative z-10 h-full snap-y snap-mandatory overflow-y-auto scroll-smooth pt-20"
          aria-label={`${selectedSkill.name} profile slides`}
        >
          {[0, 1].map((slideIndex) => (
            <section
              key={`${selectedSkill.id}-${slideIndex}`}
              data-profile-slide={slideIndex}
              className="relative flex min-h-[calc(100vh-5rem)] snap-start items-center px-6 py-12 sm:px-14 lg:px-24"
            >
              <div aria-hidden="true" className="absolute right-[12%] top-1/2 hidden h-[min(56vh,30rem)] w-[min(56vh,30rem)] -translate-y-1/2 rounded-full border border-accent/10 lg:block">
                <div className="absolute inset-[12%] rounded-full border border-accent/10" />
                <div className="absolute inset-[26%] rounded-full border border-accent/10" />
                <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-accent/10 to-transparent" />
                <div className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-gradient-to-r from-transparent via-accent/10 to-transparent" />
                <span className="absolute left-[16%] top-[24%] h-2 w-2 rounded-full bg-accent shadow-[0_0_22px_var(--glow-accent-strong)]" />
              </div>
              <div className="relative z-10 mx-auto w-full max-w-5xl">
                <p className="font-mono text-xs tracking-[0.3em] text-accent/70">
                  SKILL PROFILE / {String(activeIndex + 1).padStart(2, "0")}
                  <span className="mx-2 text-accent/50">·</span>
                  SLIDE {String(slideIndex + 1).padStart(2, "0")} / 02
                </p>
                <p className="mt-7 text-xs font-medium uppercase tracking-[0.24em] text-text-muted">{selectedSkill.category}</p>
                {slideIndex === 0 ? (
                  <>
                    <h1 className="mt-4 max-w-3xl font-heading text-4xl leading-tight text-text-primary sm:text-6xl lg:text-7xl">
                      {selectedSkill.name}
                    </h1>
                    <p className="mt-8 max-w-2xl text-lg leading-8 text-text-secondary sm:text-xl">
                      {selectedSkill.overview}
                    </p>
                    <div className="mt-8 h-px w-24 bg-accent/60" />
                    <button
                      type="button"
                      onClick={() => goToProfileSlide(1)}
                      className="mt-12 rounded-full border border-accent/35 bg-accent/5 px-5 py-3 text-xs uppercase tracking-[0.16em] text-accent transition hover:border-accent/65 hover:bg-accent/10"
                    >
                      Continue profile ↓
                    </button>
                  </>
                ) : (
                  <>
                    <p className="mt-4 font-mono text-xs uppercase tracking-[0.22em] text-accent/70">In practice</p>
                    <h1 className="mt-3 max-w-3xl font-heading text-4xl leading-tight text-text-primary sm:text-6xl">
                      {selectedSkill.name}
                    </h1>
                    <div className="mt-8 h-px w-24 bg-accent/60" />
                    {selectedSkill.details.split("\n").filter(Boolean).map((detail, detailIndex) => (
                      <p key={`${selectedSkill.id}-${detailIndex}`} className="mt-6 max-w-2xl whitespace-pre-wrap text-sm leading-7 text-text-secondary sm:text-base">
                        {detail}
                      </p>
                    ))}
                    <div className="mt-12 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => goToProfileSlide(0)}
                        className="rounded-full border border-border-medium px-5 py-3 text-xs uppercase tracking-[0.16em] text-text-secondary transition hover:border-accent/50 hover:text-accent"
                      >
                        ↑ Previous slide
                      </button>
                      {nextProfile ? (
                        <button
                          type="button"
                          onClick={() => openSkill(nextProfile.id)}
                          className="rounded-full border border-accent/35 bg-accent/5 px-5 py-3 text-xs uppercase tracking-[0.16em] text-accent transition hover:border-accent/65 hover:bg-accent/10"
                        >
                          Next profile: {nextProfile.name} ↓
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setSelectedSkillId(null)}
                          className="rounded-full border border-accent/35 bg-accent/5 px-5 py-3 text-xs uppercase tracking-[0.16em] text-accent transition hover:border-accent/65 hover:bg-accent/10"
                        >
                          Back to Blueprint
                        </button>
                      )}
                    </div>
                    <p className="mt-7 text-[10px] uppercase tracking-[0.22em] text-text-muted">
                      End of profile
                    </p>
                  </>
                )}
              </div>
            </section>
          ))}
        </div>
      ) : (
        <div className="relative z-10 h-full overflow-y-auto pt-20">
          <div className="mx-auto max-w-6xl px-5 py-14 sm:px-10 sm:py-20">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div className="max-w-2xl">
                <p className="font-mono text-xs tracking-[0.3em] text-accent/70">FIELD NOTES / 01</p>

                <h1 className="mt-5 font-heading text-5xl leading-tight text-text-primary sm:text-7xl">Blueprint</h1>
                <p className="mt-5 max-w-xl text-base leading-7 text-text-secondary sm:text-lg">
                  A living record of the skills, tools, and experience that shape my work. Open a profile to explore it.
                </p>
              </div>
            </div>

            <section className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" aria-label="Skills">
              {skills.map((skill, index) => (
                  <article key={skill.id} className="group relative flex min-h-64 flex-col overflow-hidden rounded-2xl border border-border-subtle bg-surface/60 p-6 transition duration-300 hover:-translate-y-1 hover:border-accent/40 hover:bg-accent/[0.06]">
                    <span className="font-mono text-[10px] tracking-[0.24em] text-accent/65">PROFILE / {String(index + 1).padStart(2, "0")}</span>
                    <p className="mt-7 text-[10px] uppercase tracking-[0.2em] text-text-muted">{skill.category}</p>
                    <h2 className="mt-3 font-heading text-2xl leading-snug text-text-primary">{skill.name}</h2>
                    <p className="mt-3 flex-1 text-sm leading-6 text-text-secondary">{skill.overview}</p>
                  <div className="mt-6 flex items-center justify-between gap-3">
                      <button type="button" onClick={() => openSkill(skill.id)} className="text-xs font-semibold uppercase tracking-[0.17em] text-accent transition hover:text-accent-bright">
                      Open profile <span aria-hidden="true">↗</span>
                    </button>
                  </div>
                </article>
              ))}
            </section>
            {skills.length === 0 && (
              <p className="mt-12 rounded-2xl border border-dashed border-border-medium p-10 text-center text-sm text-text-secondary">
                No skills have been added to the repository list yet.
              </p>
            )}
            <p className="mt-10 border-t border-border-subtle pt-5 text-xs text-text-muted">
              Skills are maintained in the portfolio repository.
            </p>
          </div>
        </div>
      )}

      {selectedSkill && skills.length > 1 && (
        <nav aria-label="Skill slide navigation" className="absolute bottom-6 right-4 z-20 flex flex-col gap-2 sm:right-8">
          {skills.map((skill, index) => (
            <button
              key={skill.id}
              type="button"
              aria-label={`Go to skill ${index + 1}: ${skill.name}`}
              aria-current={activeSkillId === skill.id ? "step" : undefined}
              onClick={() => openSkill(skill.id)}
              className={`h-2 rounded-full transition-all ${activeSkillId === skill.id ? "w-7 bg-accent" : "w-2 bg-text-muted/50 hover:bg-accent/60"}`}
            />
          ))}
        </nav>
      )}
    </main>
  );
}
