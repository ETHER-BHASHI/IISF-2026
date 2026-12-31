import type { ReactNode } from 'react';
import { APPLICANT, EVENT_INFO, SLIDE_META } from '../data/deckData';

interface SlideFrameProps {
  slideIndex: number;
  variant?: 'light' | 'dark' | 'blueprint';
  children: ReactNode;
  hideChrome?: boolean;
  className?: string;
}

export function SlideFrame({
  slideIndex,
  variant = 'light',
  children,
  hideChrome = false,
  className = '',
}: SlideFrameProps) {
  const meta = SLIDE_META[slideIndex];
  const isDark = variant === 'dark';

  const surfaceClass = isDark
    ? 'bg-teal-deep text-white blueprint-grid-dark'
    : variant === 'blueprint'
      ? 'bg-white text-ink blueprint-grid'
      : 'bg-white text-ink';

  const ruleClass = isDark ? 'border-white/14' : 'border-line';
  const mutedClass = isDark ? 'text-white/70' : 'text-ink-muted';
  const accentTextClass = isDark ? 'text-lime-bright' : 'text-lime-text';

  return (
    <section
      aria-label={`Slide ${meta.number}: ${meta.shortTitle}`}
      className={`print-slide relative w-full aspect-[16/9] overflow-hidden rounded-xl border ${ruleClass} ${surfaceClass} shadow-sm flex flex-col justify-between ${className}`}
    >
      {/* Top quiet slide index strip */}
      {!hideChrome && (
        <div
          className={`flex items-center justify-between px-8 md:px-12 pt-5 pb-3 border-b ${ruleClass} shrink-0`}
        >
          <div className="flex items-center gap-2.5 text-[11px] font-mono tracking-wide whitespace-nowrap">
            <span className={`font-semibold ${accentTextClass} tabular-nums`}>
              {meta.number}
            </span>
            <span className={mutedClass} aria-hidden="true">/</span>
            <span className={mutedClass}>{meta.section}</span>
          </div>
          <div className={`flex items-center gap-2 text-[11px] font-mono ${mutedClass} whitespace-nowrap`}>
            <span className={isDark ? 'text-white/90 font-medium' : 'text-teal-ink font-medium'}>
              {APPLICANT.venture}
            </span>
            <span aria-hidden="true">·</span>
            <span>{EVENT_INFO.shortFestival}</span>
            <span aria-hidden="true">·</span>
            <span>{EVENT_INFO.track}</span>
          </div>
        </div>
      )}

      {/* Main content area */}
      <div className={`flex-1 min-h-0 flex flex-col ${hideChrome ? 'p-8 md:p-12' : 'px-8 md:px-12 py-6 md:py-7'}`}>
        {children}
      </div>

      {/* Bottom editorial footer bar */}
      {!hideChrome && (
        <div
          className={`flex items-center justify-between px-8 md:px-12 py-3 border-t ${ruleClass} text-[11px] ${mutedClass} shrink-0`}
        >
          <div className="flex items-center gap-2 truncate">
            <span>{EVENT_INFO.programme}</span>
            <span aria-hidden="true">·</span>
            <span className="truncate">{EVENT_INFO.organisers}</span>
          </div>
          <div className="font-mono tabular-nums whitespace-nowrap shrink-0 ml-4">
            <span className={isDark ? 'text-white/90' : 'text-teal-ink'}>{meta.number}</span>
            <span> / {SLIDE_META.length}</span>
          </div>
        </div>
      )}

      {/* Subtle thin progress hairline along bottom edge */}
      <div className={`h-[3px] w-full shrink-0 ${isDark ? 'bg-white/10' : 'bg-surface-soft'}`}>
        <div
          className={isDark ? 'h-full bg-lime-bright' : 'h-full bg-lime-brand'}
          style={{ width: `${((slideIndex + 1) / SLIDE_META.length) * 100}%` }}
        />
      </div>
    </section>
  );
}
