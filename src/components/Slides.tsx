import { useState } from 'react';
import {
  AGENCY_TRACKS,
  APPLICANT,
  EVENT_INFO,
  KIT_TIERS,
  LOGO_PATH,
  ROADMAP_PHASES,
  TRL_STAGES,
} from '../data/deckData';
import type { DeckConfig, TrlStageId } from '../types/deck';
import {
  EcosystemFlywheel,
  RepRapPrinterSchematic,
  RoboticArmSchematic,
} from './Schematics';
import { SlideFrame } from './SlideFrame';
import { Check, Layers } from 'lucide-react';

interface SlideProps {
  index: number;
  config: DeckConfig;
  checkedIds: string[];
  onSelectTrl?: (trl: TrlStageId) => void;
  interactive?: boolean;
}

function LogoMark({ className = '' }: { className?: string }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className={`flex flex-col items-center justify-center bg-surface-soft rounded-xl border border-line p-6 ${className}`}>
        <Layers className="w-12 h-12 text-teal-ink mb-2" />
        <span className="font-display text-2xl font-bold text-teal-ink">
          Layer<span className="text-lime-brand">Llama</span>
        </span>
      </div>
    );
  }

  return (
    <img
      src={LOGO_PATH}
      alt="LayerLlama official logo — teal and lime layered llama illustration"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`object-contain mix-blend-multiply select-none ${className}`}
    />
  );
}

export function DeckSlide({ index, config, checkedIds, onSelectTrl, interactive = true }: SlideProps) {
  const activeTrl = TRL_STAGES.find((t) => t.id === config.trlStage) ?? TRL_STAGES[1];
  const activeAgency = AGENCY_TRACKS.find((a) => a.id === config.agencyTrack) ?? AGENCY_TRACKS[0];

  switch (index) {
    case 0:
      return (
        <SlideFrame slideIndex={0} variant="blueprint" hideChrome>
          <div className="h-full flex flex-col justify-between">
            {/* Top metadata line */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-4 text-xs font-mono text-ink-muted">
              <div className="flex items-center gap-2">
                <span className="text-teal-ink font-semibold">{EVENT_INFO.shortFestival}</span>
                <span aria-hidden="true">·</span>
                <span>{EVENT_INFO.programme}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-lime-text font-semibold">{EVENT_INFO.track}</span>
                <span aria-hidden="true">·</span>
                <span>{EVENT_INFO.dates}</span>
              </div>
            </div>

            {/* Asymmetric split hero */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center my-auto py-4">
              <div className="md:col-span-7 flex flex-col justify-center space-y-5">
                <p className="text-xs font-mono tracking-wide text-lime-text font-medium">
                  Selection Pitch Deck · {APPLICANT.incorporationStatus}
                </p>
                <h1 className="font-display text-4xl lg:text-[3.35rem] leading-[1.06] font-bold tracking-tight text-teal-ink text-balance">
                  Open Robotics &amp; RepRap Maker Kits for India
                </h1>
                <p className="text-base lg:text-lg leading-relaxed text-ink-muted max-w-xl">
                  {config.customTagline}
                </p>
                <div className="pt-2 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-mono text-ink-muted">
                  <span>
                    <strong className="text-teal-ink font-semibold">Applicant:</strong> {APPLICANT.name}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>
                    <strong className="text-teal-ink font-semibold">Declared Stage:</strong> {activeTrl.stageLabel} ({activeTrl.range})
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>
                    <strong className="text-teal-ink font-semibold">Focus:</strong> {activeAgency.agency}
                  </span>
                </div>
              </div>

              <div className="md:col-span-5 flex flex-col items-center justify-center bg-white border border-line rounded-xl p-6 lg:p-8 shadow-sm">
                <LogoMark className="w-full max-w-[260px] h-auto max-h-[250px]" />
                <div className="mt-3 pt-3 border-t border-line w-full text-center text-[11px] font-mono text-ink-muted">
                  3D Printing · Robotic Arms · Review Port
                </div>
              </div>
            </div>

            {/* Bottom organiser & venue ribbon */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line pt-4 text-xs text-ink-muted">
              <div className="flex items-center gap-2">
                <span className="font-medium text-teal-ink">{EVENT_INFO.venue}</span>
                <span aria-hidden="true">·</span>
                <span>{EVENT_INFO.programmeTheme}</span>
              </div>
              <div className="font-mono text-[11px]">
                Organised by <span className="text-teal-ink font-medium">{EVENT_INFO.organisers}</span>
              </div>
            </div>
          </div>
        </SlideFrame>
      );

    case 1:
      return (
        <SlideFrame slideIndex={1} variant="light">
          <div className="h-full flex flex-col justify-between gap-6">
            <div className="max-w-3xl space-y-2.5">
              <p className="text-xs font-mono text-lime-text font-medium">The Challenge</p>
              <h2 className="font-display text-3xl lg:text-[2.45rem] font-bold leading-[1.12] tracking-tight text-teal-ink text-balance">
                Maker labs buy closed boxes instead of learning how machines are built.
              </h2>
              <p className="text-sm lg:text-base text-ink-muted max-w-2xl leading-relaxed">
                Across schools, Atal Tinkering Labs, and engineering colleges, students rarely get to fabricate, repair, and modify the robotics hardware they study.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-4 border-t border-line flex-1 items-stretch">
              <div className="flex flex-col justify-between py-2">
                <div className="space-y-3">
                  <span className="font-mono text-xs font-semibold text-lime-text tabular-nums">01</span>
                  <h3 className="font-display text-xl font-semibold text-teal-ink">
                    Costly Imported Hardware
                  </h3>
                  <p className="text-sm leading-relaxed text-ink-muted">
                    Proprietary desktop arms and closed 3D printers strain institutional budgets, limiting hands-on bench access for Tier-2 and Tier-3 student cohorts.
                  </p>
                </div>
                <p className="text-xs font-mono text-teal-mid pt-4 border-t border-line/70">
                  Barrier: Price per student bench
                </p>
              </div>

              <div className="flex flex-col justify-between py-2 md:border-l md:border-line md:pl-8">
                <div className="space-y-3">
                  <span className="font-mono text-xs font-semibold text-lime-text tabular-nums">02</span>
                  <h3 className="font-display text-xl font-semibold text-teal-ink">
                    Black-Box Breakdowns
                  </h3>
                  <p className="text-sm leading-relaxed text-ink-muted">
                    When a gear, bracket, or gripper snaps, labs wait weeks for imported spares. Machines sit idle instead of becoming a repair learning moment.
                  </p>
                </div>
                <p className="text-xs font-mono text-teal-mid pt-4 border-t border-line/70">
                  Barrier: No local spare reproduction
                </p>
              </div>

              <div className="flex flex-col justify-between py-2 md:border-l md:border-line md:pl-8">
                <div className="space-y-3">
                  <span className="font-mono text-xs font-semibold text-lime-text tabular-nums">03</span>
                  <h3 className="font-display text-xl font-semibold text-teal-ink">
                    Scattered Documentation
                  </h3>
                  <p className="text-sm leading-relaxed text-ink-muted">
                    Open-source STL files exist online, but educators lack a structured review workflow verifying print tolerances, wiring safety, and step-by-step build quality.
                  </p>
                </div>
                <p className="text-xs font-mono text-teal-mid pt-4 border-t border-line/70">
                  Barrier: Unverified open builds
                </p>
              </div>
            </div>

            <div className="bg-surface-soft border border-line rounded-lg px-5 py-3.5 flex flex-wrap items-center justify-between gap-3 text-xs">
              <span className="font-medium text-teal-ink">
                Gap addressed for IISF 2026: Moving India&apos;s classrooms from passive consumers to repair-capable hardware builders.
              </span>
              <span className="font-mono text-ink-muted">DST · NITI Aayog-AIM · BIRAC</span>
            </div>
          </div>
        </SlideFrame>
      );

    case 2:
      return (
        <SlideFrame slideIndex={2} variant="dark">
          <div className="h-full flex flex-col justify-between gap-6">
            <div className="space-y-2">
              <p className="text-xs font-mono text-lime-bright font-medium">
                Vision, Mission &amp; Atal Innovation Mission (AIM) Fit
              </p>
              <blockquote className="font-display text-2xl sm:text-3xl lg:text-[2.4rem] font-semibold leading-[1.18] tracking-tight text-white max-w-4xl text-balance">
                &ldquo;Put a self-replicating fabrication bench and a buildable robotic arm into the hands of every Indian student, lab, and maker.&rdquo;
              </blockquote>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-7 pt-6 border-t border-white/15">
              <div className="space-y-2.5">
                <span className="font-mono text-xs text-lime-bright">01 · Vision</span>
                <h3 className="font-display text-lg font-semibold text-white">
                  Local Fabrication Freedom
                </h3>
                <p className="text-sm leading-relaxed text-white/75">
                  Enable Indian learners to print their own structural parts, customize robotic manipulators, and iterate prototypes without waiting on imported black boxes.
                </p>
              </div>

              <div className="space-y-2.5 md:border-l md:border-white/15 md:pl-7">
                <span className="font-mono text-xs text-lime-bright">02 · Mission</span>
                <h3 className="font-display text-lg font-semibold text-white">
                  Open, Repairable Hardware Kits
                </h3>
                <p className="text-sm leading-relaxed text-white/75">
                  Pair RepRap-inspired DIY 3D printers and modular 3D-printed robotic arms with transparent Bills of Materials and our Review Port documentation hub.
                </p>
              </div>

              <div className="space-y-2.5 md:border-l md:border-white/15 md:pl-7">
                <span className="font-mono text-xs text-lime-bright">03 · AIM Kit Strategy</span>
                <h3 className="font-display text-lg font-semibold text-white">
                  Supplying Kits to Labs &amp; ATLs
                </h3>
                <p className="text-sm leading-relaxed text-white/75">
                  Directly equip Atal Tinkering Labs, incubators, and colleges with affordable, teacher-friendly robotics kits backed by clear assembly reviews and spares.
                </p>
              </div>
            </div>

            <div className="border-t border-white/15 pt-4 flex flex-wrap items-center justify-between gap-4 text-xs text-white/75">
              <span>Built by <strong className="text-white">{APPLICANT.name}</strong> · LayerLlama</span>
              <span className="font-mono text-lime-bright">
                Goal: From Lab Bench to Indigenous Maker Enterprise
              </span>
            </div>
          </div>
        </SlideFrame>
      );

    case 3:
      return (
        <SlideFrame slideIndex={3} variant="light">
          <div className="h-full flex flex-col justify-between gap-6">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="space-y-2 max-w-2xl">
                <p className="text-xs font-mono text-lime-text font-medium">The LayerLlama Ecosystem</p>
                <h2 className="font-display text-3xl lg:text-[2.35rem] font-bold leading-[1.12] tracking-tight text-teal-ink text-balance">
                  One printer builds the arms. One port reviews every build.
                </h2>
              </div>
              <LogoMark className="w-20 h-20 hidden sm:block shrink-0" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 flex-1 items-stretch">
              <div className="bg-surface-soft border border-line rounded-xl p-6 flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="text-xs font-mono text-lime-text font-semibold">Pillar 01</div>
                  <h3 className="font-display text-xl font-bold text-teal-ink">
                    LayerLlama Review Port
                  </h3>
                  <p className="text-sm leading-relaxed text-ink-muted">
                    Structured inspection and review hub accompanying every hardware kit — organizing CAD/STL versions, print calibration logs, assembly steps, and jury/peer review notes.
                  </p>
                </div>
                <ul className="mt-5 pt-4 border-t border-line space-y-1.5 text-xs text-teal-ink font-medium">
                  <li>Tolerance &amp; print-layer records</li>
                  <li>Guided safety &amp; wiring sign-off</li>
                  <li>Feedback loop for open revisions</li>
                </ul>
              </div>

              <div className="bg-surface-soft border border-line rounded-xl p-6 flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="text-xs font-mono text-lime-text font-semibold">Pillar 02</div>
                  <h3 className="font-display text-xl font-bold text-teal-ink">
                    RepRap-Class DIY 3D Printer
                  </h3>
                  <p className="text-sm leading-relaxed text-ink-muted">
                    An approachable, open-frame DIY 3D printer inspired by the RepRap ethos — engineered to use locally sourced extrusions, steppers, and self-printable replacement brackets.
                  </p>
                </div>
                <ul className="mt-5 pt-4 border-t border-line space-y-1.5 text-xs text-teal-ink font-medium">
                  <li>Self-reproducing structural parts</li>
                  <li>Indian off-the-shelf component BOM</li>
                  <li>Accessible maintenance for labs</li>
                </ul>
              </div>

              <div className="bg-surface-soft border border-line rounded-xl p-6 flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="text-xs font-mono text-lime-text font-semibold">Pillar 03</div>
                  <h3 className="font-display text-xl font-bold text-teal-ink">
                    3D-Printed Robotic Arm
                  </h3>
                  <p className="text-sm leading-relaxed text-ink-muted">
                    Modular desktop robotic arm engineered specifically for FDM 3D printing — empowering students to print linkages, mount actuators, program kinematics, and swap end-effectors.
                  </p>
                </div>
                <ul className="mt-5 pt-4 border-t border-line space-y-1.5 text-xs text-teal-ink font-medium">
                  <li>Printable links &amp; bearing seats</li>
                  <li>Standard open microcontroller stack</li>
                  <li>Gripper, pen &amp; sensor mounts</li>
                </ul>
              </div>
            </div>

            <p className="text-xs font-mono text-ink-muted text-center">
              Closed-loop synergy: DIY Printer → Prints Arm Links &amp; Spares → Validated on Review Port → Packaged as Maker Kits
            </p>
          </div>
        </SlideFrame>
      );

    case 4:
      return (
        <SlideFrame slideIndex={4} variant="blueprint">
          <div className="h-full flex flex-col justify-between gap-4">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="space-y-1.5">
                <p className="text-xs font-mono text-lime-text font-medium">Hardware Architecture</p>
                <h2 className="font-display text-2xl lg:text-[2.15rem] font-bold tracking-tight text-teal-ink">
                  Modular Robotic Arm &amp; RepRap DIY Printer Blueprints
                </h2>
              </div>
              <span className="text-[11px] font-mono text-ink-muted">
                Conceptual architecture · Roadmap specs
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 flex-1 min-h-0 items-stretch">
              {/* Left: Robotic Arm */}
              <div className="bg-white border border-line rounded-xl p-4 lg:p-5 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between border-b border-line pb-2 mb-2">
                    <h3 className="font-display text-base font-bold text-teal-ink">
                      Printable Modular Robotic Arm
                    </h3>
                    <span className="text-[11px] font-mono text-lime-text">FDM-First Design</span>
                  </div>
                  <RoboticArmSchematic className="w-full h-auto max-h-[210px]" />
                </div>
                <dl className="grid grid-cols-2 gap-x-4 gap-y-2 pt-3 border-t border-line text-[11px]">
                  <div>
                    <dt className="font-mono text-ink-muted">Structure</dt>
                    <dd className="font-medium text-teal-ink">3D-printed truss links (PLA+/PETG)</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-ink-muted">Actuation</dt>
                    <dd className="font-medium text-teal-ink">Standard servo / stepper joints</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-ink-muted">Controller</dt>
                    <dd className="font-medium text-teal-ink">Arduino / ESP32 open firmware</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-ink-muted">End-Effectors</dt>
                    <dd className="font-medium text-teal-ink">Gripper · Pen · Light sensor</dd>
                  </div>
                </dl>
              </div>

              {/* Right: RepRap DIY Printer */}
              <div className="bg-white border border-line rounded-xl p-4 lg:p-5 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between border-b border-line pb-2 mb-2">
                    <h3 className="font-display text-base font-bold text-teal-ink">
                      RepRap-Inspired DIY 3D Printer
                    </h3>
                    <span className="text-[11px] font-mono text-lime-text">Self-Replicating</span>
                  </div>
                  <RepRapPrinterSchematic className="w-full h-auto max-h-[210px]" />
                </div>
                <dl className="grid grid-cols-2 gap-x-4 gap-y-2 pt-3 border-t border-line text-[11px]">
                  <div>
                    <dt className="font-mono text-ink-muted">Frame</dt>
                    <dd className="font-medium text-teal-ink">Extrusion rails + printed brackets</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-ink-muted">Sourcing</dt>
                    <dd className="font-medium text-teal-ink">Local Indian off-the-shelf BOM</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-ink-muted">Repairability</dt>
                    <dd className="font-medium text-teal-ink">Prints its own spare mounts</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-ink-muted">Safety</dt>
                    <dd className="font-medium text-teal-ink">Low-voltage protected electronics</dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </SlideFrame>
      );

    case 5: {
      const readinessCount = checkedIds.length;
      return (
        <SlideFrame slideIndex={5} variant="light">
          <div className="h-full flex flex-col justify-between gap-5">
            <div className="max-w-3xl space-y-2">
              <p className="text-xs font-mono text-lime-text font-medium">Review Port &amp; Showcase Readiness</p>
              <h2 className="font-display text-3xl lg:text-[2.3rem] font-bold leading-[1.12] tracking-tight text-teal-ink text-balance">
                Every hardware build ships with a verifiable Review Port.
              </h2>
              <p className="text-sm text-ink-muted max-w-2xl leading-relaxed">
                Alongside physical hardware, LayerLlama brings its Review Port to IISF 2026 — giving jury members, educators, and makers a structured view of design specs, print QA, assembly checklists, and open revisions.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 flex-1 min-h-0 items-stretch">
              {/* Left column: 4 structured Review Port modules */}
              <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  {
                    num: '01',
                    title: 'CAD & STL Revision Log',
                    body: 'Tracks printable part versions, recommended wall/infill settings, and filament compatibility across printer classes.',
                  },
                  {
                    num: '02',
                    title: 'Tolerance & Calibration Records',
                    body: 'Documents bearing press-fit checks, layer adhesion specimens, and motion repeatability notes for each arm link.',
                  },
                  {
                    num: '03',
                    title: 'Safety & Wiring Inspection',
                    body: 'Pre-power checklist covering strain relief, low-voltage protection, thermal runaway guards, and workspace clearance.',
                  },
                  {
                    num: '04',
                    title: 'Mentor & Jury Feedback Intake',
                    body: 'Captures evaluator notes, lab adaptation requests, and classroom friction points to drive the next kit iteration.',
                  },
                ].map((item) => (
                  <div key={item.num} className="border border-line rounded-xl p-4 flex flex-col justify-between bg-surface-soft/70">
                    <div className="space-y-1.5">
                      <span className="font-mono text-[11px] font-semibold text-lime-text">{item.num}</span>
                      <h3 className="font-display text-base font-semibold text-teal-ink">{item.title}</h3>
                      <p className="text-xs leading-relaxed text-ink-muted">{item.body}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Right column: Showcase Stall Port Reference */}
              <div className="md:col-span-5 bg-teal-deep text-white rounded-xl p-6 flex flex-col justify-between blueprint-grid-dark">
                <div className="space-y-3">
                  <p className="text-[11px] font-mono text-lime-bright">IISF 2026 Live Stall Companion</p>
                  <h3 className="font-display text-xl font-semibold text-white">
                    What Evaluators Inspect at the Booth
                  </h3>
                  <ul className="space-y-2 text-xs text-white/80 pt-1">
                    <li className="flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 text-lime-bright mt-0.5 shrink-0" />
                      <span>Physical 3D-printed arm linkages &amp; gripper joints</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 text-lime-bright mt-0.5 shrink-0" />
                      <span>Layer-finish &amp; bearing press-fit tolerance swatches</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 text-lime-bright mt-0.5 shrink-0" />
                      <span>RepRap DIY printer BOM &amp; local sourcing matrix</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 text-lime-bright mt-0.5 shrink-0" />
                      <span>Modular kit box architecture &amp; student workbook outline</span>
                    </li>
                  </ul>
                </div>

                <div className="pt-4 mt-4 border-t border-white/15 space-y-1.5 text-[11px] font-mono">
                  <div className="flex items-center justify-between text-white/70">
                    <span>Prep Checklist</span>
                    <span className="text-lime-bright tabular-nums">{readinessCount} / 8 ready</span>
                  </div>
                  <div className="text-white/90 truncate">
                    {config.reviewPortUrl || 'Review Port URL configurable in Review Port tab'}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </SlideFrame>
      );
    }

    case 6:
      return (
        <SlideFrame slideIndex={6} variant="light">
          <div className="h-full flex flex-col justify-between gap-5">
            <div className="space-y-2 max-w-3xl">
              <p className="text-xs font-mono text-lime-text font-medium">Kit Offerings for Labs, ATLs &amp; Makers</p>
              <h2 className="font-display text-3xl lg:text-[2.3rem] font-bold leading-[1.12] tracking-tight text-teal-ink text-balance">
                Three modular kit pathways built to scale across institutions.
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 flex-1 min-h-0 items-stretch">
              {KIT_TIERS.map((kit, idx) => (
                <div
                  key={kit.code}
                  className={`rounded-xl p-6 flex flex-col justify-between border ${
                    idx === 2
                      ? 'bg-teal-ink text-white border-teal-ink'
                      : 'bg-surface-soft border-line text-ink'
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-[11px] font-mono">
                      <span className={idx === 2 ? 'text-lime-bright font-semibold' : 'text-lime-text font-semibold'}>
                        {kit.code}
                      </span>
                      <span className={idx === 2 ? 'text-white/75' : 'text-ink-muted'}>
                        {kit.audience.split(',')[0]}
                      </span>
                    </div>
                    <div>
                      <h3 className={`font-display text-xl font-bold ${idx === 2 ? 'text-white' : 'text-teal-ink'}`}>
                        {kit.name}
                      </h3>
                      <p className={`text-xs mt-1 ${idx === 2 ? 'text-white/75' : 'text-ink-muted'}`}>
                        {kit.audience}
                      </p>
                    </div>
                    <p className={`text-xs leading-relaxed ${idx === 2 ? 'text-white/85' : 'text-ink-muted'}`}>
                      {kit.summary}
                    </p>
                    <ul className={`pt-3 border-t space-y-1.5 text-xs ${idx === 2 ? 'border-white/15 text-white/90' : 'border-line text-teal-ink'}`}>
                      {kit.includes.map((line) => (
                        <li key={line} className="flex items-start gap-2">
                          <span className={`font-mono mt-0.5 ${idx === 2 ? 'text-lime-bright' : 'text-lime-text'}`}>·</span>
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <p className={`mt-4 pt-3 border-t text-[11px] leading-snug ${idx === 2 ? 'border-white/15 text-lime-bright' : 'border-line text-ink-muted'}`}>
                    <strong className={idx === 2 ? 'text-white' : 'text-teal-ink'}>Outcome:</strong> {kit.outcome}
                  </p>
                </div>
              ))}
            </div>

            <div className="text-xs text-ink-muted flex flex-wrap items-center justify-between gap-2">
              <span>Designed for batch procurement by Atal Tinkering Labs (ATLs), engineering departments, and community makerspaces.</span>
              <span className="font-mono text-teal-ink">Pricing finalized after Q2 2027 pilot BOM lock</span>
            </div>
          </div>
        </SlideFrame>
      );

    case 7:
      return (
        <SlideFrame slideIndex={7} variant="blueprint">
          <div className="h-full flex flex-col justify-between gap-5">
            <div className="space-y-1.5 max-w-3xl">
              <p className="text-xs font-mono text-lime-text font-medium">Strategic Fit · IISF 2026 Organisers</p>
              <h2 className="font-display text-3xl lg:text-[2.25rem] font-bold leading-[1.12] tracking-tight text-teal-ink text-balance">
                Aligned with India&apos;s innovation, incubation &amp; lab-to-market mandate.
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 flex-1 min-h-0 items-center">
              {/* Left: Flywheel SVG */}
              <div className="md:col-span-5 flex flex-col items-center justify-center bg-white border border-line rounded-xl p-4">
                <EcosystemFlywheel className="w-full max-w-[330px] h-auto" />
                <p className="text-[11px] font-mono text-ink-muted mt-1 text-center">
                  Self-replicating campus fabrication cycle
                </p>
              </div>

              {/* Right: Agency alignment rows */}
              <div className="md:col-span-7 divide-y divide-line border-y border-line">
                {AGENCY_TRACKS.map((track) => {
                  const selected = track.id === config.agencyTrack;
                  return (
                    <div key={track.id} className={`py-4 px-3 ${selected ? 'bg-surface-soft/80' : 'bg-white/70'}`}>
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                        <h3 className="font-display text-lg font-bold text-teal-ink">
                          {track.agency}
                        </h3>
                        <span className={`text-[11px] font-mono ${selected ? 'text-lime-text font-semibold' : 'text-ink-muted'}`}>
                          {track.session}{selected ? ' · Primary Target' : ''}
                        </span>
                      </div>
                      <p className="text-sm leading-relaxed text-ink-muted">
                        {track.fit}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="text-xs font-mono text-ink-muted flex flex-wrap items-center justify-between gap-2">
              <span>{EVENT_INFO.programme}</span>
              <span>{EVENT_INFO.venue} · {EVENT_INFO.dates}</span>
            </div>
          </div>
        </SlideFrame>
      );

    case 8:
      return (
        <SlideFrame slideIndex={8} variant="light">
          <div className="h-full flex flex-col justify-between gap-5">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="space-y-1.5">
                <p className="text-xs font-mono text-lime-text font-medium">Technology Readiness &amp; Roadmap</p>
                <h2 className="font-display text-3xl lg:text-[2.25rem] font-bold tracking-tight text-teal-ink">
                  Path from Pre-Incorporation Prototype to Lab Kits
                </h2>
              </div>
              <div className="text-xs font-mono text-teal-ink">
                Selected TRL: <strong className="text-lime-text">{activeTrl.stageLabel} · {activeTrl.range}</strong>
              </div>
            </div>

            {/* TRL Scale Bar (interactive in Deck view, clean static highlight in print) */}
            <div className="bg-surface-soft border border-line rounded-xl p-4 space-y-3">
              <div className="grid grid-cols-5 gap-2">
                {TRL_STAGES.map((stage) => {
                  const isActive = stage.id === config.trlStage;
                  return interactive && onSelectTrl ? (
                    <button
                      key={stage.id}
                      type="button"
                      onClick={() => onSelectTrl(stage.id)}
                      className={`text-left px-3 py-2.5 rounded-lg border transition-colors ${
                        isActive
                          ? 'bg-teal-ink text-white border-teal-ink'
                          : 'bg-white text-ink border-line hover:border-teal-mid'
                      }`}
                    >
                      <div className={`text-[10px] font-mono ${isActive ? 'text-lime-bright' : 'text-ink-muted'}`}>
                        {stage.range}
                      </div>
                      <div className="text-xs font-semibold truncate">{stage.name}</div>
                    </button>
                  ) : (
                    <div
                      key={stage.id}
                      className={`text-left px-3 py-2.5 rounded-lg border ${
                        isActive
                          ? 'bg-teal-ink text-white border-teal-ink'
                          : 'bg-white text-ink border-line'
                      }`}
                    >
                      <div className={`text-[10px] font-mono ${isActive ? 'text-lime-bright' : 'text-ink-muted'}`}>
                        {stage.range}
                      </div>
                      <div className="text-xs font-semibold truncate">{stage.name}</div>
                    </div>
                  );
                })}
              </div>
              <p className="text-xs text-ink-muted">
                <strong className="text-teal-ink">{activeTrl.stageLabel} ({activeTrl.name}):</strong> {activeTrl.description}
              </p>
            </div>

            {/* 4-Phase Roadmap */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 flex-1 items-stretch">
              {ROADMAP_PHASES.map((phase) => (
                <div key={phase.period} className="border-t-2 border-teal-ink pt-3.5 flex flex-col justify-between">
                  <div className="space-y-2">
                    <span className="font-mono text-xs font-semibold text-lime-text tabular-nums">
                      {phase.period}
                    </span>
                    <h3 className="font-display text-base font-bold text-teal-ink leading-snug">
                      {phase.title}
                    </h3>
                    <ul className="space-y-1.5 text-xs leading-relaxed text-ink-muted">
                      {phase.points.map((pt) => (
                        <li key={pt} className="flex items-start gap-2">
                          <span className="text-lime-text font-mono">·</span>
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </SlideFrame>
      );

    case 9:
      return (
        <SlideFrame slideIndex={9} variant="dark">
          <div className="h-full flex flex-col justify-between gap-6">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 flex-1 items-center">
              {/* Left: Founder & Venture */}
              <div className="md:col-span-7 space-y-5">
                <div className="space-y-2">
                  <p className="text-xs font-mono text-lime-bright font-medium">
                    Founder &amp; The Ask · {EVENT_INFO.shortFestival}
                  </p>
                  <h2 className="font-display text-3xl lg:text-[2.6rem] font-bold leading-[1.1] tracking-tight text-white text-balance">
                    Let&apos;s build India&apos;s next generation of makers from the layer up.
                  </h2>
                </div>

                <div className="border-t border-white/15 pt-5 space-y-4">
                  <div>
                    <p className="text-xs font-mono text-lime-bright mb-1.5">What LayerLlama Seeks at IISF 2026</p>
                    <ul className="space-y-2 text-sm text-white/85">
                      <li className="flex items-start gap-3">
                        <span className="font-mono text-lime-bright tabular-nums">01</span>
                        <span>Selection to showcase the robotic arm, RepRap roadmap &amp; Review Port in the Space &amp; Robotics Track.</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="font-mono text-lime-bright tabular-nums">02</span>
                        <span>Mentorship and incubation access via NITI Aayog-AIM, DST, and partner deep-tech incubators.</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="font-mono text-lime-bright tabular-nums">03</span>
                        <span>Pilot collaborations with Atal Tinkering Labs, schools, and engineering colleges to deploy maker kits.</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Right: Presenter Card */}
              <div className="md:col-span-5 bg-white text-ink rounded-xl p-6 flex flex-col justify-between space-y-5 shadow-md">
                <div className="flex items-center gap-4 border-b border-line pb-4">
                  <LogoMark className="w-16 h-16 shrink-0" />
                  <div>
                    <h3 className="font-display text-xl font-bold text-teal-ink">
                      {APPLICANT.venture}
                    </h3>
                    <p className="text-xs font-mono text-lime-text font-medium">
                      {APPLICANT.incorporationStatus}
                    </p>
                  </div>
                </div>

                <div className="space-y-2">
                  <p className="font-display text-lg font-semibold text-teal-ink">
                    {APPLICANT.name}
                  </p>
                  <p className="text-xs leading-relaxed text-ink-muted">
                    {APPLICANT.background}
                  </p>
                </div>

                <dl className="space-y-1.5 pt-3 border-t border-line text-xs font-mono">
                  <div className="flex justify-between gap-2">
                    <dt className="text-ink-muted">Phone</dt>
                    <dd className="text-teal-ink font-medium tabular-nums">{APPLICANT.phone}</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-ink-muted">Email</dt>
                    <dd className="text-teal-ink font-medium truncate">{APPLICANT.email}</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-ink-muted">Track</dt>
                    <dd className="text-lime-text font-semibold">{EVENT_INFO.track}</dd>
                  </div>
                </dl>
              </div>
            </div>

            <div className="border-t border-white/15 pt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-white/75">
              <span>{EVENT_INFO.dates} · {EVENT_INFO.venue}</span>
              <span className="font-mono">Event Desk: {EVENT_INFO.contactEmail}</span>
            </div>
          </div>
        </SlideFrame>
      );

    default:
      return null;
  }
}
