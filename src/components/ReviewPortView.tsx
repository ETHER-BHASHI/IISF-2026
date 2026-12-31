import { useState } from 'react';
import { CheckSquare, ChevronDown, ChevronUp, RotateCcw, Square, Upload } from 'lucide-react';
import {
  AGENCY_TRACKS,
  DEFAULT_CHECKLIST,
  DEFAULT_REELS,
  JURY_QUESTIONS,
  TRL_STAGES,
} from '../data/deckData';
import type { AgencyTrackId, DeckConfig, ReelItem, TrlStageId } from '../types/deck';

interface ReviewPortViewProps {
  config: DeckConfig;
  checkedIds: string[];
  onUpdateConfig: (partial: Partial<DeckConfig>) => void;
  onToggleCheck: (id: string) => void;
  onResetChecks: () => void;
}

export function ReviewPortView({
  config,
  checkedIds,
  onUpdateConfig,
  onToggleCheck,
  onResetChecks,
}: ReviewPortViewProps) {
  const [openQuestionId, setOpenQuestionId] = useState<string>(JURY_QUESTIONS[0].id);
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [uploadNotice, setUploadNotice] = useState<string | null>(null);

  const handleUpdateReel = (id: string, patch: Partial<ReelItem>) => {
    const nextReels = config.topReels.map((reel) =>
      reel.id === id ? { ...reel, ...patch } : reel,
    );
    onUpdateConfig({ topReels: nextReels });
  };

  const handleUploadReelImage = (id: string, file: File | undefined) => {
    if (!file) return;
    if (file.size > 3 * 1024 * 1024) {
      setUploadNotice('Please choose an image smaller than 3 MB so it saves reliably in your deck.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        handleUpdateReel(id, { imageUrl: reader.result });
        setUploadNotice('Screenshot updated on Slide 04 and Print PDF.');
        window.setTimeout(() => setUploadNotice(null), 2600);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleResetReels = () => {
    onUpdateConfig({ topReels: DEFAULT_REELS });
  };

  const categories = ['All', 'Hardware', 'Documentation', 'Safety', 'Jury Readiness'];
  const filteredChecklist =
    activeCategory === 'All'
      ? DEFAULT_CHECKLIST
      : DEFAULT_CHECKLIST.filter((item) => item.category === activeCategory);

  const completedCount = checkedIds.length;
  const totalCount = DEFAULT_CHECKLIST.length;

  return (
    <div className="max-w-[1200px] mx-auto px-6 py-8 md:py-10 space-y-10">
      {/* Intro heading */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-6">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-mono text-lime-text font-medium">Review Port &amp; Showcase Prep</p>
          <h1 className="font-display text-3xl lg:text-4xl font-bold tracking-tight text-teal-ink text-balance">
            Configure your deck, reels &amp; jury readiness.
          </h1>
          <p className="text-sm leading-relaxed text-ink-muted">
            Updates made here reflect immediately across all 11 pitch slides, the PDF printout, and the copy-ready IISF 2026 form summary. Changes are saved locally in your browser.
          </p>
        </div>
        <div className="text-right font-mono text-xs text-ink-muted tabular-nums">
          <div className="text-teal-ink font-semibold text-lg">
            {completedCount} / {totalCount}
          </div>
          <div>Checklist items ready</div>
        </div>
      </div>

      {/* Deck Customization Panel */}
      <section className="bg-white border border-line rounded-xl p-6 md:p-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-4">
          <h2 className="font-display text-xl font-bold text-teal-ink">
            Deck &amp; Submission Credentials
          </h2>
          <span className="text-xs font-mono text-ink-muted">Synced across all slides &amp; Form Summary</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Instagram Handle */}
          <div className="space-y-2">
            <label htmlFor="ig-handle" className="block text-xs font-mono text-teal-ink font-medium">
              Instagram Handle
            </label>
            <input
              id="ig-handle"
              type="text"
              value={config.instagramHandle}
              onChange={(e) => onUpdateConfig({ instagramHandle: e.target.value })}
              className="w-full rounded-lg border border-line bg-canvas px-3.5 py-2.5 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-teal-ink/30"
            />
          </div>

          {/* Active Learners */}
          <div className="space-y-2">
            <label htmlFor="active-users" className="block text-xs font-mono text-teal-ink font-medium">
              Active Learning Community Metric
            </label>
            <input
              id="active-users"
              type="text"
              value={config.activeUsersLabel}
              onChange={(e) => onUpdateConfig({ activeUsersLabel: e.target.value })}
              className="w-full rounded-lg border border-line bg-canvas px-3.5 py-2.5 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-teal-ink/30"
            />
          </div>

          {/* TRL Stage Selector */}
          <div className="space-y-2">
            <label htmlFor="trl-select" className="block text-xs font-mono text-teal-ink font-medium">
              Venture Stage / TRL (matches EventStrat form)
            </label>
            <select
              id="trl-select"
              value={config.trlStage}
              onChange={(e) => onUpdateConfig({ trlStage: e.target.value as TrlStageId })}
              className="w-full rounded-lg border border-line bg-canvas px-3.5 py-2.5 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-teal-ink/30"
            >
              {TRL_STAGES.map((stage) => (
                <option key={stage.id} value={stage.id}>
                  {stage.stageLabel}: {stage.name} ({stage.range})
                </option>
              ))}
            </select>
            <p className="text-xs text-ink-muted">
              {TRL_STAGES.find((t) => t.id === config.trlStage)?.description}
            </p>
          </div>

          {/* Primary Agency Preference */}
          <div className="space-y-2">
            <label htmlFor="agency-select" className="block text-xs font-mono text-teal-ink font-medium">
              Primary Agency Session Preference
            </label>
            <select
              id="agency-select"
              value={config.agencyTrack}
              onChange={(e) => onUpdateConfig({ agencyTrack: e.target.value as AgencyTrackId })}
              className="w-full rounded-lg border border-line bg-canvas px-3.5 py-2.5 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-teal-ink/30"
            >
              {AGENCY_TRACKS.map((track) => (
                <option key={track.id} value={track.id}>
                  {track.agency} — {track.session}
                </option>
              ))}
            </select>
            <p className="text-xs text-ink-muted">
              {AGENCY_TRACKS.find((a) => a.id === config.agencyTrack)?.fit}
            </p>
          </div>

          {/* Review Port Link */}
          <div className="space-y-2">
            <label htmlFor="review-port-url" className="block text-xs font-mono text-teal-ink font-medium">
              Review Port Live URL (optional, printed on Slide 07)
            </label>
            <input
              id="review-port-url"
              type="url"
              placeholder="e.g. https://layerllama.in/review-port"
              value={config.reviewPortUrl}
              onChange={(e) => onUpdateConfig({ reviewPortUrl: e.target.value })}
              className="w-full rounded-lg border border-line bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:outline-none focus:ring-2 focus:ring-teal-ink/30"
            />
          </div>

          {/* Cover Tagline */}
          <div className="space-y-2">
            <label htmlFor="cover-tagline" className="block text-xs font-mono text-teal-ink font-medium">
              Cover Slide Subtitle
            </label>
            <input
              id="cover-tagline"
              type="text"
              value={config.customTagline}
              onChange={(e) => onUpdateConfig({ customTagline: e.target.value })}
              className="w-full rounded-lg border border-line bg-canvas px-3.5 py-2.5 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-teal-ink/30"
            />
          </div>
        </div>
      </section>

      {/* Top Visited & Most Liked Reels Customizer */}
      <section className="bg-white border border-line rounded-xl p-6 md:p-8 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
          <div>
            <h2 className="font-display text-xl font-bold text-teal-ink">
              Top Visited &amp; Most Liked Reels (Slide 04)
            </h2>
            <p className="text-xs text-ink-muted mt-0.5">
              Drop in your exact Instagram reel screenshots, real views, likes, and direct links before exporting the PDF.
            </p>
          </div>
          <button
            type="button"
            onClick={handleResetReels}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-muted hover:text-teal-ink transition-colors whitespace-nowrap shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Defaults</span>
          </button>
        </div>

        {uploadNotice && (
          <div className="text-xs font-mono text-teal-ink bg-surface-soft border border-line rounded-lg px-4 py-2.5">
            {uploadNotice}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {config.topReels.map((reel) => (
            <div key={reel.id} className="border border-line rounded-xl p-4 bg-canvas/50 flex gap-4">
              <div className="w-24 shrink-0 space-y-2">
                <div className="aspect-[3/4] rounded-lg overflow-hidden border border-line bg-surface-soft">
                  <img
                    src={reel.imageUrl}
                    alt={reel.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <label className="w-full inline-flex items-center justify-center gap-1 px-2 py-1.5 rounded-md border border-line bg-white text-[10px] font-medium text-teal-ink hover:bg-surface-soft cursor-pointer whitespace-nowrap">
                  <Upload className="w-3 h-3" />
                  <span>Replace</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => handleUploadReelImage(reel.id, e.target.files?.[0])}
                  />
                </label>
              </div>

              <div className="flex-1 min-w-0 space-y-2.5">
                <div className="text-[11px] font-mono text-lime-text font-semibold">
                  {reel.rankLabel} · {reel.metricLabel}
                </div>
                <input
                  type="text"
                  value={reel.title}
                  placeholder="Reel title"
                  onChange={(e) => handleUpdateReel(reel.id, { title: e.target.value })}
                  className="w-full rounded-md border border-line bg-white px-2.5 py-1.5 text-xs font-medium text-teal-ink focus:outline-none focus:ring-2 focus:ring-teal-ink/25"
                />
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={reel.views}
                    placeholder="Views (e.g. 24.5k)"
                    onChange={(e) => handleUpdateReel(reel.id, { views: e.target.value })}
                    className="w-full rounded-md border border-line bg-white px-2.5 py-1.5 text-xs text-ink font-mono focus:outline-none focus:ring-2 focus:ring-teal-ink/25"
                  />
                  <input
                    type="text"
                    value={reel.likes}
                    placeholder="Likes (e.g. 1.8k)"
                    onChange={(e) => handleUpdateReel(reel.id, { likes: e.target.value })}
                    className="w-full rounded-md border border-line bg-white px-2.5 py-1.5 text-xs text-ink font-mono focus:outline-none focus:ring-2 focus:ring-teal-ink/25"
                  />
                </div>
                <input
                  type="url"
                  value={reel.url}
                  placeholder="https://www.instagram.com/reel/..."
                  onChange={(e) => handleUpdateReel(reel.id, { url: e.target.value })}
                  className="w-full rounded-md border border-line bg-white px-2.5 py-1.5 text-[11px] text-ink-muted font-mono focus:outline-none focus:ring-2 focus:ring-teal-ink/25"
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Two-Column Prep Grid: Checklist + Jury Q&A */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Booth Readiness Checklist */}
        <section className="lg:col-span-7 bg-white border border-line rounded-xl p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display text-xl font-bold text-teal-ink">
              IISF 2026 Booth &amp; Review Port Checklist
            </h2>
            <button
              type="button"
              onClick={onResetChecks}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-muted hover:text-teal-ink transition-colors whitespace-nowrap shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          </div>

          {/* Interactive Filter Tabs */}
          <div className="flex flex-wrap items-center gap-1 p-1 bg-canvas rounded-lg border border-line">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  activeCategory === cat
                    ? 'bg-white text-teal-ink shadow-xs'
                    : 'text-ink-muted hover:text-teal-ink'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Items */}
          <ul className="divide-y divide-line border-t border-line">
            {filteredChecklist.map((item) => {
              const checked = checkedIds.includes(item.id);
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onToggleCheck(item.id)}
                    className="w-full py-3.5 px-2 flex items-start gap-3 text-left hover:bg-canvas/60 transition-colors rounded-md"
                  >
                    {checked ? (
                      <CheckSquare className="w-4 h-4 text-lime-text mt-0.5 shrink-0" />
                    ) : (
                      <Square className="w-4 h-4 text-ink-muted mt-0.5 shrink-0" />
                    )}
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className={`text-sm font-semibold ${checked ? 'line-through text-ink-muted' : 'text-teal-ink'}`}>
                          {item.label}
                        </span>
                        <span className="text-[11px] font-mono text-ink-muted whitespace-nowrap">
                          {item.category}
                        </span>
                      </div>
                      <p className="text-xs leading-relaxed text-ink-muted mt-0.5">
                        {item.detail}
                      </p>
                    </div>
                  </button>
                </li>
              );
            })}
          </ul>
        </section>

        {/* Jury Q&A Prep */}
        <section className="lg:col-span-5 bg-white border border-line rounded-xl p-6 space-y-4">
          <div className="border-b border-line pb-3">
            <h2 className="font-display text-xl font-bold text-teal-ink">
              Likely Jury Q&amp;A Prep
            </h2>
            <p className="text-xs text-ink-muted mt-1">
              Grounded talking points for DST, NITI Aayog-AIM, and BIRAC reviewers.
            </p>
          </div>

          <div className="divide-y divide-line">
            {JURY_QUESTIONS.map((item) => {
              const isOpen = openQuestionId === item.id;
              return (
                <div key={item.id} className="py-3">
                  <button
                    type="button"
                    onClick={() => setOpenQuestionId(isOpen ? '' : item.id)}
                    className="w-full flex items-start justify-between gap-3 text-left"
                  >
                    <div className="space-y-1">
                      <span className="text-[11px] font-mono text-lime-text font-medium">
                        {item.focus}
                      </span>
                      <p className="text-sm font-semibold text-teal-ink leading-snug">
                        {item.question}
                      </p>
                    </div>
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 text-ink-muted mt-1 shrink-0" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-ink-muted mt-1 shrink-0" />
                    )}
                  </button>
                  {isOpen && (
                    <p className="text-xs leading-relaxed text-ink-muted mt-2.5 pr-4">
                      {item.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
