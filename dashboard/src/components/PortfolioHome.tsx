import { useState } from "react";
import { ThemePicker } from "./ThemePicker";

type Collection = {
  key: string;
  eyebrow: string;
  title: string;
  description: string;
  action: string;
  available: boolean;
  href?: string;
};

const collections: Collection[] = [
  {
    key: "blueprint",
    eyebrow: "SKILLS",
    title: "Blueprint",
    description: "A blueprint of my professional skills, experience, and the work behind them. This is a living record of experience that shape my work. ",
    action: "Explore my skills",
    available: true,
  },
  {
  key: "articles",
  eyebrow: "WRITING",
  title: "Articles",
  description: "Articles and practical insights on audit, accounting, and professional development.",
  action: "Browse articles",
  available: true,
  },
  {
    key: "study-music",
    eyebrow: "OPEN-SOURCE PROJECT",
    title: "Study Music & Ambient Soundscape",
    description: "A study-focused soundscape with generative music, ambient audio, and a Pomodoro study timer.",
    action: "Explore the project",
    available: true,
    href: "https://github.com/alisamirs/Study-Music-Ambient-Sound",
  },
  {
    key: "tx-uk",
    eyebrow: "ACCA · PASSED EXAM",
    title: "Taxation — TX-UK",
    description:
      "Successfully passed the ACCA Taxation (TX-UK) examination (2026), I Developed a structured knowledge base and comprehensive study notes for ACCA Taxation (TX-UK), consolidating technical concepts, and practical examination applications.",
    action: "Open Tax knowledge graph",
    available: true,
  },
  {
    key: "ifrs",
    eyebrow: "ACCOUNTING KNOWLEDGE GRAPH",
    title: "IFRS Knowledge Graph",
    description:
      "Explore a connected study map of selected IFRS, IAS, and related interpretation topics, built from the IFRS Study collection.",
    action: "Open IFRS knowledge graph",
    available: true,
  },
  {
    key: "fm",
    eyebrow: "ACCA · PASSED EXAM",
    title: "Financial Management",
    description:
      "(Coming soon) A knowledge base for finance techniques, decision-making, valuation, and performance analysis.",
    action: "Collection coming soon",
    available: false,
  },
  {
    key: "aa",
    eyebrow: "ACCA · PASSED EXAM",
    title: "Audit & Assurance",
    description:
      "(Coming soon) A knowledge base for audit planning, risk, evidence, controls, and assurance conclusions.",
    action: "Collection coming soon",
    available: false,
  },
];

function openCollection(key: string) {
  const params = new URLSearchParams(window.location.search);
  params.set("collection", key);
  window.location.href = `${import.meta.env.BASE_URL}?${params.toString()}`;
}

export default function PortfolioHome() {
  const [isShareOpen, setIsShareOpen] = useState(false);
  const [shareStatus, setShareStatus] = useState("");
  const supportsNativeShare = Reflect.has(navigator, "share");
  const shareUrl = window.location.href;
  const encodedUrl = encodeURIComponent(shareUrl);
  const shareText = "Check out Ali Samir's professional portfolio.";

  async function copyShareLink() {
    if (!navigator.clipboard) {
      setShareStatus("Clipboard unavailable. Select the link above to copy it.");
      return;
    }

    try {
      await navigator.clipboard.writeText(shareUrl);
      setShareStatus("Link copied!");
    } catch {
      setShareStatus("Could not copy the link. Select the link above to copy it.");
    }
  }

  async function shareWithDevice() {
    if (!supportsNativeShare) return;

    try {
      await navigator.share({ title: document.title, text: shareText, url: shareUrl });
      setIsShareOpen(false);
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return;
      setShareStatus("Sharing failed. Choose another option below.");
    }
  }

  return (
    <main className="min-h-screen overflow-auto bg-root text-text-primary noise-overlay">
      <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8 lg:py-16">
        <div className="mb-2 flex justify-end">
          <ThemePicker />
        </div>
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="relative">
              <button
                type="button"
                aria-label="Share my portfolio"
                aria-expanded={isShareOpen}
                aria-controls="portfolio-share-options"
                title="Share my portfolio"
                onClick={() => {
                  setShareStatus("");
                  setIsShareOpen((open) => !open);
                }}
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-accent/40 bg-accent/10 text-accent transition-colors hover:border-accent hover:bg-accent/20"
              >
                <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7">
                  <circle cx="6" cy="12" r="2" />
                  <circle cx="18" cy="6" r="2" />
                  <circle cx="18" cy="18" r="2" />
                  <path d="m8 11 8-4M8 13l8 4" />
                </svg>
              </button>
              {isShareOpen && (
                <div
                  id="portfolio-share-options"
                  className="absolute left-0 top-full z-20 mt-2 w-72 rounded-xl border border-border-medium bg-elevated p-4 text-text-primary shadow-xl"
                  aria-label="Share options"
                >
                  <p className="text-sm font-semibold">Share this portfolio</p>
                  <div className="mt-3 flex gap-2">
                    <input
                      aria-label="Portfolio link"
                      readOnly
                      value={shareUrl}
                      onFocus={(event) => event.currentTarget.select()}
                      className="min-w-0 flex-1 rounded-lg border border-border-subtle bg-surface px-2 py-2 text-xs text-text-secondary"
                    />
                    <button
                      type="button"
                      onClick={copyShareLink}
                      className="rounded-lg border border-accent/50 bg-accent/10 px-3 py-2 text-xs font-medium text-accent hover:bg-accent/20"
                    >
                      Copy
                    </button>
                  </div>
                  {supportsNativeShare && (
                    <button
                      type="button"
                      onClick={shareWithDevice}
                      className="mt-3 w-full rounded-lg border border-border-subtle bg-surface px-3 py-2 text-left text-sm hover:border-accent/50"
                    >
                      More sharing options...
                    </button>
                  )}
                  <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-xs text-text-secondary">
                    <a href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`} target="_blank" rel="noopener noreferrer" onClick={() => setIsShareOpen(false)} className="hover:text-accent">Facebook</a>
                    <a href={`https://wa.me/?text=${encodeURIComponent(`${shareText} ${shareUrl}`)}`} target="_blank" rel="noopener noreferrer" onClick={() => setIsShareOpen(false)} className="hover:text-accent">WhatsApp</a>
                    <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`} target="_blank" rel="noopener noreferrer" onClick={() => setIsShareOpen(false)} className="hover:text-accent">LinkedIn</a>
                    <a href={`https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodeURIComponent(shareText)}`} target="_blank" rel="noopener noreferrer" onClick={() => setIsShareOpen(false)} className="hover:text-accent">X</a>
                    <a href={`mailto:?subject=${encodeURIComponent("Ali Samir's portfolio")}&body=${encodeURIComponent(`${shareText} ${shareUrl}`)}`} onClick={() => setIsShareOpen(false)} className="hover:text-accent">Email</a>
                  </div>
                  {shareStatus && <p className="mt-3 text-xs text-text-secondary" role="status">{shareStatus}</p>}
                </div>
              )}
            </div>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-accent">Ali Samir</p>
              <p className="font-heading text-sm tracking-wide text-text-secondary">Senior Associate</p>
            </div>
          </div>
          <a
              href="https://www.linkedin.com/in/ali-samir-ifrdip-aa-and-fm-acca-in-progress-ab2b26109/"
              target="_blank"
              rel="noreferrer"
              className="rounded-lg border border-border-medium bg-elevated px-4 py-2 text-sm text-text-secondary transition-colors hover:border-accent/50 hover:text-accent"
          >
            LinkedIn profile ↗
          </a>
        </header>

        <section className="mt-16 w-full">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">Audit & Assurance - AA Platform</p>
          <h1 className="mt-4 font-heading text-4xl leading-tight tracking-tight text-text-primary sm:text-6xl">

            Assalamu alaikum! 

          </h1>
          <p className="mt-6 text-base leading-7 text-text-secondary sm:text-lg">
            I am an Audit and Assurance professional with over five years of experience in the banking and financial services sector. I created this platform to share my professional experience, exchange knowledge, and document my continuous learning journey.<br/>
          </p>
        </section>

        <section className="mt-14 grid gap-4 lg:grid-cols-3" aria-label="Knowledge base collections">
          {collections.map((collection, index) => (
            <article
              key={collection.key}
              className={`group relative flex min-h-[270px] flex-col rounded-2xl border p-6 transition-colors ${
                collection.available
                  ? "border-accent/45 bg-accent/[0.07] hover:border-accent hover:bg-accent/[0.12]"
                  : "border-border-subtle bg-surface/60"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-accent">{collection.eyebrow}</span>
                <span className="font-heading text-2xl text-text-muted/50">0{index + 1}</span>
              </div>
              <h2 className="mt-8 font-heading text-2xl text-text-primary">{collection.title}</h2>
              <p className="mt-3 flex-1 text-sm leading-6 text-text-secondary">{collection.description}</p>
              {collection.available ? (
                collection.href ? (
                  <a
                    href={collection.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 flex items-center justify-between rounded-lg border border-accent/50 bg-accent/10 px-4 py-3 text-left text-sm font-medium text-accent transition-colors hover:bg-accent/20"
                  >
                    {collection.action}
                    <span aria-hidden="true">↗</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => openCollection(collection.key)}
                    className="mt-6 flex items-center justify-between rounded-lg border border-accent/50 bg-accent/10 px-4 py-3 text-left text-sm font-medium text-accent transition-colors hover:bg-accent/20"
                  >
                    {collection.action}
                    <span aria-hidden="true">→</span>
                  </button>
                )
              ) : (
                <div className="mt-6 rounded-lg border border-border-subtle bg-elevated/60 px-4 py-3 text-sm text-text-muted">{collection.action}</div>
              )}
            </article>
          ))}
        </section>

        <section className="mt-14 grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-border-subtle bg-surface/60 p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-text-muted">Professional profile</p>
            <h2 className="mt-3 font-heading text-xl text-text-primary">External Auditor · Senior Associate</h2>
            <p className="mt-3 text-sm leading-6 text-text-secondary">
              Experienced and resourceful external auditor with more than 5 years of experience in both the audit and assurance field. I’m currently working for Forvis Mazars – Audit Firm which provides audit and tax services for many industries and sectors such as banking, retailers, and many other Manufacturing companies.
            </p>
          </div>
          <div className="rounded-2xl border border-border-subtle bg-surface/60 p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-text-muted">Professional Development</p>
            <h2 className="mt-3 font-heading text-xl text-text-primary">Certificates and Education</h2>
            <p className="mt-3 text-sm leading-6 text-text-secondary">
              Bachelor&apos;s degree in accounting, IFRS Diploma, and Passed ACCA Exames in Audit &amp; Assurance, Financial Management, and TX-UK. Public contact details remain excluded from this portfolio page.
            </p>
          </div>
          <div className="rounded-2xl border border-border-subtle bg-surface/60 p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-text-muted">Computer Skills</p>
            <h2 className="mt-3 font-heading text-xl text-text-primary">Technical Experience</h2>
            <p className="mt-3 text-sm leading-6 text-text-secondary">
              •	Microsoft office Package (Using Python in excel). <br/> •	International Online Audit Platform Forvis Mazars "Atlas". <br/> •	Using Web Search Engines professionally for accounting and audit technical matters.
            </p>
          </div>
          <div className="rounded-2xl border border-border-subtle bg-surface/60 p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-text-muted">Social Skills</p>
            <h2 className="mt-3 font-heading text-xl text-text-primary">Personal Experience</h2>
            <p className="mt-3 text-sm leading-6 text-text-secondary">
              •	Effective Communication and Adaptability. <br/> •	Presentation and Time Management. <br/> •	Confident in working with different Cultures.
            </p>
          </div>
          <div className="rounded-2xl border border-border-subtle bg-surface/60 p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-text-muted">Work Experience</p>
            <h2 className="mt-3 font-heading text-xl text-text-primary">My Work Experience are the following:</h2>
            <p className="mt-3 text-sm leading-6 text-text-secondary">
•	Understanding the nature of bank’s primary business activities and the industry in which bank operates. <br/>
•	Evaluating internal control components through performing test of control for the bank’s Internal Control. <br/>
•	Participating in Preparing Management Letters, Engagement Letters. <br/>
•	Performing analytical procedures on financial statements. <br/>
•	Checking and validating the bank’s Permanent Documents. <br/>
•	Checking company’s FS disclosures to verify the compliance with Egyptian accounting standards and Laws or any other regulations or official bodies (i.e., CBE rules). <br/>
•	Performing tailored audit procedures for specific cases under their circumstances and the nature of account and preparing working papers and obtain reasonable assurance with appropriate audit evidence that the financial statements are correct and free from material misstatement. <br/>
•	Preparing the auditor’s report that reflects audit results for reviewal then document the audit work process in accordance with regulatory requirements and ISAs using audit tools (i.e., Atlas). <br/>
•	Translating Financial Statements. <br/> 
            </p>
          </div>
          <div className="rounded-2xl border border-border-subtle bg-surface/60 p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-text-muted">Assignments</p>
            <h2 className="mt-3 font-heading text-xl text-text-primary">Assigned to audit engagements for the following banks, financial institutions, and companies:</h2>
            <p className="mt-3 text-sm leading-6 text-text-secondary">
•	Abu Dhabi Islamic Bank (ADIB) – Egypt <br/>
•	Agricultural Bank of Egypt (ABE) <br/>
•	AlexBank <br/>
•	Attijariwafa Bank (AWBE) <br/>
•	Emirates NDB <br/>
•	Egyptian Arab Land Bank - EALB <br/>
•	AdiFinance <br/>
•	Amlak <br/>
•	National Bank of Egypt - NBE <br/>
•	Teleperformance <br/> 
            </p>
          </div>
        </section>

        <footer className="mt-16 border-t border-border-subtle pt-5 text-xs text-text-muted">
          Portfolio · Senior Associate · ACCA (IFRDip, AA, TX-UK and FM) 
        </footer>
      </div>
    </main>
  );
}
