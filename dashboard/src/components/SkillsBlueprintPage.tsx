import { useEffect, useRef, useState } from "react";

type Skill = {
  id: string;
  name: string;
  category: string;
  overview: string;
  details: string;
};

type SkillDraft = Omit<Skill, "id">;

type SkillState = {
  skills: Skill[];
  notice: string;
};

type AmbientAudio = {
  context: AudioContext;
  master: GainNode;
  voices: OscillatorNode[];
  timer: number;
};

const STORAGE_KEY = "portfolio-blueprint-skills-v1";

const starterSkills: Skill[] = [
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

const emptyDraft: SkillDraft = {
  name: "",
  category: "",
  overview: "",
  details: "",
};

const chords = [
  [146.83, 220, 293.66],
  [116.54, 174.61, 233.08],
  [87.31, 130.81, 174.61],
  [130.81, 196, 261.63],
];

function isSkill(value: unknown): value is Skill {
  if (typeof value !== "object" || value === null) return false;
  const skill = value as Record<string, unknown>;
  return (
    typeof skill.id === "string" &&
    typeof skill.name === "string" &&
    typeof skill.category === "string" &&
    typeof skill.overview === "string" &&
    typeof skill.details === "string"
  );
}

function loadSkills(): SkillState {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === null) return { skills: starterSkills, notice: "" };

    const parsed: unknown = JSON.parse(saved);
    if (Array.isArray(parsed) && parsed.every(isSkill)) {
      return { skills: parsed, notice: "" };
    }

    return {
      skills: starterSkills,
      notice: "Saved skills could not be read. The starter list is shown instead.",
    };
  } catch (error) {
    console.error("Could not load saved blueprint skills.", error);
    return {
      skills: starterSkills,
      notice: "Saved skills could not be loaded. The starter list is shown instead.",
    };
  }
}

function makeSkillId() {
  return typeof crypto.randomUUID === "function"
    ? crypto.randomUUID()
    : `skill-${Date.now()}`;
}

export default function SkillsBlueprintPage() {
  const [skillState, setSkillState] = useState(loadSkills);
  const [status, setStatus] = useState(skillState.notice);
  const [selectedSkillId, setSelectedSkillId] = useState<string | null>(null);
  const [activeSkillId, setActiveSkillId] = useState<string | null>(null);
  const [editingSkillId, setEditingSkillId] = useState<string | null>(null);
  const [isAddingSkill, setIsAddingSkill] = useState(false);
  const [draft, setDraft] = useState<SkillDraft>(emptyDraft);
  const [soundOn, setSoundOn] = useState(false);
  const [soundError, setSoundError] = useState("");
  const audioRef = useRef<AmbientAudio | null>(null);
  const slideViewportRef = useRef<HTMLDivElement>(null);
  const skills = skillState.skills;
  const activeIndex = Math.max(0, skills.findIndex((skill) => skill.id === activeSkillId));

  useEffect(() => {
    if (!selectedSkillId) return;
    const viewport = slideViewportRef.current;
    const initialSlide = viewport
      ? Array.from(viewport.querySelectorAll<HTMLElement>("[data-skill-slide]")).find(
          (slide) => slide.dataset.skillSlide === selectedSkillId,
        )
      : undefined;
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

  function persistSkills(nextSkills: Skill[]) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(nextSkills));
      setSkillState({ skills: nextSkills, notice: "" });
      setStatus("Changes saved in this browser.");
    } catch (error) {
      console.error("Could not save blueprint skills.", error);
      setStatus("Changes could not be saved. Check this browser's storage settings.");
    }
  }

  function openEditor(skill?: Skill) {
    setEditingSkillId(skill?.id ?? null);
    setIsAddingSkill(!skill);
    setDraft(skill ? { name: skill.name, category: skill.category, overview: skill.overview, details: skill.details } : emptyDraft);
    setStatus("");
  }

  function saveSkill(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const normalizedDraft = {
      name: draft.name.trim(),
      category: draft.category.trim(),
      overview: draft.overview.trim(),
      details: draft.details.trim(),
    };

    if (!normalizedDraft.name || !normalizedDraft.category || !normalizedDraft.overview) {
      setStatus("Add a name, category, and overview before saving.");
      return;
    }

    const nextSkills = editingSkillId
      ? skills.map((skill) =>
          skill.id === editingSkillId ? { ...skill, ...normalizedDraft } : skill,
        )
      : [...skills, { id: makeSkillId(), ...normalizedDraft }];

    persistSkills(nextSkills);
    setEditingSkillId(null);
    setIsAddingSkill(false);
    setDraft(emptyDraft);
  }

  function deleteSkill(skill: Skill) {
    if (!window.confirm(`Delete "${skill.name}" from your blueprint?`)) return;
    persistSkills(skills.filter((item) => item.id !== skill.id));
  }

  function openSkill(skillId: string) {
    setActiveSkillId(skillId);
    setSelectedSkillId(skillId);
    setStatus("");
  }

  function goToSlide(index: number) {
    const skill = skills[index];
    if (!skill) return;
    const slide = Array.from(
      slideViewportRef.current?.querySelectorAll<HTMLElement>("[data-skill-slide]") ?? [],
    ).find((item) => item.dataset.skillSlide === skill.id);
    slide?.scrollIntoView({ behavior: "smooth", block: "start" });
    setActiveSkillId(skill.id);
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
    const slides = Array.from(viewport.querySelectorAll<HTMLElement>("[data-skill-slide]"));
    const nearest = slides.reduce<HTMLElement | null>((closest, slide) => {
      if (!closest) return slide;
      return Math.abs(slide.offsetTop - viewport.scrollTop) <
        Math.abs(closest.offsetTop - viewport.scrollTop)
        ? slide
        : closest;
    }, null);
    if (nearest?.dataset.skillSlide) setActiveSkillId(nearest.dataset.skillSlide);
  }

  const selectedSkill = skills.find((skill) => skill.id === selectedSkillId);
  const editingSkill = skills.find((skill) => skill.id === editingSkillId);
  const isEditorOpen = isAddingSkill || Boolean(editingSkill);

  return (
    <main className="relative h-screen overflow-hidden bg-[#070b13] text-[#e8edf5]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_70%_38%,rgba(39,91,130,0.25),transparent_52%),radial-gradient(ellipse_at_12%_85%,rgba(26,57,82,0.2),transparent_42%)]"
      />
      <header className="absolute inset-x-0 top-0 z-30 flex h-20 items-center justify-between border-b border-white/10 bg-[#070b13]/80 px-5 backdrop-blur-xl sm:px-10">
        <div className="flex min-w-0 items-center gap-4">
          {selectedSkill ? (
            <button
              type="button"
              onClick={() => setSelectedSkillId(null)}
              className="rounded-full border border-white/15 px-4 py-2 text-xs uppercase tracking-[0.16em] text-white/70 transition hover:border-cyan-200/50 hover:text-cyan-100"
            >
              ← Blueprint
            </button>
          ) : (
            <a
              href={import.meta.env.BASE_URL}
              className="rounded-full border border-white/15 px-4 py-2 text-xs uppercase tracking-[0.16em] text-white/70 transition hover:border-cyan-200/50 hover:text-cyan-100"
            >
              ← Portfolio
            </a>
          )}
          <div className="hidden min-w-0 sm:block">
            <p className="truncate text-[10px] uppercase tracking-[0.3em] text-cyan-200/70">Professional archive</p>
            <p className="truncate text-sm tracking-wide text-white/90">Blueprint / Skills</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          {selectedSkill && skills.length > 0 && (
            <span className="hidden font-mono text-xs tracking-[0.2em] text-white/50 sm:inline">
              {String(activeIndex + 1).padStart(2, "0")} / {String(skills.length).padStart(2, "0")}
            </span>
          )}
          <button
            type="button"
            aria-pressed={soundOn}
            onClick={toggleSoundtrack}
            className={`rounded-full border px-4 py-2 text-xs uppercase tracking-[0.14em] transition ${
              soundOn
                ? "border-cyan-200/50 bg-cyan-200/10 text-cyan-100"
                : "border-white/15 text-white/65 hover:border-white/35 hover:text-white"
            }`}
          >
            {soundOn ? "Soundtrack on" : "Soundtrack off"}
          </button>
        </div>
      </header>

      {soundError && (
        <p className="absolute right-5 top-24 z-30 max-w-sm rounded-lg border border-rose-200/20 bg-[#070b13]/90 px-4 py-3 text-sm text-rose-100" role="status">
          {soundError}
        </p>
      )}

      {selectedSkill ? (
        <div
          ref={slideViewportRef}
          onScroll={updateActiveSlide}
          className="relative z-10 h-full snap-y snap-mandatory overflow-y-auto scroll-smooth pt-20"
          aria-label="Skills slides"
        >
          {skills.map((skill, index) => (
            <section
              key={skill.id}
              id={`skill-slide-${skill.id}`}
              data-skill-slide={skill.id}
              className="relative flex min-h-[calc(100vh-5rem)] snap-start items-center px-6 py-12 sm:px-14 lg:px-24"
            >
              <div aria-hidden="true" className="absolute right-[12%] top-1/2 hidden h-[min(56vh,30rem)] w-[min(56vh,30rem)] -translate-y-1/2 rounded-full border border-cyan-100/10 lg:block">
                <div className="absolute inset-[12%] rounded-full border border-cyan-100/10" />
                <div className="absolute inset-[26%] rounded-full border border-cyan-100/10" />
                <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-cyan-100/10 to-transparent" />
                <div className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-gradient-to-r from-transparent via-cyan-100/10 to-transparent" />
                <span className="absolute left-[16%] top-[24%] h-2 w-2 rounded-full bg-cyan-200 shadow-[0_0_22px_rgba(165,243,252,0.8)]" />
              </div>
              <div className="relative z-10 mx-auto w-full max-w-5xl">
                <p className="font-mono text-xs tracking-[0.3em] text-cyan-200/65">
                  SKILL PROFILE / {String(index + 1).padStart(2, "0")}
                </p>
                <p className="mt-7 text-xs font-medium uppercase tracking-[0.24em] text-white/45">{skill.category}</p>
                <h1 className="mt-4 max-w-3xl font-heading text-4xl leading-tight text-white sm:text-6xl lg:text-7xl">
                  {skill.name}
                </h1>
                <p className="mt-8 max-w-2xl text-lg leading-8 text-cyan-50/80 sm:text-xl">
                  {skill.overview}
                </p>
                <div className="mt-8 h-px w-24 bg-cyan-200/60" />
                {skill.details.split("\n").filter(Boolean).map((detail, detailIndex) => (
                  <p key={`${skill.id}-${detailIndex}`} className="mt-6 max-w-2xl whitespace-pre-wrap text-sm leading-7 text-white/60 sm:text-base">
                    {detail}
                  </p>
                ))}
                <div className="mt-12 flex items-center gap-3">
                  <button
                    type="button"
                    disabled={index === 0}
                    onClick={() => goToSlide(index - 1)}
                    className="rounded-full border border-white/15 px-5 py-3 text-xs uppercase tracking-[0.16em] text-white/70 transition hover:border-cyan-200/50 hover:text-cyan-100 disabled:cursor-not-allowed disabled:opacity-30"
                  >
                    ↑ Previous
                  </button>
                  <button
                    type="button"
                    disabled={index === skills.length - 1}
                    onClick={() => goToSlide(index + 1)}
                    className="rounded-full border border-cyan-100/35 bg-cyan-100/5 px-5 py-3 text-xs uppercase tracking-[0.16em] text-cyan-50 transition hover:border-cyan-100/65 hover:bg-cyan-100/10 disabled:cursor-not-allowed disabled:opacity-30"
                  >
                    Next skill ↓
                  </button>
                </div>
                <p className="mt-7 text-[10px] uppercase tracking-[0.22em] text-white/35">
                  Scroll or use the arrows to move between skills
                </p>
              </div>
            </section>
          ))}
        </div>
      ) : (
        <div className="relative z-10 h-full overflow-y-auto pt-20">
          <div className="mx-auto max-w-6xl px-5 py-14 sm:px-10 sm:py-20">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div className="max-w-2xl">
                <p className="font-mono text-xs tracking-[0.3em] text-cyan-200/65">FIELD NOTES / 01</p>
                <h1 className="mt-5 font-heading text-5xl leading-tight text-white sm:text-7xl">Blueprint</h1>
                <p className="mt-5 max-w-xl text-base leading-7 text-white/55 sm:text-lg">
                  A living record of the skills, tools, and experience that shape my work. Open a profile to explore it, or edit the blueprint as it grows.
                </p>
              </div>
              <button
                type="button"
                onClick={() => openEditor()}
                className="rounded-full border border-cyan-100/35 bg-cyan-100/10 px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-cyan-50 transition hover:border-cyan-100/65 hover:bg-cyan-100/15"
              >
                + Add a skill
              </button>
            </div>

            {status && <p className="mt-6 text-sm text-cyan-100/75" role="status">{status}</p>}

            {isEditorOpen && (
              <form onSubmit={saveSkill} className="mt-10 grid gap-5 rounded-2xl border border-cyan-100/20 bg-white/[0.04] p-6 sm:grid-cols-2 sm:p-8">
                <div className="sm:col-span-2">
                  <h2 className="font-heading text-2xl text-white">{editingSkill ? "Edit skill" : "Add a skill"}</h2>
                  <p className="mt-2 text-sm text-white/50">Changes are saved in this browser.</p>
                </div>
                <label className="grid gap-2 text-xs uppercase tracking-[0.16em] text-white/60">
                  Skill name
                  <input required value={draft.name} onChange={(event) => setDraft({ ...draft, name: event.target.value })} className="rounded-lg border border-white/15 bg-black/25 px-4 py-3 text-sm normal-case tracking-normal text-white outline-none focus:border-cyan-100/60" />
                </label>
                <label className="grid gap-2 text-xs uppercase tracking-[0.16em] text-white/60">
                  Category
                  <input required value={draft.category} onChange={(event) => setDraft({ ...draft, category: event.target.value })} className="rounded-lg border border-white/15 bg-black/25 px-4 py-3 text-sm normal-case tracking-normal text-white outline-none focus:border-cyan-100/60" />
                </label>
                <label className="grid gap-2 text-xs uppercase tracking-[0.16em] text-white/60 sm:col-span-2">
                  Overview
                  <textarea required rows={2} value={draft.overview} onChange={(event) => setDraft({ ...draft, overview: event.target.value })} className="resize-y rounded-lg border border-white/15 bg-black/25 px-4 py-3 text-sm normal-case leading-6 tracking-normal text-white outline-none focus:border-cyan-100/60" />
                </label>
                <label className="grid gap-2 text-xs uppercase tracking-[0.16em] text-white/60 sm:col-span-2">
                  Details
                  <textarea rows={4} value={draft.details} onChange={(event) => setDraft({ ...draft, details: event.target.value })} className="resize-y rounded-lg border border-white/15 bg-black/25 px-4 py-3 text-sm normal-case leading-6 tracking-normal text-white outline-none focus:border-cyan-100/60" />
                </label>
                <div className="flex flex-wrap gap-3 sm:col-span-2">
                  <button type="submit" className="rounded-full bg-cyan-100 px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-slate-950 transition hover:bg-white">Save skill</button>
                  <button type="button" onClick={() => { setEditingSkillId(null); setIsAddingSkill(false); setStatus(""); }} className="rounded-full border border-white/15 px-6 py-3 text-xs uppercase tracking-[0.16em] text-white/65 transition hover:border-white/35 hover:text-white">Cancel</button>
                </div>
              </form>
            )}

            <section className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" aria-label="Skills">
              {skills.map((skill, index) => (
                <article key={skill.id} className="group relative flex min-h-64 flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.035] p-6 transition duration-300 hover:-translate-y-1 hover:border-cyan-100/35 hover:bg-cyan-100/[0.06]">
                  <span className="font-mono text-[10px] tracking-[0.24em] text-cyan-100/55">PROFILE / {String(index + 1).padStart(2, "0")}</span>
                  <p className="mt-7 text-[10px] uppercase tracking-[0.2em] text-white/40">{skill.category}</p>
                  <h2 className="mt-3 font-heading text-2xl leading-snug text-white">{skill.name}</h2>
                  <p className="mt-3 flex-1 text-sm leading-6 text-white/55">{skill.overview}</p>
                  <div className="mt-6 flex items-center justify-between gap-3">
                    <button type="button" onClick={() => openSkill(skill.id)} className="text-xs font-semibold uppercase tracking-[0.17em] text-cyan-100 transition hover:text-white">
                      Open profile <span aria-hidden="true">↗</span>
                    </button>
                    <div className="flex gap-3">
                      <button type="button" onClick={() => openEditor(skill)} className="text-xs text-white/45 transition hover:text-cyan-100">Edit</button>
                      <button type="button" onClick={() => deleteSkill(skill)} className="text-xs text-white/45 transition hover:text-rose-200">Delete</button>
                    </div>
                  </div>
                </article>
              ))}
            </section>
            {skills.length === 0 && (
              <p className="mt-12 rounded-2xl border border-dashed border-white/15 p-10 text-center text-sm text-white/50">
                Your blueprint is ready for its first skill.
              </p>
            )}
            <p className="mt-10 border-t border-white/10 pt-5 text-xs text-white/35">
              Your edits stay in this browser on this device.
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
              onClick={() => goToSlide(index)}
              className={`h-2 rounded-full transition-all ${activeSkillId === skill.id ? "w-7 bg-cyan-100" : "w-2 bg-white/35 hover:bg-white/70"}`}
            />
          ))}
        </nav>
      )}
    </main>
  );
}
