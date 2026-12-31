import type { AgencyTrack, ChecklistItem, JuryQuestion, ReelItem, SlideMeta, TrlStage } from '../types/deck';

export const LOGO_PATH = '/assets/aistudio/Gemini_Generated_Image_990dd42f61a8b59c_057a173a.png';

export const MEDIA_ASSETS = {
  roboticArm: '/src/assets/images/robotic_arm_hero_1798704578700.jpg',
  reprapPrinter: '/src/assets/images/reprap_printer_studio_1798704580915.jpg',
  makerKitFlatlay: '/src/assets/images/maker_kit_flatlay_1798704580551.jpg',
  reelTimelapse: '/src/assets/images/reel_timelapse_print_1798704580072.jpg',
  reelArmDemo: '/src/assets/images/reel_arm_demo_1798704580291.jpg',
  workshopLab: '/src/assets/images/learning_workshop_lab_1798704582599.jpg',
};

export const EVENT_INFO = {
  festival: 'India International Science Festival (IISF) 2026',
  shortFestival: 'IISF 2026',
  programme: 'Innovation, Technology & Entrepreneurship',
  programmeTheme: 'From lab to market, from idea to enterprise',
  dates: '13–14 January 2027',
  venue: 'IISER Frisbee Ground, Pune, Maharashtra',
  organisers: 'DST, NITI Aayog-AIM and BIRAC',
  track: 'Space & Robotics',
  contactEmail: 'iisf2026ite@gmail.com',
  formUrl: 'https://forms.eventstrat.in/form/4456J6R1',
};

export const APPLICANT = {
  name: 'Bhashi Sharma',
  phone: '+91 85958-19152',
  email: 'bhashiatwork@gmail.com',
  venture: 'LayerLlama',
  instagramHandle: '@layerllama',
  instagramUrl: 'https://www.instagram.com/layerllama/',
  activeLearners: '1.7k+ active users',
  incorporationStatus: 'Pre-incorporation',
  background:
    'Engineer and IGDTUW alumna (Delhi) building LayerLlama — a 3D printing learning platform (1.7k+ active users) and open robotics hardware initiative across digital fabrication, software, and prior CSIR-linked research.',
};

export const DEFAULT_REELS: ReelItem[] = [
  {
    id: 'reel-1',
    rankLabel: 'Top Visited',
    title: 'Layer-by-Layer Robotic Gear Printing',
    metricLabel: 'Reel 01 · Print Timelapse',
    views: '',
    likes: '',
    url: 'https://www.instagram.com/layerllama/',
    imageUrl: MEDIA_ASSETS.reelTimelapse,
    caption: 'FDM tolerance, nozzle flow & strength guide for makers.',
  },
  {
    id: 'reel-2',
    rankLabel: 'Most Liked',
    title: 'Calibrating a 3D-Printed Robotic Arm',
    metricLabel: 'Reel 02 · Hands-On Build',
    views: '',
    likes: '',
    url: 'https://www.instagram.com/layerllama/',
    imageUrl: MEDIA_ASSETS.reelArmDemo,
    caption: 'Step-by-step servo tuning & multimeter check in the lab.',
  },
  {
    id: 'reel-3',
    rankLabel: 'Top Saved',
    title: 'RepRap DIY Printer Frame & Brackets',
    metricLabel: 'Reel 03 · Self-Replication',
    views: '',
    likes: '',
    url: 'https://www.instagram.com/layerllama/',
    imageUrl: MEDIA_ASSETS.reprapPrinter,
    caption: 'Printing spare structural joints using local extrusions.',
  },
  {
    id: 'reel-4',
    rankLabel: 'Community Pick',
    title: 'Modular Gripper & Calibration Test',
    metricLabel: 'Reel 04 · End-Effector',
    views: '',
    likes: '',
    url: 'https://www.instagram.com/layerllama/',
    imageUrl: MEDIA_ASSETS.roboticArm,
    caption: 'Teaching kinematics with printable trusses & X/Z cube.',
  },
];

export const SLIDE_META: SlideMeta[] = [
  { index: 0, number: '01', shortTitle: 'Cover', section: 'Introduction' },
  { index: 1, number: '02', shortTitle: 'The Problem', section: 'Challenge' },
  { index: 2, number: '03', shortTitle: 'Vision & AIM', section: 'Mission' },
  { index: 3, number: '04', shortTitle: 'Top Reels & Reach', section: 'Learning Platform' },
  { index: 4, number: '05', shortTitle: 'Ecosystem', section: 'Solution' },
  { index: 5, number: '06', shortTitle: 'Hardware', section: 'Real Prototypes' },
  { index: 6, number: '07', shortTitle: 'Review Port', section: 'Verification' },
  { index: 7, number: '08', shortTitle: 'Maker Kits', section: 'Offering' },
  { index: 8, number: '09', shortTitle: 'IISF Alignment', section: 'Impact' },
  { index: 9, number: '10', shortTitle: 'TRL & Roadmap', section: 'Execution' },
  { index: 10, number: '11', shortTitle: 'Founder & Ask', section: 'Close' },
];

export const TRL_STAGES: TrlStage[] = [
  {
    id: 'trl-1-3',
    stageLabel: 'Stage 1',
    name: 'Proof of Concept',
    range: 'TRL 1–3',
    description: 'Core architecture, printable arm geometry, RepRap BOM research, and Review Port design defined.',
  },
  {
    id: 'trl-4-5',
    stageLabel: 'Stage 2',
    name: 'Prototype',
    range: 'TRL 4–5',
    description: 'Working lab prototypes, printable structural sub-assemblies, and documentation portal under test.',
  },
  {
    id: 'trl-6',
    stageLabel: 'Stage 3',
    name: 'Validation',
    range: 'TRL 6',
    description: 'End-to-end bench testing across print repeatability, arm kinematics, and student assembly trials.',
  },
  {
    id: 'trl-7-8',
    stageLabel: 'Stage 4',
    name: 'Pilot',
    range: 'TRL 7–8',
    description: 'Pilot kit deployment across partner ATLs, college robotics clubs, and regional makerspaces.',
  },
  {
    id: 'trl-9',
    stageLabel: 'Stage 5',
    name: 'Market Ready',
    range: 'TRL 9',
    description: 'Standardized production kits with verified QA documentation and institutional supply chain.',
  },
];

export const AGENCY_TRACKS: AgencyTrack[] = [
  {
    id: 'aim',
    agency: 'NITI Aayog – AIM',
    session: 'Deep-Tech Incubation',
    fit: 'Turnkey robotics arms, DIY RepRap printer kits, and open assembly guides tailored for Atal Tinkering Labs (ATLs), colleges, and community makerspaces.',
  },
  {
    id: 'dst',
    agency: 'DST',
    session: 'Policy to Possibility',
    fit: 'Indigenous, repairable fabrication hardware supporting self-reliant prototyping and hands-on STEM manufacturing literacy across India.',
  },
  {
    id: 'birac',
    agency: 'DBT – BIRAC',
    session: 'Biotech Innovation',
    fit: 'Modular low-cost desktop robotic arms adaptable for basic educational lab automation, sample movement, and student bio-engineering prototypes.',
  },
];

export const DEFAULT_CHECKLIST: ChecklistItem[] = [
  {
    id: 'chk-arm-parts',
    category: 'Hardware',
    label: 'Printed robotic arm linkage specimens',
    detail: 'Bring physical base, shoulder, elbow, and gripper parts showing layer finish and joint tolerances.',
  },
  {
    id: 'chk-reprap-bom',
    category: 'Documentation',
    label: 'Open RepRap DIY printer Bill of Materials',
    detail: 'List off-the-shelf Indian-sourced aluminum extrusions, steppers, belts, controller, and printed parts.',
  },
  {
    id: 'chk-review-port',
    category: 'Documentation',
    label: 'Review Port link / offline backup ready',
    detail: 'Prepare live Review Port walkthrough plus cached offline PDF/images in case venue Wi-Fi fluctuates.',
  },
  {
    id: 'chk-wiring-safety',
    category: 'Safety',
    label: 'Low-voltage power & thermal safety sheet',
    detail: 'Document 12V/24V enclosure protections, emergency stop, and hotend safety guidelines for student labs.',
  },
  {
    id: 'chk-kit-box',
    category: 'Jury Readiness',
    label: 'Modular kit packing breakdown',
    detail: 'Visual inventory separating Printed Parts Pack, Motion & Electronics Pack, and Assembly Curriculum.',
  },
  {
    id: 'chk-atl-pitch',
    category: 'Jury Readiness',
    label: '2-minute AIM / ATL demo talking points',
    detail: 'Emphasize how one RepRap printer can manufacture spare parts and robotic arms locally at low cost.',
  },
  {
    id: 'chk-print-specimens',
    category: 'Hardware',
    label: 'Tolerance & filament test swatches',
    detail: 'Include bearing press-fit rings and overhang test prints demonstrating calibration workflow.',
  },
  {
    id: 'chk-pdf-export',
    category: 'Jury Readiness',
    label: 'Export final PDF under 10 MB',
    detail: 'Use Print PDF to generate a clean landscape 10-slide PDF ready for upload to forms.eventstrat.in.',
  },
];

export const JURY_QUESTIONS: JuryQuestion[] = [
  {
    id: 'q1',
    focus: 'Differentiation',
    question: 'Why build a RepRap-style DIY printer and robotic arm instead of buying imported classroom kits?',
    answer:
      'Imported kits lock schools into proprietary spare parts and passive assembly. LayerLlama pairs a self-replicating printer with printable robotic arms so students learn mechanical design, manufacturing, and repair—printing replacements on-site instead of importing new boxes.',
  },
  {
    id: 'q2',
    focus: 'AIM & ATL Fit',
    question: 'How does LayerLlama fit NITI Aayog-AIM and Atal Tinkering Labs?',
    answer:
      'ATLs already prioritize hands-on making, yet many printers sit underutilized after minor breakages. Our modular kits and Review Port documentation give teachers and mentors a repeatable build path: calibrate the bench, print arm assemblies, and log verified student projects.',
  },
  {
    id: 'q3',
    focus: 'Review Port Role',
    question: 'What exactly is the Review Port and why include it with hardware kits?',
    answer:
      'Hardware fails in education when documentation is scattered. The Review Port serves as the structured inspection and review companion—organizing CAD/STL references, tolerance logs, assembly checkpoints, safety checks, and peer/mentor feedback for every kit build.',
  },
  {
    id: 'q4',
    focus: 'Commercial Path',
    question: 'How will LayerLlama transition from pre-incorporation to a sustainable venture?',
    answer:
      'Post-IISF 2026 validation, we plan to incorporate with a focused pilot batch of Explorer Arm Kits and RepRap Builder Kits supplied to partner colleges, robotics clubs, and ATLs—followed by recurring filament/spare packs, toolhead add-ons, and guided faculty workshops.',
  },
  {
    id: 'q5',
    focus: 'Safety & Reliability',
    question: 'Are DIY printers and robotic arms safe for school and university students?',
    answer:
      'Yes, by design. Our educational robotic arms operate on low-voltage DC power with compliant 3D-printed linkages, and our RepRap kit roadmap mandates thermally protected hotends, clear strain-relieved wiring guides, and pre-run checklist sign-offs inside the Review Port.',
  },
];

export const KIT_TIERS = [
  {
    code: 'Kit 01',
    name: 'Explorer Arm Kit',
    audience: 'Students, ATLs & Robotics Clubs',
    summary: 'A desktop 3D-printed multi-DOF robotic arm kit designed to teach kinematics, motion control, and modular tooling.',
    includes: [
      '3D-printed structural linkage set (printable STL access included)',
      'Fasteners, bearings & standard actuator hardware pack',
      'Open microcontroller wiring guide & starter motion scripts',
      'LayerLlama Review Port build log & assembly checklist',
    ],
    outcome: 'Learners assemble, calibrate, and swap end-effectors (gripper, pen mount, sensor head).',
  },
  {
    code: 'Kit 02',
    name: 'RepRap Builder Kit',
    audience: 'Makerspaces & Engineering Colleges',
    summary: 'A self-replicating, open-architecture DIY 3D printer kit sourced around widely available Indian components.',
    includes: [
      'Aluminum extrusion frame & precision linear motion hardware',
      'Self-printable structural bracket pack & open CAD files',
      'Modular direct-drive toolhead, bed & protected electronics guide',
      'First-layer calibration specimens & troubleshooting handbook',
    ],
    outcome: 'Makers own a serviceable machine capable of printing parts for future lab tools and arms.',
  },
  {
    code: 'Kit 03',
    name: 'AIM Lab Bench Bundle',
    audience: 'Atal Tinkering Labs, Incubators & Institutes',
    summary: 'Integrated fabrication-to-robotics station combining DIY printing, printable arm kits, and mentor onboarding.',
    includes: [
      'RepRap Builder Kit paired with multiple Explorer Arm Kits',
      'Starter filament allocation & common spare hardware kit',
      'Structured workshop curriculum & faculty walkthrough guide',
      'Institution-level Review Port cohort tracking for student builds',
    ],
    outcome: 'Creates a self-sustaining campus lab where students print, test, review, and iterate locally.',
  },
];

export const ROADMAP_PHASES = [
  {
    period: 'Q1 2027',
    title: 'IISF 2026 Showcase & Jury Input',
    points: [
      'Present LayerLlama robotic arm concept, RepRap roadmap & Review Port in Pune',
      'Collect direct evaluation feedback from DST, NITI Aayog-AIM & BIRAC mentors',
      'Shortlist early schools, ATLs & college clubs for pilot kit testing',
    ],
  },
  {
    period: 'Q2 2027',
    title: 'Standardized Pilot Kit Batch',
    points: [
      'Freeze v1 printable arm BOM & locally sourced RepRap motion specification',
      'Run student build workshops to verify assembly clarity and safety checklists',
      'Publish first open-review tolerance logs inside the Review Port',
    ],
  },
  {
    period: 'Q3 2027',
    title: 'Incorporation & Incubation',
    points: [
      'Transition from pre-incorporation to registered entity & pursue DPIIT recognition',
      'Join a DST/AIM-aligned incubator for hardware tooling & pilot grant access',
      'Refine packaging, spares sourcing, and repeatable QA sign-off steps',
    ],
  },
  {
    period: 'Q4 2027–2028',
    title: 'Institutional Kit Deployment',
    points: [
      'Roll out Explorer Arm Kits and AIM Lab Bench Bundles to partner institutions',
      'Add swappable end-effectors for drawing, light pick-and-place & basic lab tasks',
      'Build an Indian maker community contributing reviewed arm & printer upgrades',
    ],
  },
];
