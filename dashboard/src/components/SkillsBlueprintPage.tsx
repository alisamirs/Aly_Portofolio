import { useEffect, useRef, useState } from "react";
import { ThemePicker } from "./ThemePicker";
import { SoundtrackControl } from "../study-music/components/SoundtrackControl";

type SkillSlide = {
  eyebrow: string;
  heading: string;
  content: string;
  backgroundImage?: string;
  image?: {
    src: string;
    alt: string;
    position?: "left" | "right";
  };
};

type Skill = {
  id: string;
  name: string;
  category: string;
  slides: [SkillSlide, ...SkillSlide[]];
};

function publicAssetUrl(path: string) {
  return `${import.meta.env.BASE_URL}${path.replace(/^\/+/, "")}`;
}

const skills: Skill[] = [
    {
    id: "coso-audit",
    name: "Committee of Sponsoring Organizations of the Treadway Commission (COSO) audit",
    category: "Banking & financial services",
    slides: [
      {
        eyebrow: "Banking & financial services",
        heading: "Overview",
        content: "COSO’s mission is to provide thought leadership through the development of comprehensive frameworks and guidance on enterprise risk management, internal control and fraud deterrence designed to improve organizational performance and governance and to reduce the extent of fraud in organization.",
        backgroundImage: "images/blueprint/20261226124640.png",
      },
      {
        eyebrow: "Banking & financial services",
        heading: "Reading the COSO cube",
        content: "A direct relationship exists between objectives, components, and the organizational structure of the entity.\nThe columns represent three objective categories: operations, reporting, and compliance.\nThe rows represent the five components of internal control. The third dimension represents the entity's organizational structure.",
      },
      {
        eyebrow: "COSO framework",
        heading: "Principles and points of focus",
        content: "Each of the five internal control components contains principles. COSO 2013 defines 17 principles, which are suitable for all entities.\nIf a relevant principle is not present and functioning, its associated component cannot be present and functioning.\nCOSO 2013 identifies 87 points of focus that describe significant characteristics of the 17 principles. Management may determine that a point of focus is not suitable or relevant, and may identify other considerations based on the circumstances.",
      },
      {
        eyebrow: "COSO framework",
        heading: "Using points of focus",
        content: "Points of focus describe the important characteristics, or attributes, of each principle in greater detail.\nThey can assist management in designing, implementing, and conducting internal control, and in determining whether relevant principles are present and functioning.",
      },
      {
        eyebrow: "COSO framework",
        heading: "Three categories of objectives",
        content: "Operations objectives concern the effectiveness and efficiency of the entity's operations, including its mission, vision, operational and financial performance goals, and safeguarding assets. Examples include productivity, quality, environmental practices, innovation, and customer and employee satisfaction.\nReporting objectives concern reports prepared for the organization and its stakeholders. They may be financial or nonfinancial, and internal or external.\nCompliance objectives require the entity to conduct activities in accordance with applicable laws and regulations, including requirements relating to human resources, taxation, and the environment.",
      },
      {
        eyebrow: "Internal control",
        heading: "Preventive, detective, and corrective controls",
        content: "Control activities may be preventive, detective, or corrective/limiting.\nA preventive control seeks to stop a failure to achieve an objective or address a risk. A detective control identifies when an objective is not being achieved or a risk is not being addressed before the operation has concluded, so action can be corrected.\nManagement completes and documents corrective actions to remediate internal control deficiencies promptly. These actions include resolving audit findings.",
      },
      {
        eyebrow: "Engagement and responsibilities",
        heading: "Governance and auditor responsibilities",
        content: "The bank's board of directors is responsible for implementing and maintaining effective internal control over financial reporting. It is also responsible for assessing the design and implementation of internal control as of December 31, 2023, and assessing design deficiencies.\nThe auditor's responsibility is to obtain suitable assurance about the adequacy of the design and implementation of internal control based on the COSO 2013 framework.\nThe audit was conducted in accordance with Egyptian Auditing Standards No. 3000, \"Assurance Engagements Other than Audits or Reviews of Historical Financial Information.\" The standard requires planning and performing procedures to obtain suitable assurance about the fairness, in all material respects, of the Board's assessment of internal control over financial reporting against the related COSO 2013 control objectives.",
      },
      {
        eyebrow: "Engagement and responsibilities",
        heading: "Audit scope",
        content: "Review the adequacy and suitability of the bank's internal control framework against the COSO 2013 model.\nIdentify areas for improvement and evaluate the effectiveness of internal control over financial reporting, including the design, implementation, and operation of key controls identified in the report.\nTest the remediation plan and management's actions addressing internal control deficiencies and gaps reported by the internal audit team.",
      },
      {
        eyebrow: "Engagement procedures",
        heading: "Data validation",
        content: "Obtain walkthrough documentation for the Risk and Control Matrices (RCMs) to confirm that methods and controls are followed and supported by adequate documentation and review.\nSelect relevant samples from each control activity and collect appropriate evidence to assess whether the processes described in the RCMs are in place.",
      },
      {
        eyebrow: "RCM procedures",
        heading: "Trade finance and credit policy",
        content: "Trade Finance (TR.F): Verify that letters of credit and guarantees comply with international and local standards and Islamic Shari'a principles. The control should address rights and obligations; walkthroughs should document compliance with Shari'a principles and policy.\nTrade Finance (TR.F): Verify that the tariff is adequately implemented and commissions on trade finance transactions are accurate. The control should address rights and obligations.\nTrade Finance (TR.F): Verify that the service-level agreement is implemented to support adequate and accurate document acceptance. The control should address rights and obligations.\nTrade Finance (TR.F): Verify that trade-related chart-of-account entries and general ledger accounts reconcile to core banking and are correctly reflected or mapped using walkthrough reports. The control should address presentation and disclosure.\nCredit Policy (C.P.1): Check new or renewed products approved during the year and obtain sign-off on product manuals. The control should include product proposal design, profitability simulation, and a market scan.",
      },
      {
        eyebrow: "RCM procedures",
        heading: "Treasury",
        content: "CBE accounts: Confirm they are not overdrawn and regulatory reserve requirements are met. Check that CBE foreign-currency reserve files are password-protected to prevent human error.\nDeal documentation: Confirm deals are documented through email, fax, or recorded landlines, and that traders close deals on recorded phones.\nTrading limits: Confirm traders stay within their authorized trading limits and the bank's credit limit to avoid commitments above ADIB's risk appetite. The risk appetite framework was not included in the walkthrough.\nCBE regulations: Confirm new regulations are discussed with the Treasurer and relevant business units and added to the dealer desk guide. Include a checklist of CBE circulars in the walkthrough.\nFunding and liquidity plan: Review significant management information and reporting, key roles and decision-makers, the communication plan, the liquidity position, liquidity stress scenarios and stress tests, requested deviations, and requested limits with their rationale. Obtain the liquidity stress scenarios and stress test.",
      },
    ],
  },
  {
    id: "banking-audit",
    name: "Banking & financial services audit",
    category: "Industry experience",
    slides: [
      {
        eyebrow: "Industry experience",
        heading: "Banking & financial services audit",
        content: "Audit experience across banks, financial institutions, and other sectors.",
      },
      {
        eyebrow: "In practice",
        heading: "Banking & financial services audit",
        content: "Worked on external audit engagements in banking and financial services, as well as retail and manufacturing.",
      },
    ],
  },
  {
    id: "internal-controls",
    name: "Internal controls",
    category: "Audit & assurance",
    slides: [
      {
        eyebrow: "Audit & assurance",
        heading: "Internal controls",
        content: "Evaluate internal control components and test controls in a banking environment.",
      },
      {
        eyebrow: "In practice",
        heading: "Internal controls",
        content: "Understand control design, perform tests of controls, and document the work and evidence gathered.",
      },
    ],
  },
  {
    id: "financial-statements",
    name: "Financial statement analysis",
    category: "Financial reporting",
    slides: [
      {
        eyebrow: "Financial reporting",
        heading: "Financial statement analysis",
        content: "Perform analytical procedures and review financial statement disclosures.",
      },
      {
        eyebrow: "In practice",
        heading: "Financial statement analysis",
        content: "Check disclosures for compliance with Egyptian accounting standards, applicable laws, and regulatory requirements.",
      },
    ],
  },
  {
    id: "audit-evidence",
    name: "Audit evidence & working papers",
    category: "Audit & assurance",
    slides: [
      {
        eyebrow: "Audit & assurance",
        heading: "Audit evidence & working papers",
        content: "Design tailored audit procedures and document conclusions with appropriate evidence.",
      },
      {
        eyebrow: "In practice",
        heading: "Audit evidence & working papers",
        content: "Consider the nature of the account and circumstances of the engagement when performing procedures and preparing working papers.",
      },
    ],
  },
  {
    id: "audit-reporting",
    name: "Audit reporting & documentation",
    category: "Audit & assurance",
    slides: [
      {
        eyebrow: "Audit & assurance",
        heading: "Audit reporting & documentation",
        content: "Prepare engagement documentation and auditor reporting for review.",
      },
      {
        eyebrow: "In practice",
        heading: "Audit reporting & documentation",
        content: "Document audit work in accordance with regulatory requirements and International Standards on Auditing.",
      },
    ],
  },
  {
    id: "audit-platforms",
    name: "Atlas audit platform",
    category: "Technology",
    slides: [
      {
        eyebrow: "Technology",
        heading: "Atlas audit platform",
        content: "Experience using the Forvis Mazars Atlas online audit platform.",
      },
      {
        eyebrow: "In practice",
        heading: "Atlas audit platform",
        content: "Use audit technology to support engagement workflows and document the audit process.",
      },
    ],
  },
  {
    id: "excel-python",
    name: "Microsoft Office & Python in Excel",
    category: "Technology",
    slides: [
      {
        eyebrow: "Technology",
        heading: "Microsoft Office & Python in Excel",
        content: "Use Microsoft Office tools, including Python in Excel.",
      },
      {
        eyebrow: "In practice",
        heading: "Microsoft Office & Python in Excel",
        content: "Apply spreadsheet and office tools to support professional work and analysis.",
      },
    ],
  },
  {
    id: "communication",
    name: "Communication & adaptability",
    category: "Professional skills",
    slides: [
      {
        eyebrow: "Professional skills",
        heading: "Communication & adaptability",
        content: "Communicate effectively and adapt while working with people from different cultures.",
      },
      {
        eyebrow: "In practice",
        heading: "Communication & adaptability",
        content: "Bring presentation, time-management, and collaboration skills to professional engagements.",
      },
    ],

  },
];

export default function SkillsBlueprintPage() {
  const [selectedSkillId, setSelectedSkillId] = useState<string | null>(null);
  const [activeSkillId, setActiveSkillId] = useState<string | null>(null);
  const [activeProfileSlide, setActiveProfileSlide] = useState(0);
  const slideViewportRef = useRef<HTMLDivElement>(null);
  const activeIndex = Math.max(0, skills.findIndex((skill) => skill.id === activeSkillId));

  useEffect(() => {
    if (!selectedSkillId) return;
    const viewport = slideViewportRef.current;
    const initialSlide = viewport?.querySelector<HTMLElement>('[data-profile-slide="0"]');
    initialSlide?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [selectedSkillId]);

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
  const profileSlideCount = selectedSkill?.slides.length ?? 0;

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
              SLIDE {String(activeProfileSlide + 1).padStart(2, "0")} / {String(profileSlideCount).padStart(2, "0")}
            </span>
          )}
          <SoundtrackControl />
          <ThemePicker />
        </div>
      </header>

      {selectedSkill ? (
        <div
          ref={slideViewportRef}
          onScroll={updateActiveSlide}
          className="relative z-10 h-full snap-y snap-mandatory overflow-y-auto scroll-smooth pt-20"
          aria-label={`${selectedSkill.name} profile slides`}
        >
          {selectedSkill.slides.map((slide, slideIndex) => {
            const imageElement = slide.image ? (
              <img
                src={publicAssetUrl(slide.image.src)}
                alt={slide.image.alt}
                className="mx-auto max-h-[55vh] w-full max-w-md object-contain"
              />
            ) : null;

            return (
              <section
                key={`${selectedSkill.id}-${slideIndex}`}
                data-profile-slide={slideIndex}
                className="relative flex min-h-[calc(100vh-5rem)] snap-start items-center px-6 py-12 sm:px-14 lg:px-24"
                style={slide.backgroundImage ? {
                  backgroundImage: `linear-gradient(90deg, rgba(2, 6, 23, .92), rgba(2, 6, 23, .42)), url("${publicAssetUrl(slide.backgroundImage)}")`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                } : undefined}
              >
                {!slide.image && (
                  <div aria-hidden="true" className="absolute right-[12%] top-1/2 hidden h-[min(56vh,30rem)] w-[min(56vh,30rem)] -translate-y-1/2 rounded-full border border-accent/10 lg:block">
                    <div className="absolute inset-[12%] rounded-full border border-accent/10" />
                    <div className="absolute inset-[26%] rounded-full border border-accent/10" />
                    <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-accent/10 to-transparent" />
                    <div className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-gradient-to-r from-transparent via-accent/10 to-transparent" />
                    <span className="absolute left-[16%] top-[24%] h-2 w-2 rounded-full bg-accent shadow-[0_0_22px_var(--glow-accent-strong)]" />
                  </div>
                )}
                <div className={`relative z-10 mx-auto grid w-full max-w-6xl items-center gap-10 ${slide.image ? "lg:grid-cols-2" : ""}`}>
                  {slide.image?.position === "left" && imageElement}
                  <div className="w-full min-w-0">
                    <p className="font-mono text-xs tracking-[0.3em] text-accent/70">
                      SKILL PROFILE / {String(activeIndex + 1).padStart(2, "0")}
                      <span className="mx-2 text-accent/50">·</span>
                      SLIDE {String(slideIndex + 1).padStart(2, "0")} / {String(profileSlideCount).padStart(2, "0")}
                    </p>
                    <p className="mt-7 text-xs font-medium uppercase tracking-[0.24em] text-text-muted">{slide.eyebrow}</p>
                    <h1 className="mt-4 max-w-3xl font-heading text-4xl leading-tight text-text-primary sm:text-6xl">
                      {slide.heading}
                    </h1>
                    <div className="mt-8 h-px w-24 bg-accent/60" />
                    {slide.content.split("\n").filter(Boolean).map((paragraph, paragraphIndex) => (
                      <p key={`${selectedSkill.id}-${slideIndex}-${paragraphIndex}`} className="mt-6 max-w-2xl whitespace-pre-wrap text-sm leading-7 text-text-secondary sm:text-base">
                        {paragraph}
                      </p>
                    ))}
                    <div className="mt-12 flex flex-wrap items-center gap-3">
                      {slideIndex > 0 && (
                        <button
                          type="button"
                          onClick={() => goToProfileSlide(slideIndex - 1)}
                          className="rounded-full border border-border-medium px-5 py-3 text-xs uppercase tracking-[0.16em] text-text-secondary transition hover:border-accent/50 hover:text-accent"
                        >
                          ↑ Previous slide
                        </button>
                      )}
                      {slideIndex + 1 < profileSlideCount ? (
                        <button
                          type="button"
                          onClick={() => goToProfileSlide(slideIndex + 1)}
                          className="rounded-full border border-accent/35 bg-accent/5 px-5 py-3 text-xs uppercase tracking-[0.16em] text-accent transition hover:border-accent/65 hover:bg-accent/10"
                        >
                          Continue profile ↓
                        </button>
                      ) : nextProfile ? (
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
                    {slideIndex + 1 === profileSlideCount && (
                      <p className="mt-7 text-[10px] uppercase tracking-[0.22em] text-text-muted">
                        End of profile
                      </p>
                    )}
                  </div>
                  {slide.image && slide.image.position !== "left" && imageElement}
                </div>
              </section>
            );
          })}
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
                    <p className="mt-3 flex-1 text-sm leading-6 text-text-secondary">{skill.slides[0].content}</p>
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
