import { useCallback, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, Minimize2, Printer } from 'lucide-react';
import { FormSummaryView } from './components/FormSummaryView';
import { PosterView } from './components/PosterView';
import { ReviewPortView } from './components/ReviewPortView';
import { DeckSlide } from './components/Slides';
import { APPLICANT, DEFAULT_REELS, EVENT_INFO, SLIDE_META } from './data/deckData';
import type { ActiveView, DeckConfig, TrlStageId } from './types/deck';

const CONFIG_STORAGE_KEY = 'layerllama_iisf2026_config_v2';
const CHECKLIST_STORAGE_KEY = 'layerllama_iisf2026_checklist_v1';

const DEFAULT_CONFIG: DeckConfig = {
  trlStage: 'trl-4-5',
  agencyTrack: 'aim',
  reviewPortUrl: '',
  customTagline:
    'A hands-on 3D printing learning platform (1.7k+ active users) expanding into modular robotic arms, RepRap DIY 3D printers, and repairable maker kits for Indian labs and ATLs.',
  instagramHandle: APPLICANT.instagramHandle,
  activeUsersLabel: APPLICANT.activeLearners,
  topReels: DEFAULT_REELS,
};

const NAV_ITEMS: { id: ActiveView; label: string }[] = [
  { id: 'deck', label: 'Deck' },
  { id: 'all', label: 'All Slides' },
  { id: 'poster', label: 'Poster' },
  { id: 'review', label: 'Review Port' },
  { id: 'summary', label: 'Form Summary' },
];

export default function App() {
  const [activeView, setActiveView] = useState<ActiveView>('poster');
  const [currentSlide, setCurrentSlide] = useState<number>(0);
  const [isPresenting, setIsPresenting] = useState<boolean>(false);

  const [config, setConfig] = useState<DeckConfig>(() => {
    try {
      const saved = window.localStorage.getItem(CONFIG_STORAGE_KEY);
      if (saved) {
        return { ...DEFAULT_CONFIG, ...JSON.parse(saved) } as DeckConfig;
      }
    } catch {
      // Ignore storage errors
    }
    return DEFAULT_CONFIG;
  });

  const [checkedIds, setCheckedIds] = useState<string[]>(() => {
    try {
      const saved = window.localStorage.getItem(CHECKLIST_STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved) as string[];
      }
    } catch {
      // Ignore storage errors
    }
    return ['chk-arm-parts', 'chk-reprap-bom'];
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(CONFIG_STORAGE_KEY, JSON.stringify(config));
    } catch {
      // Ignore storage errors
    }
  }, [config]);

  useEffect(() => {
    try {
      window.localStorage.setItem(CHECKLIST_STORAGE_KEY, JSON.stringify(checkedIds));
    } catch {
      // Ignore storage errors
    }
  }, [checkedIds]);

  const goPrev = useCallback(() => {
    setCurrentSlide((prev) => Math.max(0, prev - 1));
  }, []);

  const goNext = useCallback(() => {
    setCurrentSlide((prev) => Math.min(SLIDE_META.length - 1, prev + 1));
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const isEditing =
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.tagName === 'SELECT';
      if (isEditing) return;

      if (activeView === 'deck' || isPresenting) {
        if (event.key === 'ArrowRight' || event.key === 'PageDown' || event.key === ' ') {
          event.preventDefault();
          goNext();
        } else if (event.key === 'ArrowLeft' || event.key === 'PageUp') {
          event.preventDefault();
          goPrev();
        }
      }

      if (event.key === 'Escape' && isPresenting) {
        setIsPresenting(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeView, isPresenting, goNext, goPrev]);

  const handleUpdateConfig = (partial: Partial<DeckConfig>) => {
    setConfig((prev) => ({ ...prev, ...partial }));
  };

  const handleSelectTrl = (trlStage: TrlStageId) => {
    handleUpdateConfig({ trlStage });
  };

  const handleToggleCheck = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const handleResetChecks = () => {
    setCheckedIds([]);
  };

  const handlePrintPdf = () => {
    if (isPresenting) {
      setIsPresenting(false);
      window.setTimeout(() => window.print(), 120);
      return;
    }
    window.print();
  };

  const activeMeta = SLIDE_META[currentSlide];

  return (
    <div className="min-h-screen flex flex-col bg-canvas text-ink">
      {/* Screen Top Bar — Strict 3-zone contract */}
      {!isPresenting && (
        <header className="no-print sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-line">
          <div className="max-w-[1440px] mx-auto px-5 md:px-8 h-16 flex items-center justify-between gap-8">
            {/* Zone 1: Single text element wordmark */}
            <button
              type="button"
              onClick={() => setActiveView('deck')}
              className="font-display text-xl font-bold tracking-tight text-teal-ink whitespace-nowrap shrink-0"
            >
              Layer<span className="text-lime-brand">Llama</span>
            </button>

            {/* Zone 2: 4 clean single-line text nav links */}
            <nav
              aria-label="Primary sections"
              className="flex items-center gap-5 md:gap-7 overflow-x-auto"
            >
              {NAV_ITEMS.map((item) => {
                const active = activeView === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveView(item.id)}
                    className={`relative py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'text-teal-ink'
                        : 'text-ink-muted hover:text-teal-ink'
                    }`}
                  >
                    {item.label}
                    {active && (
                      <span
                        aria-hidden="true"
                        className="absolute left-0 right-0 bottom-0 h-[2px] bg-lime-brand"
                      />
                    )}
                  </button>
                );
              })}
            </nav>

            {/* Zone 3: 1 primary action */}
            <button
              type="button"
              onClick={handlePrintPdf}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-lg bg-teal-ink text-white hover:bg-teal-deep transition-colors whitespace-nowrap shrink-0"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print PDF</span>
            </button>
          </div>
        </header>
      )}

      {/* Fullscreen Presentation Overlay */}
      {isPresenting && (
        <div className="no-print fixed inset-0 z-50 bg-teal-deep flex flex-col justify-between p-4 md:p-8">
          <div className="flex items-center justify-between text-white/80 text-xs font-mono">
            <div className="flex items-center gap-2">
              <span className="text-white font-semibold">LayerLlama</span>
              <span aria-hidden="true">·</span>
              <span>{EVENT_INFO.shortFestival}</span>
              <span aria-hidden="true">·</span>
              <span>{EVENT_INFO.track}</span>
            </div>
            <button
              type="button"
              onClick={() => setIsPresenting(false)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-white/25 text-white hover:bg-white/10 transition-colors whitespace-nowrap shrink-0"
            >
              <Minimize2 className="w-3.5 h-3.5" />
              <span>Exit</span>
            </button>
          </div>

          <div className="flex-1 min-h-0 flex items-center justify-center my-4">
            <div key={currentSlide} className="w-full max-w-[1260px] slide-enter">
              <DeckSlide
                index={currentSlide}
                config={config}
                checkedIds={checkedIds}
                onSelectTrl={handleSelectTrl}
                interactive
              />
            </div>
          </div>

          <div className="flex items-center justify-between gap-4 text-xs text-white/80">
            <button
              type="button"
              onClick={goPrev}
              disabled={currentSlide === 0}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-white/20 text-white hover:bg-white/10 disabled:opacity-35 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Previous</span>
            </button>

            <div className="font-mono tabular-nums text-center">
              <span className="text-lime-bright font-semibold">{activeMeta.number}</span>
              <span> / {SLIDE_META.length}</span>
              <span className="hidden sm:inline text-white/60"> · {activeMeta.shortTitle}</span>
            </div>

            <button
              type="button"
              onClick={goNext}
              disabled={currentSlide === SLIDE_META.length - 1}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-white/20 text-white hover:bg-white/10 disabled:opacity-35 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0"
            >
              <span>Next</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Main Screen Content */}
      <main className="no-print flex-1">
        {activeView === 'deck' && (
          <div className="max-w-[1240px] mx-auto px-5 md:px-8 py-6 md:py-8 space-y-5">
            {/* Active Slide Stage */}
            <div key={currentSlide} className="slide-enter">
              <DeckSlide
                index={currentSlide}
                config={config}
                checkedIds={checkedIds}
                onSelectTrl={handleSelectTrl}
                interactive
              />
            </div>

            {/* Compact Slide Controls Bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 bg-white border border-line rounded-xl px-4 py-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={goPrev}
                  disabled={currentSlide === 0}
                  className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium rounded-lg border border-line text-teal-ink hover:bg-canvas disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  <span>Previous</span>
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  disabled={currentSlide === SLIDE_META.length - 1}
                  className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium rounded-lg bg-teal-ink text-white hover:bg-teal-deep disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Next</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="text-xs font-mono text-ink-muted tabular-nums">
                <span className="text-teal-ink font-semibold">{activeMeta.number}</span>
                <span> / {SLIDE_META.length}</span>
                <span aria-hidden="true"> · </span>
                <span className="text-ink font-sans font-medium">{activeMeta.shortTitle}</span>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setIsPresenting(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-line text-teal-ink hover:bg-canvas transition-colors whitespace-nowrap shrink-0"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span>Present</span>
                </button>
              </div>
            </div>

            {/* Slide Chapter Navigation Rail */}
            <div
              aria-label="Slide index"
              className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 xl:grid-cols-11 gap-2"
            >
              {SLIDE_META.map((slide) => {
                const isActive = slide.index === currentSlide;
                return (
                  <button
                    key={slide.number}
                    type="button"
                    onClick={() => setCurrentSlide(slide.index)}
                    className={`text-left px-3 py-2.5 rounded-lg border transition-colors ${
                      isActive
                        ? 'bg-teal-ink text-white border-teal-ink'
                        : 'bg-white text-ink border-line hover:border-teal-mid'
                    }`}
                  >
                    <div
                      className={`font-mono text-[10px] tabular-nums ${
                        isActive ? 'text-lime-bright font-semibold' : 'text-ink-muted'
                      }`}
                    >
                      {slide.number}
                    </div>
                    <div className="text-xs font-medium truncate mt-0.5">{slide.shortTitle}</div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {activeView === 'all' && (
          <div className="max-w-[1160px] mx-auto px-5 md:px-8 py-8 space-y-8">
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-5">
              <div className="space-y-1.5">
                <p className="text-xs font-mono text-lime-text font-medium">Full Deck Preview</p>
                <h1 className="font-display text-3xl font-bold tracking-tight text-teal-ink">
                  All {SLIDE_META.length} Slides — IISF 2026 Robotics Track
                </h1>
              </div>
              <p className="text-xs text-ink-muted font-mono">
                Click Print PDF in the header to export landscape A4/16:9 PDF
              </p>
            </div>
            <div className="space-y-8">
              {SLIDE_META.map((slide) => (
                <DeckSlide
                  key={slide.number}
                  index={slide.index}
                  config={config}
                  checkedIds={checkedIds}
                  onSelectTrl={handleSelectTrl}
                  interactive
                />
              ))}
            </div>
          </div>
        )}

        {activeView === 'poster' && <PosterView config={config} />}

        {activeView === 'review' && (
          <ReviewPortView
            config={config}
            checkedIds={checkedIds}
            onUpdateConfig={handleUpdateConfig}
            onToggleCheck={handleToggleCheck}
            onResetChecks={handleResetChecks}
          />
        )}

        {activeView === 'summary' && (
          <FormSummaryView config={config} onPrintPdf={handlePrintPdf} />
        )}
      </main>

      {/* Quiet Screen Footer */}
      {!isPresenting && (
        <footer className="no-print border-t border-line bg-white mt-auto">
          <div className="max-w-[1440px] mx-auto px-5 md:px-8 py-4 flex flex-wrap items-center justify-between gap-3 text-xs text-ink-muted">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-medium text-teal-ink">LayerLlama</span>
              <span aria-hidden="true">·</span>
              <span>{EVENT_INFO.shortFestival} · {EVENT_INFO.track}</span>
              <span aria-hidden="true">·</span>
              <span>{EVENT_INFO.venue}</span>
            </div>
            <div className="font-mono text-[11px]">
              Use ← / → keys in Deck view · Print PDF saves all {SLIDE_META.length} slides
            </div>
          </div>
        </footer>
      )}

      {/* Hidden Print-Only Full 10-Slide Deck for reliable PDF export from any view */}
      <div className="hidden print-only-deck">
        {SLIDE_META.map((slide) => (
          <DeckSlide
            key={`print-${slide.number}`}
            index={slide.index}
            config={config}
            checkedIds={checkedIds}
            interactive={false}
          />
        ))}
      </div>
    </div>
  );
}
