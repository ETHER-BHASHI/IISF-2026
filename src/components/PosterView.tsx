import { useEffect, useRef, useState } from 'react';
import { Check, ClipboardCopy, Copy, Download, Image as ImageIcon, Link2, Loader2 } from 'lucide-react';
import { APPLICANT, EVENT_INFO, LOGO_PATH, MEDIA_ASSETS } from '../data/deckData';
import { POSTER_HEIGHT, POSTER_WIDTH, renderSummaryPoster } from '../utils/posterCanvas';
import type { DeckConfig } from '../types/deck';

interface PosterViewProps {
  config: DeckConfig;
}

const RAW_ASSETS = [
  { label: 'LayerLlama Logo', src: LOGO_PATH },
  { label: 'Robotic Arm Photo', src: MEDIA_ASSETS.roboticArm },
  { label: 'RepRap DIY Printer', src: MEDIA_ASSETS.reprapPrinter },
  { label: 'Maker Kit Flat-Lay', src: MEDIA_ASSETS.makerKitFlatlay },
  { label: 'Nozzle Gear Timelapse', src: MEDIA_ASSETS.reelTimelapse },
  { label: 'Student Arm Calibration', src: MEDIA_ASSETS.reelArmDemo },
  { label: 'Makerspace Workshop', src: MEDIA_ASSETS.workshopLab },
];

export function PosterView({ config }: PosterViewProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [posterUrl, setPosterUrl] = useState<string | null>(null);
  const [rendering, setRendering] = useState(true);
  const [toast, setToast] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    const draw = async () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      setRendering(true);
      setErrorMessage(null);
      try {
        await renderSummaryPoster(canvas, config);
        if (active) {
          // Convert to real <img> data URL so Right-Click / Long-Press "Save Image As" always works even inside restricted iframes
          setPosterUrl(canvas.toDataURL('image/png'));
        }
      } catch {
        if (active) {
          setErrorMessage('Could not render poster assets. Please try refreshing.');
        }
      } finally {
        if (active) {
          setRendering(false);
        }
      }
    };
    void draw();
    return () => {
      active = false;
    };
  }, [config]);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((curr) => (curr === msg ? null : curr));
    }, 3200);
  };

  const triggerDownload = (href: string, filename: string) => {
    const link = document.createElement('a');
    link.href = href;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleDownloadPng = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.toBlob((blob) => {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      triggerDownload(url, 'layerllama-iisf2026-poster.png');
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      showToast('If blocked in this preview, right-click the poster image below and pick "Save image as…".');
    }, 'image/png');
  };

  const handleDownloadJpg = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.toBlob(
      (blob) => {
        if (!blob) return;
        const url = URL.createObjectURL(blob);
        triggerDownload(url, 'layerllama-iisf2026-poster.jpg');
        window.setTimeout(() => URL.revokeObjectURL(url), 1000);
        showToast('If blocked in this preview, right-click the poster image below and pick "Save image as…".');
      },
      'image/jpeg',
      0.92,
    );
  };

  const handleCopyImage = async () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    try {
      const blob = await new Promise<Blob | null>((resolve) =>
        canvas.toBlob(resolve, 'image/png'),
      );
      if (!blob || typeof ClipboardItem === 'undefined') {
        showToast('Right-click (or long-press) the poster image below to copy or save it.');
        return;
      }
      await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
      setCopiedId('img');
      showToast('Poster image copied! Paste it (Ctrl+V) into Canva, Docs, Slides, or WhatsApp.');
      window.setTimeout(() => setCopiedId((c) => (c === 'img' ? null : c)), 2200);
    } catch {
      showToast('Browser blocked auto-copy — right-click (or long-press) the poster below to Copy/Save Image.');
    }
  };

  const handleCopyLink = async () => {
    const url = window.location.href;
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = url;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopiedId('link');
    showToast('Preview link copied! Paste it in a normal browser tab to download PNG/JPG & Print PDF freely.');
    window.setTimeout(() => setCopiedId((c) => (c === 'link' ? null : c)), 2400);
  };

  const handleCopyFullText = async () => {
    const text = `LayerLlama — IISF 2026 (${EVENT_INFO.track} Track)
${EVENT_INFO.programme} · ${EVENT_INFO.programmeTheme}
Dates: ${EVENT_INFO.dates}
Venue: ${EVENT_INFO.venue}
Organised by: ${EVENT_INFO.organisers}

Applicant: ${APPLICANT.name}
Status: ${APPLICANT.incorporationStatus}
Phone: ${APPLICANT.phone}
Email: ${APPLICANT.email}
Instagram: ${config.instagramHandle} (${config.activeUsersLabel})

Summary:
LayerLlama is a hands-on 3D printing learning platform (${config.activeUsersLabel}) expanding into modular 3D-printed robotic arms, a RepRap-inspired self-replicating DIY 3D printer, and the LayerLlama Review Port documentation hub for Indian students, makerspaces, and Atal Tinkering Labs (ATLs).

Kit Pathways:
01. Explorer Arm Kit — Students, ATLs & Robotics Clubs
02. RepRap Builder Kit — Makerspaces & Engineering Colleges
03. AIM Lab Bench Bundle — Atal Tinkering Labs, Incubators & Institutes`;

    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopiedId('text');
    showToast('Full poster text copied to clipboard.');
    window.setTimeout(() => setCopiedId((c) => (c === 'text' ? null : c)), 2200);
  };

  return (
    <div className="max-w-[1160px] mx-auto px-5 md:px-8 py-8 md:py-10 space-y-8">
      {/* Header & Action Bar */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-5">
        <div className="space-y-1.5 max-w-xl">
          <p className="text-xs font-mono text-lime-text font-medium">
            Standalone Summary Poster · {POSTER_WIDTH} × {POSTER_HEIGHT} px
          </p>
          <h1 className="font-display text-3xl font-bold tracking-tight text-teal-ink text-balance">
            LayerLlama × IISF 2026 Poster
          </h1>
          <p className="text-sm text-ink-muted">
            One-page A4/A3 portrait summary with your official logo, real photos, {config.instagramHandle} ({config.activeUsersLabel}), maker kits, Review Port, and contact details.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => void handleCopyImage()}
            disabled={rendering}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg bg-teal-ink text-white hover:bg-teal-deep disabled:opacity-50 transition-colors whitespace-nowrap shrink-0"
          >
            {copiedId === 'img' ? <Check className="w-3.5 h-3.5 text-lime-bright" /> : <ClipboardCopy className="w-3.5 h-3.5" />}
            <span>{copiedId === 'img' ? 'Copied' : 'Copy Image'}</span>
          </button>
          <button
            type="button"
            onClick={handleDownloadPng}
            disabled={rendering}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border border-line bg-white text-teal-ink hover:bg-canvas disabled:opacity-50 transition-colors whitespace-nowrap shrink-0"
          >
            <Download className="w-3.5 h-3.5" />
            <span>PNG</span>
          </button>
          <button
            type="button"
            onClick={handleDownloadJpg}
            disabled={rendering}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border border-line bg-white text-teal-ink hover:bg-canvas disabled:opacity-50 transition-colors whitespace-nowrap shrink-0"
          >
            <ImageIcon className="w-3.5 h-3.5" />
            <span>JPG</span>
          </button>
          <button
            type="button"
            onClick={() => void handleCopyLink()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border border-line bg-white text-teal-ink hover:bg-canvas transition-colors whitespace-nowrap shrink-0"
          >
            {copiedId === 'link' ? <Check className="w-3.5 h-3.5 text-lime-text" /> : <Link2 className="w-3.5 h-3.5" />}
            <span>{copiedId === 'link' ? 'Link Copied' : 'Copy Tab URL'}</span>
          </button>
          <button
            type="button"
            onClick={() => void handleCopyFullText()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border border-line bg-white text-teal-ink hover:bg-canvas transition-colors whitespace-nowrap shrink-0"
          >
            {copiedId === 'text' ? <Check className="w-3.5 h-3.5 text-lime-text" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copiedId === 'text' ? 'Text Copied' : 'Copy Text'}</span>
          </button>
        </div>
      </div>

      {/* Clear, no-deploy instructions for saving inside preview */}
      <div className="bg-surface-soft border border-line rounded-xl px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs leading-relaxed">
        <div className="text-ink">
          <strong className="text-teal-ink">Fastest way to save without deploying:</strong>{' '}
          Right-click (or long-press on phone) the poster image below and select{' '}
          <span className="font-mono text-teal-ink font-medium">&ldquo;Save image as…&rdquo;</span>.
          If downloads are blocked in this preview window, click{' '}
          <span className="font-mono text-teal-ink font-medium">Copy Tab URL</span> and paste it in a normal browser tab.
        </div>
      </div>

      {toast && (
        <div className="flex items-center gap-2 text-xs font-mono text-teal-ink bg-white border border-lime-brand/50 rounded-lg px-4 py-2.5 shadow-xs">
          <Check className="w-3.5 h-3.5 text-lime-text shrink-0" />
          <span>{toast}</span>
        </div>
      )}

      {errorMessage && (
        <div className="text-xs font-mono text-rose-700 bg-rose-50 border border-rose-200 rounded-lg px-4 py-2.5">
          {errorMessage}
        </div>
      )}

      {/* Hidden offscreen canvas used to render crisp PNG data URL */}
      <canvas ref={canvasRef} className="hidden" aria-hidden="true" />

      {/* Real <img> Preview — guaranteed Right-Click / Long-Press saveable */}
      <div className="flex justify-center">
        <div className="relative w-full max-w-[780px] rounded-xl overflow-hidden border border-line bg-white shadow-md min-h-[400px] flex items-center justify-center">
          {rendering && (
            <div className="flex items-center gap-2 text-sm font-mono text-teal-ink py-24">
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Rendering high-resolution poster…</span>
            </div>
          )}
          {!rendering && posterUrl && (
            <img
              src={posterUrl}
              alt="LayerLlama IISF 2026 downloadable summary poster — right-click or long-press to save image"
              className="w-full h-auto block select-auto"
            />
          )}
        </div>
      </div>

      {/* Individual Raw Images Strip so user can save any single photo via Right-Click */}
      <section className="pt-4 border-t border-line space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="font-display text-xl font-bold text-teal-ink">
            Individual Images (Right-Click / Long-Press to Save)
          </h2>
          <span className="text-xs font-mono text-ink-muted">
            Use these directly in Canva, Google Slides, or PowerPoint
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {RAW_ASSETS.map((asset) => (
            <figure
              key={asset.label}
              className="bg-white border border-line rounded-xl overflow-hidden flex flex-col"
            >
              <div className="aspect-[4/3] bg-surface-soft overflow-hidden flex items-center justify-center">
                <img
                  src={asset.src}
                  alt={asset.label}
                  referrerPolicy="no-referrer"
                  className={
                    asset.src === LOGO_PATH
                      ? 'w-full h-full object-contain p-3 bg-white'
                      : 'w-full h-full object-cover'
                  }
                />
              </div>
              <figcaption className="px-3 py-2 text-xs font-medium text-teal-ink border-t border-line flex items-center justify-between gap-2">
                <span className="truncate">{asset.label}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    </div>
  );
}
