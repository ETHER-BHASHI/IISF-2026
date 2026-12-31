import { useState } from 'react';
import { Check, Copy, ExternalLink, Printer } from 'lucide-react';
import { AGENCY_TRACKS, APPLICANT, EVENT_INFO, TRL_STAGES } from '../data/deckData';
import type { DeckConfig } from '../types/deck';

interface FormSummaryViewProps {
  config: DeckConfig;
  onPrintPdf: () => void;
}

interface CopyField {
  id: string;
  label: string;
  hint?: string;
  value: string;
  multiline?: boolean;
}

export function FormSummaryView({ config, onPrintPdf }: FormSummaryViewProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const activeTrl = TRL_STAGES.find((t) => t.id === config.trlStage) ?? TRL_STAGES[1];
  const activeAgency = AGENCY_TRACKS.find((a) => a.id === config.agencyTrack) ?? AGENCY_TRACKS[0];

  const shortPitchSummary = `LayerLlama (${config.instagramHandle}) is a hands-on 3D printing learning platform and open-source robotics initiative with ${config.activeUsersLabel}. We are building modular 3D-printed robotic arms, a RepRap-inspired self-replicating DIY 3D printer, and the LayerLlama Review Port documentation hub for Indian students, makerspaces, and Atal Tinkering Labs (ATLs). Our vision is to shift labs away from costly imported black-box kits toward affordable, locally repairable hardware kits where one DIY printer can manufacture spare parts and robotic arm assemblies on-site. At IISF 2026 (Space & Robotics Track), we are showcasing our robotic arm concept, RepRap kit architecture, learning reels, and Review Port verification workflow to seek AIM/DST incubation guidance and institutional pilot partners.`;

  const visionAndAimText = `Vision: Put a self-replicating fabrication bench, a buildable robotic arm, and a clear learning platform into the hands of every Indian student, lab, and maker.\n\nCommunity Proof: Growing learning community on Instagram (${config.instagramHandle}) with ${config.activeUsersLabel} learning 3D printing tolerances, CAD basics, troubleshooting, and DIY robotics through visual reels.\n\nNITI Aayog – AIM Alignment: LayerLlama aims to provide modular Maker Kits directly to Atal Tinkering Labs (ATLs), engineering colleges, and community makerspaces — combining Explorer Arm Kits (3D-printed multi-DOF arms with open controllers and swappable toolheads), RepRap Builder Kits (locally sourceable DIY 3D printers that print their own spares), and structured Review Port build guides so educators can run repeatable, repair-capable robotics programs.`;

  const reviewPortDescription = `Alongside our hardware concepts and ${config.instagramHandle} learning reels, LayerLlama brings its Review Port — a structured inspection and review companion containing CAD/STL revision logs, print tolerance and calibration records, low-voltage wiring & thermal safety checklists, modular Bill of Materials (BOM) details, and jury/mentor feedback intake for iterative hardware improvements.${
    config.reviewPortUrl ? `\nLive Review Port URL: ${config.reviewPortUrl}` : ''
  }`;

  const fields: CopyField[] = [
    { id: 'applicant', label: 'Applicant Name', value: APPLICANT.name },
    { id: 'phone', label: 'Phone Number', value: APPLICANT.phone },
    { id: 'email', label: 'Email Address', value: APPLICANT.email },
    { id: 'venture', label: 'Venture / Startup Name', value: APPLICANT.venture },
    {
      id: 'instagram',
      label: 'Instagram & Learning Community Credentials',
      value: `${config.instagramHandle} (${APPLICANT.instagramUrl}) · ${config.activeUsersLabel}`,
    },
    {
      id: 'dpiit',
      label: 'Incorporation / DPIIT Recognition Field',
      hint: 'As instructed on the IISF 2026 form for teams not yet incorporated',
      value: APPLICANT.incorporationStatus,
    },
    { id: 'track', label: 'Frontier Technology Domain / Track', value: EVENT_INFO.track },
    {
      id: 'trl',
      label: 'Venture Stage / TRL',
      hint: 'Change this anytime in Slide 10 or Review Port tab',
      value: `${activeTrl.stageLabel}: ${activeTrl.name} (${activeTrl.range})`,
    },
    {
      id: 'agency',
      label: 'Suggested Agency Session Preference',
      value: `${activeAgency.agency} (${activeAgency.session})`,
    },
    {
      id: 'summary',
      label: 'Pitch Deck / Executive Summary (Short Abstract)',
      hint: 'Ready to paste directly into the registration form description field',
      value: shortPitchSummary,
      multiline: true,
    },
    {
      id: 'vision',
      label: 'Vision, Mission & AIM Kit Offering',
      value: visionAndAimText,
      multiline: true,
    },
    {
      id: 'reviewport',
      label: 'Review Port & Hardware Showcase Scope',
      value: reviewPortDescription,
      multiline: true,
    },
  ];

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId((curr) => (curr === id ? null : curr)), 1800);
    } catch {
      // Fallback for restricted clipboard contexts
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId((curr) => (curr === id ? null : curr)), 1800);
    }
  };

  const handleCopyAll = () => {
    const compiled = fields
      .map((field) => `${field.label}:\n${field.value}`)
      .join('\n\n');
    void handleCopy('all', compiled);
  };

  return (
    <div className="max-w-[1040px] mx-auto px-6 py-8 md:py-10 space-y-8">
      {/* Header block */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-6">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-mono text-lime-text font-medium">
            EventStrat Application Sheet · {EVENT_INFO.shortFestival}
          </p>
          <h1 className="font-display text-3xl lg:text-4xl font-bold tracking-tight text-teal-ink text-balance">
            Copy-ready responses for your IISF 2026 submission.
          </h1>
          <p className="text-sm text-ink-muted leading-relaxed">
            Tailored to the Innovation, Technology &amp; Entrepreneurship form ({EVENT_INFO.dates} · {EVENT_INFO.venue}). Export the deck as PDF (under 10 MB) and paste each section directly into the portal.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handleCopyAll}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-lg border border-line bg-white text-teal-ink hover:bg-canvas transition-colors whitespace-nowrap shrink-0"
          >
            {copiedId === 'all' ? <Check className="w-3.5 h-3.5 text-lime-text" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copiedId === 'all' ? 'Copied All' : 'Copy All Fields'}</span>
          </button>
          <button
            type="button"
            onClick={onPrintPdf}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-lg bg-teal-ink text-white hover:bg-teal-deep transition-colors whitespace-nowrap shrink-0"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Save PDF Deck</span>
          </button>
        </div>
      </div>

      {/* Submission quick reference row */}
      <div className="bg-surface-soft border border-line rounded-xl p-5 flex flex-wrap items-center justify-between gap-4 text-xs">
        <div className="space-y-1">
          <div className="font-semibold text-teal-ink">Upload Requirement (from portal)</div>
          <div className="text-ink-muted font-mono">
            Accepted: PDF / DOC / DOCX · Max file size: 10 MB · Print layout: Landscape 16:9
          </div>
        </div>
        <a
          href={EVENT_INFO.formUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-medium text-teal-ink hover:text-lime-text transition-colors whitespace-nowrap shrink-0"
        >
          <span>Open Form Portal</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>

      {/* Copyable Fields */}
      <div className="bg-white border border-line rounded-xl divide-y divide-line">
        {fields.map((field) => {
          const isCopied = copiedId === field.id;
          return (
            <div key={field.id} className="p-5 md:p-6 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div className="space-y-1.5 flex-1 min-w-0">
                <div className="flex flex-wrap items-baseline gap-2">
                  <h2 className="font-display text-sm font-bold text-teal-ink">{field.label}</h2>
                  {field.hint && (
                    <span className="text-[11px] font-mono text-ink-muted">{field.hint}</span>
                  )}
                </div>
                <p
                  className={`text-sm text-ink whitespace-pre-line ${
                    field.multiline ? 'leading-relaxed max-w-[70ch]' : 'font-mono text-[13px]'
                  }`}
                >
                  {field.value}
                </p>
              </div>
              <button
                type="button"
                onClick={() => void handleCopy(field.id, field.value)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border border-line text-teal-ink hover:bg-canvas transition-colors whitespace-nowrap shrink-0 self-start"
              >
                {isCopied ? <Check className="w-3.5 h-3.5 text-lime-text" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{isCopied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
          );
        })}
      </div>

      {/* Event contact footer */}
      <div className="text-xs text-ink-muted flex flex-wrap items-center justify-between gap-2 pt-2">
        <span>Organised by: {EVENT_INFO.organisers}</span>
        <span className="font-mono">Support: {EVENT_INFO.contactEmail}</span>
      </div>
    </div>
  );
}
