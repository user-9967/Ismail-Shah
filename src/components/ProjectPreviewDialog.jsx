import { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  Eye,
  Mail,
  Play,
  RotateCcw,
  Terminal,
  X,
  AlertTriangle,
} from 'lucide-react';

const SEED_BUYERS = [
  { name: 'Sarah Jenkins', company: 'Artisan Home Imports', email: 'sarah@artisanhome.com', valid: 'Valid', type: 'Business', status: 'Pending' },
  { name: 'Michael Ross', company: 'Zenith Wellness & Decor', email: 'm.ross@zenithwellness.us', valid: 'Valid', type: 'Business', status: 'Pending' },
  { name: 'Elena Vance', company: 'Pacific Rim Wholesalers', email: 'elena@pacificrim.co', valid: 'Valid', type: 'Business', status: 'Pending' },
  { name: 'John Doe', company: 'Personal Buyer', email: 'johndoe123@gmail.com', valid: 'Valid', type: 'Personal', status: 'Skipped' },
  { name: 'Invalid Contact', company: 'Broken Data LLC', email: 'bad-email-format', valid: 'Invalid', type: 'Filtered', status: 'Skipped' },
];

function ExportDashboardSandbox() {
  const [region, setRegion] = useState('Houston, Texas');
  const [buyers, setBuyers] = useState(SEED_BUYERS.slice(0, 3));
  const [discovered, setDiscovered] = useState(false);
  const [campaignRuns, setCampaignRuns] = useState(0);
  const [toast, setToast] = useState('');

  const handleDiscover = () => {
    setBuyers(SEED_BUYERS.map((b) => ({ ...b })));
    setDiscovered(true);
    setCampaignRuns(0);
    setToast(`Sample Playwright scrape loaded 5 leads for Home Decor in ${region}.`);
  };

  const handleSend = () => {
    const unsent = buyers.filter((b) => b.valid === 'Valid' && b.type === 'Business' && b.status !== 'Sent');
    if (unsent.length === 0) {
      setToast('Duplicate check active: all verified B2B buyers in sent_log.csv were already contacted.');
      return;
    }
    setBuyers((prev) =>
      prev.map((b) =>
        b.valid === 'Valid' && b.type === 'Business' ? { ...b, status: 'Sent' } : b
      )
    );
    setCampaignRuns((c) => c + 1);
    setToast(`Dispatched ${unsent.length} B2B outreach emails & logged to sent_log.csv.`);
  };

  const total = buyers.length;
  const b2b = buyers.filter((b) => b.valid === 'Valid' && b.type === 'Business').length;
  const sent = buyers.filter((b) => b.status === 'Sent').length;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-3">
        <div className="flex flex-wrap items-center gap-2">
          <label htmlFor="sandbox-region" className="visually-hidden">Target Region</label>
          <select
            id="sandbox-region"
            value={region}
            onChange={(e) => setRegion(e.target.value)}
            className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] px-2.5 py-1.5 font-mono text-xs text-[var(--text-primary)]"
          >
            <option>Houston, Texas</option>
            <option>Dallas, Texas</option>
            <option>Los Angeles, California</option>
            <option>New York, New York</option>
          </select>
          <button
            type="button"
            onClick={handleDiscover}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--btn-solid-bg)] px-3 py-1.5 font-mono text-xs font-medium text-[var(--btn-solid-text)] hover:bg-[var(--btn-solid-hover)] cursor-pointer"
          >
            <Play className="h-3 w-3" aria-hidden="true" />
            <span>{discovered ? 'Reset Sample Scrape' : 'Find Buyers (Demo)'}</span>
          </button>
          <button
            type="button"
            onClick={handleSend}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-1.5 font-mono text-xs font-medium text-[var(--text-primary)] hover:border-[var(--border-strong)] cursor-pointer"
          >
            <Mail className="h-3 w-3" aria-hidden="true" />
            <span>{campaignRuns > 0 ? 'Re-test Duplicate Guard' : 'Send Verified B2B'}</span>
          </button>
        </div>
        <span className="font-mono text-[11px] text-[var(--text-muted)]">
          Mode: Simulated Local Backend (127.0.0.1:8000)
        </span>
      </div>

      {toast && (
        <p className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 font-mono text-xs text-emerald-700 dark:text-emerald-300" role="status">
          {toast}
        </p>
      )}

      <div className="grid grid-cols-3 gap-3">
        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-3">
          <p className="font-mono text-[11px] text-[var(--text-muted)]">Total Buyers</p>
          <p className="mt-1 font-display text-2xl font-bold text-[var(--text-primary)]">{total}</p>
        </div>
        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-3">
          <p className="font-mono text-[11px] text-[var(--text-muted)]">Verified B2B</p>
          <p className="mt-1 font-display text-2xl font-bold text-emerald-600 dark:text-emerald-400">{b2b}</p>
        </div>
        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-3">
          <p className="font-mono text-[11px] text-[var(--text-muted)]">Emails Sent</p>
          <p className="mt-1 font-display text-2xl font-bold text-sky-600 dark:text-sky-400">{sent}</p>
        </div>
      </div>

      <div className="overflow-x-auto rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)]">
        <table className="w-full text-left text-xs">
          <thead className="border-b border-[var(--border-subtle)] bg-[var(--bg-subtle)] font-mono text-[11px] uppercase text-[var(--text-muted)]">
            <tr>
              <th scope="col" className="px-3 py-2">Company</th>
              <th scope="col" className="px-3 py-2">Email</th>
              <th scope="col" className="px-3 py-2">Check</th>
              <th scope="col" className="px-3 py-2">Type</th>
              <th scope="col" className="px-3 py-2">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border-subtle)] text-[var(--text-primary)]">
            {buyers.map((row) => (
              <tr key={row.email}>
                <td className="px-3 py-2 font-medium">{row.company}</td>
                <td className="px-3 py-2 font-mono text-[11px] text-[var(--text-muted)]">{row.email}</td>
                <td className="px-3 py-2">{row.valid}</td>
                <td className="px-3 py-2">{row.type}</td>
                <td className="px-3 py-2 font-mono font-semibold">
                  {row.status === 'Sent' ? (
                    <span className="text-emerald-600 dark:text-emerald-400">Sent</span>
                  ) : (
                    row.status
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const DEMO_TRACE = [
  { step: '01 · SQLite Init', line: '[DB] SQLite initialized (autoapply.db · table: contacted_recruiters)' },
  { step: '02 · LinkedIn 24h', line: '[Scraper] Collected 3 posts for "Java Developer C2C" (past 24h)' },
  { step: '03 · Groq LLM Extract', line: 'Post 1 -> Sarah Miller (Apex Staffing · sarah.miller@apexstaffingus.com · US=true)' },
  { step: '03 · Groq LLM Extract', line: 'Post 2 -> Rahul Verma (TechBridge · rahul.verma@techbridgecorp.com · US=true)' },
  { step: '04 · Filter & Dedup', line: 'Post 3 -> IndiaTech (W2/India) skipped · US C2C candidates deduplicated' },
  { step: '05 · Gmail HTML Send', line: '[Mailer] Generated Candidate Details table + attached resume.pdf -> 2 dry-run submissions queued' },
];

function AutoApplySandbox() {
  const [stepCount, setStepCount] = useState(3);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#262626] bg-[#111318] p-3 text-white">
        <div className="flex items-center gap-2 font-mono text-xs">
          <Terminal className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
          <span>$ python main.py --demo</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setStepCount((c) => Math.min(DEMO_TRACE.length, c + 1))}
            disabled={stepCount >= DEMO_TRACE.length}
            className="rounded-lg bg-white px-3 py-1 font-mono text-xs font-semibold text-[#0a0a0a] disabled:opacity-40 cursor-pointer"
          >
            {stepCount >= DEMO_TRACE.length ? 'Pipeline Finished' : 'Step Next Log'}
          </button>
          <button
            type="button"
            onClick={() => setStepCount(1)}
            aria-label="Reset pipeline trace"
            className="inline-flex items-center gap-1 rounded-lg border border-[#333] bg-[#1c1f26] px-2.5 py-1 font-mono text-xs text-neutral-200 hover:border-white cursor-pointer"
          >
            <RotateCcw className="h-3 w-3" aria-hidden="true" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      <div className="space-y-1.5 rounded-xl border border-[#262626] bg-[#0a0a0a] p-4 font-mono text-xs text-neutral-200">
        {DEMO_TRACE.slice(0, stepCount).map((entry) => (
          <div key={entry.line} className="flex items-start gap-2.5">
            <span className="shrink-0 rounded bg-[#181818] px-1.5 py-0.5 text-[10px] text-emerald-400">
              {entry.step}
            </span>
            <span className={entry.line.includes('skipped') ? 'text-amber-300' : 'text-neutral-200'}>
              {entry.line}
            </span>
          </div>
        ))}
      </div>

      <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-3.5">
        <p className="mb-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
          Sample Extracted JSON (`extractor.py`)
        </p>
        <pre className="overflow-x-auto font-mono text-[11px] leading-relaxed text-[var(--text-primary)]">
{`{
  "Name": "Sarah Miller",
  "Company": "Apex Staffing",
  "Job": "Senior Java Developer (C2C)",
  "Email": "sarah.miller@apexstaffingus.com",
  "Skills": "Java, Spring Boot, Microservices, AWS",
  "US_based": true
}`}
        </pre>
      </div>
    </div>
  );
}

function EcoleUxSandbox() {
  const [view, setView] = useState('after');
  const [grade, setGrade] = useState('Grade VIII');
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setView('after')}
          className={`rounded-full px-3.5 py-1.5 font-mono text-xs font-semibold transition-colors cursor-pointer ${
            view === 'after'
              ? 'bg-[var(--btn-solid-bg)] text-[var(--btn-solid-text)] hover:bg-[var(--btn-solid-hover)]'
              : 'border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-muted)] hover:border-[var(--border-strong)]'
          }`}
        >
          After · Redesigned Wireframe
        </button>
        <button
          type="button"
          onClick={() => setView('before')}
          className={`rounded-full px-3.5 py-1.5 font-mono text-xs font-semibold transition-colors cursor-pointer ${
            view === 'before'
              ? 'bg-[var(--btn-solid-bg)] text-[var(--btn-solid-text)] hover:bg-[var(--btn-solid-hover)]'
              : 'border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-muted)] hover:border-[var(--border-strong)]'
          }`}
        >
          Before · UX Friction Found
        </button>
      </div>

      {view === 'before' ? (
        <div className="space-y-2.5 rounded-xl border border-rose-500/30 bg-rose-500/5 p-4 text-xs">
          <div className="flex items-start gap-2 text-rose-700 dark:text-rose-300">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <div>
              <strong>Blocking Onboarding Modal:</strong> Full-screen blurred Admission Assistant interrupts parents before reading a single headline.
            </div>
          </div>
          <div className="flex items-start gap-2 text-rose-700 dark:text-rose-300">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <div>
              <strong>Navigation &amp; Contrast Gaps:</strong> White links sit over bright sky photo; missing header Contact link &amp; footer; dead `#` parent nav items.
            </div>
          </div>
          <div className="flex items-start gap-2 text-rose-700 dark:text-rose-300">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <div>
              <strong>Incomplete Enquiry Form:</strong> Missing &ldquo;Grade Applying For (IV–XII)&rdquo; selector and Fees &amp; Admission Process link beside primary CTA.
            </div>
          </div>
        </div>
      ) : (
        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-12 sm:items-center">
            <div className="space-y-2.5 sm:col-span-7">
              <p className="font-mono text-[10px] uppercase tracking-widest text-[var(--text-muted)]">
                Dehradun · Grades IV–XII · CBSE &amp; Cambridge
              </p>
              <h2 className="font-display text-lg font-bold text-[var(--text-primary)]">
                India&apos;s Leading Girls&apos; Boarding School
              </h2>
              <p className="text-xs leading-relaxed text-[var(--text-muted)]">
                Zero blocking popup on load, crisp top navigation including direct Contact access, and immediate trust strip above the fold.
              </p>
              <div className="flex flex-wrap gap-2 pt-1 font-mono text-[10px] text-[var(--text-primary)]">
                <span className="rounded border border-[var(--border-subtle)] px-2 py-0.5">✓ 100% Residential</span>
                <span className="rounded border border-[var(--border-subtle)] px-2 py-0.5">✓ 1:8 Faculty Ratio</span>
                <span className="rounded border border-[var(--border-subtle)] px-2 py-0.5">✓ 40-Acre Campus</span>
              </div>
            </div>

            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-3 sm:col-span-5">
              <p className="mb-2 font-mono text-[11px] font-semibold text-[var(--text-primary)]">
                Admission Enquiry (2026–27)
              </p>
              <label htmlFor="ux-grade-select" className="mb-1 block font-mono text-[10px] text-[var(--text-muted)]">
                Grade Applying For (IV–XII)
              </label>
              <select
                id="ux-grade-select"
                value={grade}
                onChange={(e) => {
                  setGrade(e.target.value);
                  setSubmitted(false);
                }}
                className="mb-2.5 w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] px-2.5 py-1.5 font-mono text-xs text-[var(--text-primary)]"
              >
                <option>Grade IV</option>
                <option>Grade VI</option>
                <option>Grade VIII</option>
                <option>Grade XI</option>
              </select>
              <button
                type="button"
                onClick={() => setSubmitted(true)}
                className="w-full rounded-lg bg-[var(--btn-solid-bg)] px-3 py-2 font-mono text-xs font-semibold text-[var(--btn-solid-text)] transition-colors hover:bg-[var(--btn-solid-hover)] cursor-pointer"
              >
                {submitted ? `Callback Requested (${grade})` : 'Request a Callback (24h)'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function ProjectPreviewDialog({ project, onClose }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return undefined;

    if (project && !dialog.open) {
      dialog.showModal();
    } else if (!project && dialog.open) {
      dialog.close();
    }
    return undefined;
  }, [project]);

  // Mandatory fallback for browsers without native dialog closedby="any" (e.g. Safari)
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return undefined;

    const outside = (e) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };

    let pressedOutside = false;
    const onDown = (e) => {
      pressedOutside = outside(e);
    };
    const onUp = (e) => {
      if (pressedOutside && outside(e)) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener('pointerdown', onDown);
    dialog.addEventListener('pointerup', onUp);
    return () => {
      dialog.removeEventListener('pointerdown', onDown);
      dialog.removeEventListener('pointerup', onUp);
    };
  }, []);

  const handleCloseEvent = () => {
    if (dialogRef.current) {
      dialogRef.current.returnValue = '';
    }
    onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby={project ? 'preview-dialog-title' : undefined}
      onClose={handleCloseEvent}
      className="project-preview-dialog m-auto max-h-[88dvh] w-[min(94vw,52rem)] flex-col overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-0 text-[var(--text-primary)] shadow-2xl"
    >
      {project && (
        <>
          <div className="flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-5 py-4 sm:px-6">
            <div className="min-w-0">
              <p className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Interactive Sandbox Preview · [{project.index}]</span>
              </p>
              <h1
                id="preview-dialog-title"
                className="mt-1 font-display text-lg font-bold tracking-tight text-[var(--text-primary)] sm:text-xl"
              >
                {project.title}
              </h1>
            </div>

            <form method="dialog">
              <button
                type="submit"
                autoFocus
                aria-label="Close project preview"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-primary)] transition-colors hover:border-[#0a0a0a] cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </form>
          </div>

          <div className="flex-1 space-y-5 overflow-y-auto p-5 sm:p-6">
            {project.previewType === 'export-dashboard' && <ExportDashboardSandbox />}
            {project.previewType === 'autoapply-c2c' && <AutoApplySandbox />}
            {project.previewType === 'ecole-ux' && <EcoleUxSandbox />}

            {/* Specs & Live Space Status */}
            <div className="grid grid-cols-1 gap-3 border-t border-[var(--border-subtle)] pt-4 sm:grid-cols-2">
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-3.5">
                <p className="mb-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  Assignment Specifications
                </p>
                <ul className="space-y-1.5 text-xs">
                  {project.specs?.map((spec) => (
                    <li key={spec.label} className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[var(--text-muted)]">{spec.label}</span>
                      <span className="font-medium text-[var(--text-primary)]">{spec.value}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-3.5">
                <div>
                  <p className="mb-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                    Live Hosting Slot
                  </p>
                  <p className="text-xs leading-relaxed text-[var(--text-muted)]">
                    {project.liveUrl
                      ? 'Hosted and accessible live.'
                      : 'Space reserved in src/data/portfolioData.js (set liveUrl when deployed).'}
                  </p>
                </div>

                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center justify-center gap-1.5 rounded-full bg-[#0a0a0a] px-4 py-2 font-mono text-xs font-medium text-white"
                  >
                    <span>Open Live App</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : (
                  <div className="mt-3 inline-flex items-center gap-1.5 font-mono text-[11px] text-emerald-600 dark:text-emerald-400">
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Interactive preview active offline</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </>
      )}
    </dialog>
  );
}
