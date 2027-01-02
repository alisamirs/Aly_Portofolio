import { useEffect, useRef, useState } from "react";
import cosoSlide01 from "../assets/blueprint/coso-slide-01.png";
import cosoSlide02 from "../assets/blueprint/coso-slide-02.png";
import cosoSlide04 from "../assets/blueprint/coso-slide-04.png";
import cosoAuditScope from "../assets/blueprint/coso-audit-scope.png";
import cosoControlTesting from "../assets/blueprint/coso-control-testing.png";
import { ThemePicker } from "./ThemePicker";
import { SoundtrackControl } from "../study-music/components/SoundtrackControl";

type SkillSlideTextRun = {
  text: string;
  font?: "body" | "heading" | "mono";
  size?: "xs" | "sm" | "base" | "lg" | "xl";
  lineSpacing?: "tight" | "normal" | "relaxed" | "loose";
};

type SkillSlideParagraphFormatting = {
  size?: SkillSlideTextRun["size"];
  align?: "left" | "center" | "right" | "justify";
  spacingAfter?: "none" | "small" | "medium" | "large";
};

type SkillSlideParagraph =
  | string
  | (SkillSlideParagraphFormatting & { text: string })
  | (SkillSlideParagraphFormatting & { runs: SkillSlideTextRun[] });

type SkillSlideSection = {
  heading?: string;
  paragraphs: SkillSlideParagraph[];
  columns?: boolean;
};

type SkillSlide = {
  eyebrow: string;
  heading: string;
  content: string | SkillSlideSection[];
  contentGrid?: boolean;
  additionalContent?: SkillSlideParagraph[];
  backgroundImage?: string;
  image?: {
    src: string;
    alt: string;
    position?: "left" | "right" | "bottom-right";
    width?: string;
    height?: string;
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

const textRunFontClasses = {
  body: "font-sans",
  heading: "font-heading",
  mono: "font-mono",
};

const textRunSizeClasses = {
  xs: "text-[10px] sm:text-xs",
  sm: "text-xs sm:text-sm",
  base: "text-sm sm:text-base",
  lg: "text-base sm:text-lg",
  xl: "text-lg sm:text-xl",
};

const lineSpacingValues = {
  tight: 1.15,
  normal: 1.35,
  relaxed: 1.5,
  loose: 1.75,
};

const paragraphSpacingValues = {
  none: 0,
  small: "0.25rem",
  medium: "0.5rem",
  large: "1rem",
};

function paragraphLineHeight(paragraph: SkillSlideParagraph) {
  if (typeof paragraph === "string" || "text" in paragraph) return undefined;
  const lineSpacing = paragraph.runs.find((run) => run.lineSpacing)?.lineSpacing;
  return lineSpacing ? lineSpacingValues[lineSpacing] : undefined;
}

function paragraphText(paragraph: SkillSlideParagraph) {
  return typeof paragraph === "string"
    ? paragraph
    : "text" in paragraph
      ? paragraph.text
      : paragraph.runs.map((run) => run.text).join("");
}

function slidePreview(slide: SkillSlide) {
  if (typeof slide.content === "string") {
    return slide.content.split("\n").find(Boolean) ?? "";
  }
  const paragraph = slide.content.flatMap((section) => section.paragraphs).find(Boolean);
  return paragraph ? paragraphText(paragraph) : "";
}

function slideSections(slide: SkillSlide): SkillSlideSection[] {
  if (typeof slide.content === "string") {
    return [{ paragraphs: slide.content.split("\n").filter(Boolean) }];
  }
  return slide.content;
}

const skills: Skill[] = [
  {
    id: "coso-audit",
    name: "COSO Framework",
    category: "Banking & financial services",
    slides: [
      {
        eyebrow: "Overview",
        heading: "COSO Framework",
        content: [{
          paragraphs: [
            {
              runs: [
                { text: "COSO stands for: ", size: "lg"},
                { text: "Committee of Sponsoring Organizations of the Treadway Commission.", font: "heading", size: "lg" },
                { text: " It was established in 1985 by five professional organizations: ", size: "lg" },
                { text: "AAA, AICPA, FEI, IIA, and IMA.", font: "mono", size: "lg" },
              ]
            },
            {
              runs: [
                { text: "COSO develops guidance on internal control, enterprise risk management, fraud deterrence, and governance.", size: "lg" },
              ]
            },
            {
              runs: [
                { text: "COSO’s mission is to provide thought leadership through the development of comprehensive frameworks and guidance on enterprise risk management, internal control and fraud deterrence designed to improve organizational performance and governance and to reduce the extent of fraud in organization.", size: "lg" },
                { text: "\n\nThe COSO Framework is a widely used model for designing, implementing, and evaluating internal control and enterprise risk management. Its main internal-control version is the 2013 COSO Internal Control—Integrated Framework", size: "lg" },
              ]
            },
            {
              runs: [
                { text: '"@COSO 2013 retains the core definition and the five components of internal control."'},
              ],
            },            
          ],
        }],
        image: { src: cosoSlide01, alt: "COSO emblem", position: "right" },
      },
      {
        eyebrow: "Objectives, Components, and Principles",
        heading: "COSO cube",
        content: [{
          paragraphs: [
            {
              runs: [
                { text: "\n\nThe COSO cube illustrates the three dimensions of internal controls: ", size: "lg" },
                { text: "objectives, components, and organizational structure.", font: "heading", size: "lg" },
              ],
            },
            {
              runs: [
                { text: "A direct relationship exists between objectives, components, and the organizational structure of the entity.", size: "lg", lineSpacing: "relaxed" },
              ],
            },
            {
              runs: [  
                { text: "At the top of the cube, there are 3 categories of objectives: operations, reporting, and compliance, They are represented by the columns.", size: "lg", lineSpacing: "tight" },
              ],
            },
            {
              runs: [  
                { text: "On the face of the cube, there are 5 components of internal control, they are represented by the rows.", size: "lg", lineSpacing: "tight" },
              ],
            },
              {
              runs: [  
                { text: "On the side of the cube (third dimension), there is the organizational structure of the entity.", size: "lg", lineSpacing: "tight" },
              ]
            }          
          ],
        }],
        image: { src: cosoSlide02, alt: "COSO cube", position: "right" },
      },
      {
        eyebrow: "Objectives, Components, and Principles",
        heading: "COSO cube",
        contentGrid: false,
        content: [{
          columns: true,
          paragraphs: [
            {
              size: "lg",
              align: "left",
              spacingAfter: "medium",
              runs: [
                { text: "Each of the five components of internal control contains principles. There are 17 new principles in COSO 2013 \n\n" },
                { text: "All 17 principles are suitable to all entities which means that if a relevant principle is not present and functioning, the associated component cannot be present and functioning.\n\n" },
                { text: "Each principle has important characteristics, called attributes (Focus Point), which explain principles in greater detail.\n\n" },
                { text: "There are 87 points of focus in COSO 2013; They represent the most significant characteristics of the 17 principles. They help to describe the principles.\n\n" },
              ],
            },
            {
              size: "lg",
              align: "justify",
              spacingAfter: "medium",
              runs: [
                { text: "Management may determine that some of the points of focus are not suitable or relevant and may identify and consider others based on specific circumstance.\n\n" },
                { text: "The points of focus may assist management in designing, implementing and conducting internal control and in determining whether relevant principles are, in fact, present and functioning.\n\n" },
              ],
            },
          ],
        }],
        image: {
          src: cosoSlide04,
          alt: "COSO internal control components and principles",
          position: "right",
          width: "100%",
          height: "min(35vh, 25rem)",
        },
      },
      {
        eyebrow: "Objectives, Components, and Principles",
        heading: "COSO Objectives",
        contentGrid: true,
        content: [
          {
            heading: "Operations Objectives:",
            paragraphs: [
              {
                size: "lg",
                align: "left",
                spacingAfter: "medium",
                text: "They pertain to effectiveness and efficiency of the entity’s operations (its basic mission and vision), including operational and financial performance goals, and safeguarding assets against loss. e.g., improving financial performance, productivity, quality, environmental practices, innovation, and customer and employee satisfaction.",
              },
            ],
          },
          {
            heading: "Reporting Objectives:",
            paragraphs: [
              {
                size: "lg",
                align: "left",
                spacingAfter: "medium",
                text: "They pertain to the preparation of reports for use by organizations and stakeholders, they relate to financial or nonfinancial reporting and to internal or external reporting.",
              },
            ],
          },
          {
            heading: "Compliance Objectives",
            paragraphs: [
              {
                size: "lg",
                align: "left",
                spacingAfter: "medium",
                text: "An entity must conduct activities in accordance with applicable laws and regulations, An entity must understand which laws, rules and regulations apply across the entity. e.g., Human resources, taxation, environmental compliance, etc.",
              },
            ],
          },
        ],
      },
      {
        eyebrow: "Preventive, Detective, and Corrective controls",
        heading: "Types of controls",
        content: [{
          columns: true,
          paragraphs: [
            {
            size: "lg",
            align: "left",
            spacingAfter: "medium",
            text:"Control activities can be either preventive or detective. \n\nThe main difference between preventive and detective control activities is the timing of a control activity within an entity’s operations. \n\n A preventive control activity prevents an entity from failing to achieve an objective or address a risk. \n\nA detective control activity discovers when an entity is not achieving an objective or addressing a risk before the entity’s operation has concluded and corrects the actions so that the entity achieves the objective or addresses the risk.",
            },
            {
            size: "lg",
            align: "left",
            spacingAfter: "medium",
            text:"Management then completes and documents corrective actions to remediate internal control deficiencies on a timely basis. These corrective actions include resolution of audit findings. ",
            },
          ],
        }],
      },
      {
        eyebrow: "Auditor's and Management responsibilities",
        heading: "Engagement and responsibilities summary",
        contentGrid: true,
        content: [
          {
            heading: "Responsibilities of the board of directors and those charged with governance TCWG",
            paragraphs: [
              {
                size: "lg",
                align: "left",
                spacingAfter: "medium",
                text: "\nThe bank’s board of directors is responsible for implementing and maintaining effective internal control over financial reporting. The board of directors is also responsible for assessing the adequacy of the design and implementation of its internal control, and An assessment of the deficiencies in the design of internal control.",
              },
            ],
          },
          {
            heading: "My responsibilities",
            paragraphs: [
              {
                size: "lg",
                align: "left",
                spacingAfter: "medium",
                text: "\n\nMy responsibilities is to reach a suitable assurance of the adequacy of the design and implementation of the internal control based on the COSO 2013 framework.",
              },
              {
                size: "lg",
                align: "left",
                spacingAfter: "medium",
                text: "I conducted my audit in accordance with the Egyptian Auditing Standards No. 3000 “Assurance Engagements Other than Audits or Reviews of Historical Financial Information”. This standard requires to plan and perform procedures to obtain suitable assurance about the fairness of the Board’s assessment of the internal control related to the financial reporting, in all material respects, to achieve the related control objectives stated in the COSO 2013 framework.",
              },
            ],
          },
        ],
      },
      {
        eyebrow: "Our audit scope",
        heading: "Audit scope",
        additionalContent: [
          {
            size: "lg",
            align: "left",
            spacingAfter: "medium",
            runs: [
              {
                text: "Our engagement was conducted to obtain assurance on the Board of Directors' assessment of the adequacy of the design and operating effectiveness of the Bank's internal control over financial reporting (ICFR) relating to significant operations, in accordance with the COSO Internal Control – Integrated Framework (2013), pursuant to Article 125 of Central Bank and Banking System Law No. 194 of 2020 and the Central Bank of Egypt's instructions dated 4 August 2022.",
              },
            ],
          },
          {
            size: "lg",
            align: "left",
            spacingAfter: "medium",
            runs: [
              {
                text: "For the purpose of this engagement, significant operations were identified by the Bank's management based on their potential impact on the Bank's financial statements.",
              },
            ],
          },
          {
            size: "lg",
            align: "left",
            spacingAfter: "medium",
            runs: [
              {
                text: "The scope of our engagement was restricted to internal controls relevant to financial reporting.",
              },
            ],
          },
        ],
        content: [{
          paragraphs: [
            {
              size: "lg",
              align: "left",
              spacingAfter: "medium",
              text: "to review the adequacy and suitability of the internal control framework adopted by the bank, based on the COSO 2013 model, ",
            },
            {
              size: "lg",
              align: "left",
              spacingAfter: "medium",
              text: "to identify any areas for improvement or enhancement, to evaluate the effectiveness of the internal control system over financial reporting, including the design, implementation, and operation of the key controls identified in the report. ",
            },
            {
              size: "lg",
              align: "left",
              spacingAfter: "medium",
              text: "to test the remediation plan and actions taken by the management to address the internal control deficiencies and gaps reported by the internal audit team.",
            },
          ],
        }],
        image: { src: cosoAuditScope, alt: "Audit scope illustration", position: "right" },
      },
      {
        eyebrow: "Evidence for testing of operating effectiveness",
        heading: "Data Validation ",
        content: [{
          paragraphs: [
            {
              size: "lg",
              align: "left",
              spacingAfter: "medium",
              text: "Me and my colleagues conducted data validation which involve getting the walk-though documentation related to RCMs to ensures that methods / controls are followed, supported by adequate supporting documents and reviewal.",
            },
            {
              size: "lg",
              align: "left",
              spacingAfter: "medium",
              text: "We collected the proper evidence by selecting relevant sample from each control activity to assess if the process introduced in the RCMs are already in place",
            },
          ],
        }],
        image: {
          src: cosoControlTesting,
          alt: "Comparison of Test of Design (TOD) and Test of Operating Effectiveness (TOE)",
          position: "right",
        },
      },
      {
        eyebrow: "Procedures & Findings",
        heading: "Procedures",
        contentGrid: true,
        content: [
          {
            columns: true,
            heading: "Trade Finance - RCM",
            paragraphs: [
              {
                size: "lg",
                align: "left",
                spacingAfter: "medium",
                text: "TR.F: Ensure the compliance of all LCs / Guarantees with the international standards and local standards & to be limited within its rulings that comply with principles of Islamic Shari’a . (Control should include Rights and Obligations assertion, Documentation of compliance with principles of Islamic Shari’a and policy are not included in the Walkthrough)",
              },
              {
                size: "lg",
                align: "left",
                spacingAfter: "medium",
                text: "TR.F: Ensure the Adequacy of implemented Tariff and the accuracy of commission applied to TF transactions (Control should include Rights and Obligations assertion.)",
              },
              {
                size: "lg",
                align: "left",
                spacingAfter: "medium",
                text: "TR.F: Ensure the implementation of the SLA to guarantee the adequate and accuracy of docs acceptance (Control should include Rights and Obligations assertion.)",
              },
              {
                size: "lg",
                align: "left",
                spacingAfter: "medium",
                text: "TR.F: Trade team is making the required proof for all chart of accounts & GLs related to Trade to make sure that all of these GLs are completely matching with core banking and reflected / mapped correctly by generating TW reports. (Control should include Presentation and Disclosure assertion.)",
              },
            ],
          },
          {
            heading: "Credit policy - RCM",
            paragraphs: [
              {
                size: "lg",
                align: "left",
                spacingAfter: "medium",
                text: "C.P 1: Check for the new products / renewed products approved during the Year and sign-off on product manuals. (the control should include designing the product proposal and provide profitability simulation / Market scan)",
              },
            ],
          },
        ],
      },
      {
        eyebrow: "Procedures & Findings",
        heading: "Procedures",
        content: [{
          columns: true,
          heading: "Treasury - RCM",
          paragraphs: [
            {
              size: "lg",
              align: "left",
              spacingAfter: "medium",
              text: "TREG.: Make sure CBE account is not overdrawn and Regulatory Reserve Requirements are met. (How to make sure that the CBE FCY reserve files is password protected to avoid any human error).",
            },
            {
              size: "lg",
              align: "left",
              spacingAfter: "medium",
              text: "TREG.: All deals should be documented through mails, fax, or recorded landlines, Traders should close deals on recorded phones only. (How to make sure that the deals are recorded).",
            },
            {
              size: "lg",
              align: "left",
              spacingAfter: "medium",
              text: "TREG.: All traders should abide within their authorized trading limits and the bank's credit limit to avoid commitments above ADIB's risk appetite. (Risk appetite framework not included in the walkthrough).",
            },
            {
              size: "lg",
              align: "left",
              spacingAfter: "medium",
              text: "TREG.: Traders should abide with all CBE Regulations, through discussing any new regulation with Treasurer and concerned business units and adding them to dealer desk guide. (Checklist containing all the CBE circulars should be included in the walkthrough).",
            },
            {
              size: "lg",
              align: "left",
              spacingAfter: "medium",
              text: "TREG.: Review Funding And Liquidity Plan & check that it must include the following components: Significant MIS/reporting, significant roles and responsibilities including key decision makers and communication plan, overview of liquidity condition , description of Liquidity stress scenarios, stress test, requested deviations (if any), requested limits and rationale. (Shall obtain Liquidity stress scenarios and stress test).",
            },
            {
              size: "lg",
              align: "left",
              spacingAfter: "medium",
              text: "TREG.: Review Funding And Liquidity Plan & check that it must include the following components: Significant MIS/reporting, significant roles and responsibilities including key decision makers and communication plan, overview of liquidity condition , description of Liquidity stress scenarios, stress test, requested deviations (if any), requested limits and rationale. (Shall obtain Liquidity stress scenarios and stress test).",
            },
          ],
        }],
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

  useEffect(() => {
    if (!selectedSkillId) return;

    function handleSlideKeyDown(event: KeyboardEvent) {
      if (
        event.altKey ||
        event.ctrlKey ||
        event.metaKey ||
        event.shiftKey ||
        event.target instanceof HTMLElement &&
          (event.target.isContentEditable ||
            event.target.closest("input, textarea, select, [role='menu'], [role='listbox']"))
      ) {
        return;
      }

      const currentSkill = skills.find((skill) => skill.id === selectedSkillId);
      const lastSlideIndex = (currentSkill?.slides.length ?? 1) - 1;
      const nextSlideIndex = event.key === "ArrowDown"
        ? Math.min(activeProfileSlide + 1, lastSlideIndex)
        : event.key === "ArrowUp"
          ? Math.max(activeProfileSlide - 1, 0)
          : activeProfileSlide;

      if (nextSlideIndex === activeProfileSlide) return;

      event.preventDefault();
      goToProfileSlide(nextSlideIndex);
    }

    window.addEventListener("keydown", handleSlideKeyDown);
    return () => window.removeEventListener("keydown", handleSlideKeyDown);
  }, [activeProfileSlide, selectedSkillId]);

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
  const isCosoPresentation = selectedSkill?.id === "coso-audit";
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
          {!isCosoPresentation && <div className="hidden min-w-0 sm:block">
            <p className="truncate text-[10px] uppercase tracking-[0.3em] text-accent/70">Professional archive</p>
            <p className="truncate text-sm tracking-wide text-text-primary">Blueprint / Skills</p>
          </div>}
        </div>
        <div className="flex items-center gap-3">
          {selectedSkill && skills.length > 0 && !isCosoPresentation && (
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
          className="absolute inset-x-0 bottom-0 top-20 z-10 snap-y snap-mandatory overflow-y-auto scroll-smooth"
          aria-label={`${selectedSkill.name} profile slides`}
        >
          {selectedSkill.slides.map((slide, slideIndex) => {
            const sections = slideSections(slide);
            const hasSideImage = slide.image && slide.image.position !== "bottom-right";
            const hasRightColumnImage =
              slide.image !== undefined &&
              slide.image.position !== "left" &&
              slide.image.position !== "bottom-right" &&
              sections.some((section) => section.columns);
            const isCosoPrinciplesSlide =
              selectedSkill.id === "coso-audit" && slideIndex === 2;
            const additionalContent = slide.additionalContent;
            const hasAdditionalContent = Boolean(additionalContent?.length);
            const slideGridLayoutClass = hasAdditionalContent
              ? "content-start grid-rows-[auto_auto_auto] lg:grid-cols-[minmax(0,1.1fr)_minmax(16rem,.9fr)] lg:grid-rows-[auto_auto]"
              : isCosoPrinciplesSlide
              ? "grid-rows-1"
              : hasRightColumnImage
                ? "grid-rows-[minmax(0,1fr)_auto] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)_minmax(16rem,.9fr)] lg:grid-rows-1"
                : hasSideImage
                  ? "grid-rows-[minmax(0,1fr)_auto] lg:grid-cols-[minmax(0,1.1fr)_minmax(16rem,.9fr)] lg:grid-rows-1"
                  : "grid-rows-1";
            const hasCustomImageSize = Boolean(slide.image?.width || slide.image?.height);
            const imageElement = slide.image ? (
              <img
                src={slide.image.src}
                alt={slide.image.alt}
                className={isCosoPrinciplesSlide
                  ? "h-full max-h-full w-full max-w-full object-contain"
                  : hasCustomImageSize
                  ? `max-h-full max-w-full object-contain ${slide.image.position === "bottom-right" ? "sm:col-start-2 sm:justify-self-end" : hasRightColumnImage ? "lg:justify-self-end" : "mx-auto"}`
                  : slide.image.position === "bottom-right"
                    ? "max-h-[min(20vh,10rem)] w-[min(34vw,15rem)] object-contain sm:col-start-2 sm:justify-self-end"
                    : "mx-auto max-h-[20vh] w-full max-w-sm object-contain lg:max-h-[min(62vh,34rem)]"}
                style={isCosoPrinciplesSlide
                  ? { width: slide.image.width, height: slide.image.height }
                  : hasCustomImageSize
                  ? { width: slide.image.width, height: slide.image.height }
                  : undefined}
              />
            ) : null;

            return (
              <section
                key={`${selectedSkill.id}-${slideIndex}`}
                data-profile-slide={slideIndex}
                className="relative h-full snap-start overflow-hidden pl-4 pr-12 py-4 sm:pl-8 sm:pr-14 sm:py-6 lg:px-14"
                style={slide.backgroundImage ? {
                  backgroundImage: `linear-gradient(90deg, rgba(2, 6, 23, .92), rgba(2, 6, 23, .42)), url("${publicAssetUrl(slide.backgroundImage)}")`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                } : undefined}
              >
                {!slide.image && !isCosoPresentation && (
                  <div aria-hidden="true" className="absolute right-[12%] top-1/2 hidden h-[min(56vh,30rem)] w-[min(56vh,30rem)] -translate-y-1/2 rounded-full border border-accent/10 lg:block">
                    <div className="absolute inset-[12%] rounded-full border border-accent/10" />
                    <div className="absolute inset-[26%] rounded-full border border-accent/10" />
                    <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-accent/10 to-transparent" />
                    <div className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-gradient-to-r from-transparent via-accent/10 to-transparent" />
                    <span className="absolute left-[16%] top-[24%] h-2 w-2 rounded-full bg-accent shadow-[0_0_22px_var(--glow-accent-strong)]" />
                  </div>
                )}
                <div className={`relative z-10 mx-auto grid h-full min-h-0 w-full max-w-6xl items-center gap-4 ${slideGridLayoutClass}`}>
                  {slide.image?.position === "left" && imageElement}
                  <div className={`flex ${hasAdditionalContent ? "h-auto" : "h-full"} min-h-0 min-w-0 flex-col ${hasRightColumnImage && !isCosoPrinciplesSlide ? "lg:col-span-2" : ""}`}>
                    {!isCosoPresentation && (
                    <p className="font-mono text-xs tracking-[0.3em] text-accent/70">
                      SKILL PROFILE / {String(activeIndex + 1).padStart(2, "0")}
                      <span className="mx-2 text-accent/50">·</span>
                      SLIDE {String(slideIndex + 1).padStart(2, "0")} / {String(profileSlideCount).padStart(2, "0")}
                    </p>
                    )}
                    {slide.eyebrow && (
                      <p className="text-xs font-medium tracking-[0.12em] text-text-muted">{slide.eyebrow}</p>
                    )}
                    <h1 className="mt-2 max-w-3xl font-heading text-2xl leading-tight text-text-primary sm:text-3xl lg:text-4xl">
                      {slide.heading}
                    </h1>
                    <div className="mt-3 h-px w-16 shrink-0 bg-accent/60" />
                    <div className={`mt-3 min-h-0 flex-1 content-start overflow-hidden ${slide.contentGrid ? "grid grid-cols-1 gap-3 sm:grid-cols-2" : "flex flex-col gap-3"}`}>
                      {sections.map((section, sectionIndex) => {
                        const renderParagraph = (
                          paragraph: SkillSlideParagraph,
                          paragraphIndex: number,
                        ) => {
                          const formatting = typeof paragraph === "string" ? undefined : paragraph;
                          const paragraphSizeClass = formatting?.size
                            ? textRunSizeClasses[formatting.size]
                            : "text-[10px] sm:text-xs lg:text-[13px]";

                          return (
                            <p
                              key={`${selectedSkill.id}-${slideIndex}-${sectionIndex}-${paragraphIndex}`}
                              className={`whitespace-pre-wrap ${paragraphSizeClass} leading-[1.3] text-text-secondary sm:leading-[1.35]`}
                              style={{
                                lineHeight: paragraphLineHeight(paragraph),
                                textAlign: formatting?.align,
                                marginBottom: isCosoPrinciplesSlide
                                  ? 0
                                  : paragraphSpacingValues[formatting?.spacingAfter ?? "medium"],
                              }}
                            >
                              {typeof paragraph === "string" || "text" in paragraph
                                ? paragraphText(paragraph)
                                : paragraph.runs.map((run, runIndex) => (
                                    <span
                                      key={`${selectedSkill.id}-${slideIndex}-${sectionIndex}-${paragraphIndex}-${runIndex}`}
                                      className={[
                                        run.font ? textRunFontClasses[run.font] : "",
                                        run.size ? textRunSizeClasses[run.size] : "",
                                      ].filter(Boolean).join(" ") || undefined}
                                    >
                                      {run.text}
                                    </span>
                                  ))}
                            </p>
                          );
                        };

                        return (
                          <div key={`${selectedSkill.id}-${slideIndex}-section-${sectionIndex}`} className="min-w-0">
                            {section.heading && (
                              <h2 className={isCosoPresentation
                                ? "mb-2 text-left text-base font-semibold leading-snug text-text-primary sm:text-lg"
                                : "mb-1 text-[11px] font-semibold leading-snug text-text-primary sm:text-xs lg:text-sm"}
                              >
                                {section.heading}
                              </h2>
                            )}
                            {isCosoPrinciplesSlide ? (
                              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                <div className="flex min-w-0 flex-col gap-4">
                                  {section.paragraphs.map((paragraph, paragraphIndex) =>
                                    paragraphIndex % 2 === 0
                                      ? renderParagraph(paragraph, paragraphIndex)
                                      : null,
                                  )}
                                </div>
                                <div className="flex min-w-0 flex-col gap-4">
                                  {section.paragraphs.map((paragraph, paragraphIndex) =>
                                    paragraphIndex % 2 === 1
                                      ? renderParagraph(paragraph, paragraphIndex)
                                      : null,
                                  )}
                                  {imageElement}
                                </div>
                              </div>
                            ) : (
                              <div className={section.columns
                                ? hasRightColumnImage
                                  ? "grid grid-cols-1 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] sm:gap-x-4"
                                  : "grid grid-cols-1 sm:grid-cols-2 sm:gap-x-4"
                                : "flex flex-col"}
                              >
                                {section.paragraphs.map(renderParagraph)}
                                {section.columns &&
                                slide.image?.position === "bottom-right" &&
                                  sectionIndex === sections.length - 1 &&
                                  imageElement}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                    {!isCosoPresentation && <div className="mt-4 flex shrink-0 flex-wrap items-center gap-3">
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
                    </div>}
                    {!isCosoPresentation && slideIndex + 1 === profileSlideCount && (
                      <p className="mt-7 text-[10px] uppercase tracking-[0.22em] text-text-muted">
                        End of profile
                      </p>
                    )}
                  </div>
                  {slide.image &&
                    slide.image.position !== "left" &&
                    slide.image.position !== "bottom-right" &&
                    !isCosoPrinciplesSlide &&
                    imageElement}
                  {additionalContent && (
                    <div className="min-w-0 lg:col-span-2">
                      {additionalContent.map((paragraph, paragraphIndex) => {
                        const formatting = typeof paragraph === "string" ? undefined : paragraph;
                        const paragraphSizeClass = formatting?.size
                          ? textRunSizeClasses[formatting.size]
                          : "text-sm sm:text-base";

                        return (
                          <p
                            key={`${selectedSkill.id}-${slideIndex}-additional-${paragraphIndex}`}
                            className={`leading-relaxed text-text-secondary ${paragraphSizeClass}`}
                            style={{
                              lineHeight: paragraphLineHeight(paragraph),
                              textAlign: formatting?.align,
                              marginBottom: paragraphSpacingValues[formatting?.spacingAfter ?? "none"],
                            }}
                          >
                            {typeof paragraph === "string" || "text" in paragraph
                              ? paragraphText(paragraph)
                              : paragraph.runs.map((run, runIndex) => (
                                  <span
                                    key={`${selectedSkill.id}-${slideIndex}-additional-${paragraphIndex}-${runIndex}`}
                                    className={[
                                      run.font ? textRunFontClasses[run.font] : "",
                                      run.size ? textRunSizeClasses[run.size] : "",
                                    ].filter(Boolean).join(" ") || undefined}
                                  >
                                    {run.text}
                                  </span>
                                ))}
                          </p>
                        );
                      })}
                    </div>
                  )}
                </div>
                {isCosoPresentation && (
                  <span className="absolute bottom-3 left-4 z-10 font-mono text-[10px] text-text-muted">
                    {slideIndex + 1}
                  </span>
                )}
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
                    <p className="mt-3 flex-1 text-sm leading-6 text-text-secondary">{slidePreview(skill.slides[0])}</p>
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

      {selectedSkill && selectedSkill.slides.length > 1 && (
        <nav aria-label="Slide navigation" className="absolute bottom-6 right-4 z-20 flex flex-col gap-2 sm:right-8">
          {selectedSkill.slides.map((_, index) => (
            <button
              key={`${selectedSkill.id}-slide-${index}`}
              type="button"
              aria-label={`Go to slide ${index + 1} of ${selectedSkill.slides.length}`}
              aria-current={activeProfileSlide === index ? "step" : undefined}
              onClick={() => goToProfileSlide(index)}
              className={`h-2 rounded-full transition-all ${activeProfileSlide === index ? "w-7 bg-accent" : "w-2 bg-text-muted/50 hover:bg-accent/60"}`}
            />
          ))}
        </nav>
      )}
    </main>
  );
}
