import {
  AGENCY_TRACKS,
  APPLICANT,
  EVENT_INFO,
  LOGO_PATH,
  MEDIA_ASSETS,
  TRL_STAGES,
} from '../data/deckData';
import type { DeckConfig } from '../types/deck';

export const POSTER_WIDTH = 1600;
export const POSTER_HEIGHT = 2262;

function loadImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function drawCoverImage(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  x: number,
  y: number,
  w: number,
  h: number,
  radius = 12,
) {
  ctx.save();
  drawRoundedRect(ctx, x, y, w, h, radius);
  ctx.clip();

  const imgRatio = img.width / img.height;
  const boxRatio = w / h;
  let drawW = w;
  let drawH = h;
  let offsetX = x;
  let offsetY = y;

  if (imgRatio > boxRatio) {
    drawH = h;
    drawW = h * imgRatio;
    offsetX = x - (drawW - w) / 2;
  } else {
    drawW = w;
    drawH = w / imgRatio;
    offsetY = y - (drawH - h) / 2;
  }

  ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
  ctx.restore();
}

function drawContainImage(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  x: number,
  y: number,
  w: number,
  h: number,
) {
  const imgRatio = img.width / img.height;
  const boxRatio = w / h;
  let drawW = w;
  let drawH = h;

  if (imgRatio > boxRatio) {
    drawW = w;
    drawH = w / imgRatio;
  } else {
    drawH = h;
    drawW = h * imgRatio;
  }

  const offsetX = x + (w - drawW) / 2;
  const offsetY = y + (h - drawH) / 2;
  ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number,
  maxLines = 10,
): number {
  const words = text.split(' ');
  let line = '';
  let currentY = y;
  let lineCount = 0;

  for (let n = 0; n < words.length; n++) {
    const testLine = line + (line ? ' ' : '') + words[n];
    const metrics = ctx.measureText(testLine);
    if (metrics.width > maxWidth && line) {
      ctx.fillText(line, x, currentY);
      line = words[n];
      currentY += lineHeight;
      lineCount += 1;
      if (lineCount >= maxLines - 1) {
        break;
      }
    } else {
      line = testLine;
    }
  }
  if (line && lineCount < maxLines) {
    ctx.fillText(line, x, currentY);
    currentY += lineHeight;
  }
  return currentY;
}

export async function renderSummaryPoster(
  canvas: HTMLCanvasElement,
  config: DeckConfig,
): Promise<void> {
  if ('fonts' in document) {
    await document.fonts.ready;
  }

  canvas.width = POSTER_WIDTH;
  canvas.height = POSTER_HEIGHT;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const activeTrl = TRL_STAGES.find((t) => t.id === config.trlStage) ?? TRL_STAGES[1];
  const activeAgency = AGENCY_TRACKS.find((a) => a.id === config.agencyTrack) ?? AGENCY_TRACKS[0];

  const [logoImg, armImg, printerImg, kitImg, workshopImg] = await Promise.all([
    loadImage(LOGO_PATH),
    loadImage(MEDIA_ASSETS.roboticArm),
    loadImage(MEDIA_ASSETS.reprapPrinter),
    loadImage(MEDIA_ASSETS.makerKitFlatlay),
    loadImage(MEDIA_ASSETS.workshopLab),
  ]);

  const PAD = 72;
  const CONTENT_W = POSTER_WIDTH - PAD * 2;
  const FONT_DISPLAY = '"Bricolage Grotesque", ui-sans-serif, system-ui, sans-serif';
  const FONT_SANS = '"DM Sans", ui-sans-serif, system-ui, sans-serif';
  const FONT_MONO = '"IBM Plex Mono", ui-monospace, monospace';

  // Canvas background
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, POSTER_WIDTH, POSTER_HEIGHT);

  /* ---------------- 1. TOP EVENT HERO BAND (0 -> 286) ---------------- */
  ctx.fillStyle = '#072A2D';
  ctx.fillRect(0, 0, POSTER_WIDTH, 286);

  // Subtle blueprint grid overlay
  ctx.strokeStyle = 'rgba(138, 200, 61, 0.08)';
  ctx.lineWidth = 1;
  for (let gx = 0; gx <= POSTER_WIDTH; gx += 40) {
    ctx.beginPath();
    ctx.moveTo(gx, 0);
    ctx.lineTo(gx, 286);
    ctx.stroke();
  }
  for (let gy = 0; gy <= 286; gy += 40) {
    ctx.beginPath();
    ctx.moveTo(0, gy);
    ctx.lineTo(POSTER_WIDTH, gy);
    ctx.stroke();
  }

  // Lime bottom trim line
  ctx.fillStyle = '#8AC83D';
  ctx.fillRect(0, 286, POSTER_WIDTH, 8);

  // Top metadata labels
  ctx.font = `600 18px ${FONT_MONO}`;
  ctx.fillStyle = '#8AC83D';
  ctx.textBaseline = 'top';
  ctx.fillText('INDIA INTERNATIONAL SCIENCE FESTIVAL (IISF) 2026', PAD, 44);

  ctx.textAlign = 'right';
  ctx.fillStyle = 'rgba(255,255,255,0.82)';
  ctx.fillText(
    `${EVENT_INFO.track.toUpperCase()}  ·  ${APPLICANT.incorporationStatus.toUpperCase()}`,
    POSTER_WIDTH - PAD,
    44,
  );
  ctx.textAlign = 'left';

  // Main Poster Headline
  ctx.font = `700 66px ${FONT_DISPLAY}`;
  ctx.fillStyle = '#FFFFFF';
  ctx.fillText('Open Robotics & RepRap Maker Kits', PAD, 94);

  // Subtitle
  ctx.font = `400 25px ${FONT_SANS}`;
  ctx.fillStyle = 'rgba(255,255,255,0.82)';
  ctx.fillText(
    `${EVENT_INFO.programme}  ·  ${EVENT_INFO.programmeTheme}`,
    PAD,
    182,
  );

  // Date / Venue / Organisers inline bar
  ctx.font = `500 19px ${FONT_MONO}`;
  ctx.fillStyle = '#8AC83D';
  ctx.fillText(
    `${EVENT_INFO.dates}   ·   ${EVENT_INFO.venue}   ·   ${EVENT_INFO.organisers}`,
    PAD,
    228,
  );

  /* ---------------- 2. BRAND & CREDENTIALS STRIP (294 -> 576) ---------------- */
  let y = 326;

  // Logo frame (pure white blend)
  ctx.fillStyle = '#FFFFFF';
  drawRoundedRect(ctx, PAD, y, 250, 224, 16);
  ctx.fill();
  ctx.strokeStyle = '#D5E0DC';
  ctx.lineWidth = 2;
  ctx.stroke();

  if (logoImg) {
    drawContainImage(ctx, logoImg, PAD + 14, y + 10, 222, 204);
  }

  // Right side of Brand Strip
  const brandX = PAD + 286;
  const brandW = CONTENT_W - 286;

  ctx.font = `700 58px ${FONT_DISPLAY}`;
  ctx.fillStyle = '#0B3E42';
  ctx.fillText('Layer', brandX, y + 8);
  const layerWidth = ctx.measureText('Layer').width;
  ctx.fillStyle = '#6CA52B';
  ctx.fillText('Llama', brandX + layerWidth, y + 8);

  // Tagline beside wordmark
  ctx.font = `500 22px ${FONT_SANS}`;
  ctx.fillStyle = '#4C6163';
  wrapText(
    ctx,
    '3D printing learning platform & open-source robotics kit venture equipping Indian students, labs, and Atal Tinkering Labs.',
    brandX,
    y + 82,
    brandW - 20,
    31,
    2,
  );

  // 3 Clean Key Credentials (no pills, pure editorial grid)
  const credY = y + 158;
  const credW = brandW / 3;
  ctx.strokeStyle = '#D5E0DC';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(brandX, credY - 10);
  ctx.lineTo(POSTER_WIDTH - PAD, credY - 10);
  ctx.stroke();

  const creds = [
    { label: 'INSTAGRAM CHANNEL', value: config.instagramHandle, accent: '#0B3E42' },
    { label: 'LEARNING COMMUNITY', value: config.activeUsersLabel, accent: '#477414' },
    { label: 'DECLARED STAGE (TRL)', value: `${activeTrl.stageLabel} · ${activeTrl.range}`, accent: '#0B3E42' },
  ];

  creds.forEach((c, idx) => {
    const cx = brandX + idx * credW;
    if (idx > 0) {
      ctx.beginPath();
      ctx.moveTo(cx - 18, credY);
      ctx.lineTo(cx - 18, credY + 56);
      ctx.stroke();
    }
    ctx.font = `600 14px ${FONT_MONO}`;
    ctx.fillStyle = '#4C6163';
    ctx.fillText(c.label, cx, credY + 2);
    ctx.font = `700 27px ${FONT_DISPLAY}`;
    ctx.fillStyle = c.accent;
    ctx.fillText(c.value, cx, credY + 26);
  });

  /* ---------------- 3. REAL PHOTOGRAPHY SHOWCASE (592 -> 978) ---------------- */
  y = 592;
  ctx.strokeStyle = '#D5E0DC';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(PAD, y);
  ctx.lineTo(POSTER_WIDTH - PAD, y);
  ctx.stroke();

  y += 26;
  ctx.font = `600 17px ${FONT_MONO}`;
  ctx.fillStyle = '#477414';
  ctx.fillText('HARDWARE PROTOTYPES & MODULAR MAKER KITS', PAD, y);

  y += 32;
  const gap = 24;
  const photoW = (CONTENT_W - gap * 2) / 3;
  const photoH = 264;

  const photos = [
    {
      img: armImg,
      title: '01. Printable Robotic Arm',
      sub: 'Modular trusses · Gripper / Pen / Sensor',
    },
    {
      img: printerImg,
      title: '02. RepRap DIY 3D Printer',
      sub: 'Self-replicating brackets · Local BOM',
    },
    {
      img: kitImg,
      title: '03. Turnkey Maker Kit Pack',
      sub: 'Printed links · Servos · Fasteners · Guides',
    },
  ];

  photos.forEach((item, i) => {
    const px = PAD + i * (photoW + gap);
    ctx.fillStyle = '#EDF2F0';
    drawRoundedRect(ctx, px, y, photoW, photoH, 12);
    ctx.fill();
    if (item.img) {
      drawCoverImage(ctx, item.img, px, y, photoW, photoH, 12);
    }
    ctx.strokeStyle = '#D5E0DC';
    ctx.lineWidth = 1.5;
    drawRoundedRect(ctx, px, y, photoW, photoH, 12);
    ctx.stroke();

    ctx.font = `700 22px ${FONT_DISPLAY}`;
    ctx.fillStyle = '#0B3E42';
    ctx.fillText(item.title, px, y + photoH + 16);

    ctx.font = `400 16px ${FONT_SANS}`;
    ctx.fillStyle = '#4C6163';
    ctx.fillText(item.sub, px, y + photoH + 46);
  });

  /* ---------------- 4. TWO-COLUMN VISION + KIT PATHWAYS (996 -> 1448) ---------------- */
  y = 1002;
  ctx.strokeStyle = '#D5E0DC';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(PAD, y);
  ctx.lineTo(POSTER_WIDTH - PAD, y);
  ctx.stroke();

  y += 30;
  const leftW = Math.round(CONTENT_W * 0.48);
  const rightX = PAD + leftW + 44;
  const rightW = CONTENT_W - leftW - 44;

  // Left: Vision & Learning Platform
  ctx.font = `600 17px ${FONT_MONO}`;
  ctx.fillStyle = '#477414';
  ctx.fillText('VISION & LEARNING PLATFORM', PAD, y);

  ctx.font = `700 33px ${FONT_DISPLAY}`;
  ctx.fillStyle = '#0B3E42';
  const afterQuoteY = wrapText(
    ctx,
    '“Put a self-replicating fabrication bench and a buildable robotic arm into every Indian student’s hands.”',
    PAD,
    y + 38,
    leftW,
    42,
    4,
  );

  ctx.font = `400 20px ${FONT_SANS}`;
  ctx.fillStyle = '#4C6163';
  const afterBodyY = wrapText(
    ctx,
    'Labs today buy expensive black boxes that sit idle when parts break. LayerLlama pairs one open DIY printer with printable robotic arms so students learn to build, repair, and iterate on-site.',
    PAD,
    afterQuoteY + 18,
    leftW,
    30,
    4,
  );

  // Key learning bullets
  const bullets = [
    `Active learning community via ${config.instagramHandle} (${config.activeUsersLabel})`,
    'Short visual reels teaching CAD, slicing & arm calibration',
    'Local spare reproduction — zero waiting on imported boxes',
  ];
  let by = afterBodyY + 20;
  ctx.font = `500 19px ${FONT_SANS}`;
  bullets.forEach((b) => {
    ctx.fillStyle = '#6CA52B';
    ctx.fillText('•', PAD, by);
    ctx.fillStyle = '#0B3E42';
    by = wrapText(ctx, b, PAD + 22, by, leftW - 22, 27, 2) + 12;
  });

  // Right: 3 Kit Pathways Box
  ctx.fillStyle = '#F4F7F6';
  drawRoundedRect(ctx, rightX, y, rightW, 408, 16);
  ctx.fill();
  ctx.strokeStyle = '#D5E0DC';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.font = `600 17px ${FONT_MONO}`;
  ctx.fillStyle = '#477414';
  ctx.fillText('KIT PATHWAYS FOR LABS & ATLs', rightX + 30, y + 26);

  const kits = [
    {
      code: 'KIT 01',
      name: 'Explorer Arm Kit',
      audience: 'Students, ATLs & Robotics Clubs',
      desc: 'Printable linkages, actuators, controller guide & swappable gripper/pen toolhead.',
    },
    {
      code: 'KIT 02',
      name: 'RepRap Builder Kit',
      audience: 'Makerspaces & Engineering Colleges',
      desc: 'Aluminum extrusion frame, self-printed brackets, motion pack & calibration handbook.',
    },
    {
      code: 'KIT 03',
      name: 'AIM Lab Bench Bundle',
      audience: 'Atal Tinkering Labs & Incubators',
      desc: 'DIY Printer + multiple arm kits + spares + workshop curriculum + faculty onboarding.',
    },
  ];

  kits.forEach((kit, idx) => {
    const ky = y + 72 + idx * 108;
    if (idx > 0) {
      ctx.strokeStyle = '#D5E0DC';
      ctx.beginPath();
      ctx.moveTo(rightX + 30, ky - 14);
      ctx.lineTo(rightX + rightW - 30, ky - 14);
      ctx.stroke();
    }
    ctx.font = `600 14px ${FONT_MONO}`;
    ctx.fillStyle = '#477414';
    ctx.fillText(`${kit.code}  ·  ${kit.audience}`, rightX + 30, ky);

    ctx.font = `700 24px ${FONT_DISPLAY}`;
    ctx.fillStyle = '#0B3E42';
    ctx.fillText(kit.name, rightX + 30, ky + 24);

    ctx.font = `400 17px ${FONT_SANS}`;
    ctx.fillStyle = '#4C6163';
    wrapText(ctx, kit.desc, rightX + 30, ky + 56, rightW - 60, 23, 2);
  });

  /* ---------------- 5. WORKSHOP PHOTO & REVIEW PORT BAND (1476 -> 1796) ---------------- */
  y = 1482;
  const bandH = 310;
  ctx.fillStyle = '#0B3E42';
  drawRoundedRect(ctx, PAD, y, CONTENT_W, bandH, 16);
  ctx.fill();

  // Left: Real Makerspace Photo
  const wsW = Math.round(CONTENT_W * 0.49);
  if (workshopImg) {
    drawCoverImage(ctx, workshopImg, PAD + 18, y + 18, wsW - 18, bandH - 36, 10);
  }

  // Right: Review Port Specs
  const rpX = PAD + wsW + 38;
  const rpW = CONTENT_W - wsW - 64;

  ctx.font = `600 16px ${FONT_MONO}`;
  ctx.fillStyle = '#8AC83D';
  ctx.fillText('REVIEW PORT  ·  JURY & LAB READINESS', rpX, y + 34);

  ctx.font = `700 32px ${FONT_DISPLAY}`;
  ctx.fillStyle = '#FFFFFF';
  ctx.fillText('Verifiable Hardware Builds', rpX, y + 66);

  ctx.font = `400 18px ${FONT_SANS}`;
  ctx.fillStyle = 'rgba(255,255,255,0.82)';
  wrapText(
    ctx,
    'Every kit pairs physical parts with a structured review hub brought live to IISF 2026:',
    rpX,
    y + 114,
    rpW,
    25,
    2,
  );

  const rpItems = [
    '01.  CAD / STL revision logs & slicer presets',
    '02.  Bearing press-fit & layer tolerance records',
    '03.  Low-voltage power & thermal safety checks',
    '04.  Mentor, educator & jury feedback intake',
  ];
  let rpy = y + 178;
  ctx.font = `500 18px ${FONT_MONO}`;
  rpItems.forEach((item) => {
    ctx.fillStyle = '#8AC83D';
    ctx.fillText(item.slice(0, 3), rpX, rpy);
    ctx.fillStyle = '#FFFFFF';
    ctx.fillText(item.slice(4), rpX + 42, rpy);
    rpy += 30;
  });

  /* ---------------- 6. STRATEGIC ALIGNMENT STRIP (1826 -> 2002) ---------------- */
  y = 1830;
  ctx.font = `600 17px ${FONT_MONO}`;
  ctx.fillStyle = '#477414';
  ctx.fillText(`IISF 2026 ALIGNMENT  ·  PRIMARY SESSION: ${activeAgency.agency.toUpperCase()}`, PAD, y);

  y += 32;
  const colW = CONTENT_W / 3;
  AGENCY_TRACKS.forEach((track, idx) => {
    const ax = PAD + idx * colW;
    if (idx > 0) {
      ctx.strokeStyle = '#D5E0DC';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(ax - 18, y);
      ctx.lineTo(ax - 18, y + 114);
      ctx.stroke();
    }
    ctx.font = `700 24px ${FONT_DISPLAY}`;
    ctx.fillStyle = track.id === config.agencyTrack ? '#477414' : '#0B3E42';
    ctx.fillText(track.agency, ax, y + 2);

    ctx.font = `500 14px ${FONT_MONO}`;
    ctx.fillStyle = '#4C6163';
    ctx.fillText(track.session, ax, y + 34);

    ctx.font = `400 16px ${FONT_SANS}`;
    ctx.fillStyle = '#4C6163';
    wrapText(ctx, track.fit, ax, y + 60, colW - 36, 22, 3);
  });

  /* ---------------- 7. FOOTER APPLICANT & EVENT BAND (2034 -> 2262) ---------------- */
  const footY = 2034;
  ctx.fillStyle = '#072A2D';
  ctx.fillRect(0, footY, POSTER_WIDTH, POSTER_HEIGHT - footY);

  ctx.fillStyle = '#8AC83D';
  ctx.fillRect(0, footY, POSTER_WIDTH, 6);

  // Left: Founder
  ctx.font = `600 15px ${FONT_MONO}`;
  ctx.fillStyle = '#8AC83D';
  ctx.fillText('APPLICANT & FOUNDER', PAD, footY + 38);

  ctx.font = `700 38px ${FONT_DISPLAY}`;
  ctx.fillStyle = '#FFFFFF';
  ctx.fillText(APPLICANT.name, PAD, footY + 66);

  ctx.font = `400 18px ${FONT_SANS}`;
  ctx.fillStyle = 'rgba(255,255,255,0.78)';
  ctx.fillText(
    `IGDTUW Alumna  ·  ${APPLICANT.incorporationStatus}  ·  ${config.instagramHandle} (${config.activeUsersLabel})`,
    PAD,
    footY + 118,
  );

  ctx.font = `500 18px ${FONT_MONO}`;
  ctx.fillStyle = '#FFFFFF';
  ctx.fillText(
    `${APPLICANT.phone}   ·   ${APPLICANT.email}`,
    PAD,
    footY + 156,
  );

  // Right: Event Desk
  ctx.textAlign = 'right';
  ctx.font = `600 15px ${FONT_MONO}`;
  ctx.fillStyle = '#8AC83D';
  ctx.fillText('SHOWCASE SCHEDULE', POSTER_WIDTH - PAD, footY + 38);

  ctx.font = `700 28px ${FONT_DISPLAY}`;
  ctx.fillStyle = '#FFFFFF';
  ctx.fillText(EVENT_INFO.dates, POSTER_WIDTH - PAD, footY + 70);

  ctx.font = `400 18px ${FONT_SANS}`;
  ctx.fillStyle = 'rgba(255,255,255,0.8)';
  ctx.fillText(EVENT_INFO.venue, POSTER_WIDTH - PAD, footY + 114);

  ctx.font = `500 17px ${FONT_MONO}`;
  ctx.fillStyle = 'rgba(255,255,255,0.72)';
  ctx.fillText(`Event Desk: ${EVENT_INFO.contactEmail}`, POSTER_WIDTH - PAD, footY + 156);
  ctx.textAlign = 'left';
}
