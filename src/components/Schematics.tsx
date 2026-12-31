export function RoboticArmSchematic({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 460 280"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Schematic diagram of LayerLlama 3D-printed modular robotic arm"
    >
      {/* Subtle reference grid lines */}
      <g stroke="#0B3E42" strokeOpacity="0.08" strokeWidth="1">
        <line x1="20" y1="242" x2="440" y2="242" />
        <line x1="120" y1="28" x2="120" y2="242" strokeDasharray="4 4" />
        <line x1="20" y1="140" x2="440" y2="140" strokeDasharray="4 4" />
      </g>

      {/* Motion envelope arc */}
      <path
        d="M 120 226 A 175 175 0 0 1 320 74"
        stroke="#2B8A82"
        strokeOpacity="0.35"
        strokeWidth="1.2"
        strokeDasharray="5 5"
      />
      <path
        d="M 120 226 A 210 210 0 0 1 358 106"
        stroke="#6CA52B"
        strokeOpacity="0.35"
        strokeWidth="1"
        strokeDasharray="3 5"
      />

      {/* Base Platform */}
      <rect x="64" y="220" width="112" height="22" rx="3" fill="#0B3E42" />
      <rect x="76" y="210" width="88" height="10" rx="2" fill="#165B60" />
      <rect x="92" y="190" width="56" height="20" rx="3" fill="#E6EFEA" stroke="#0B3E42" strokeWidth="2" />
      {/* Base Servo Hatch */}
      <line x1="100" y1="196" x2="140" y2="196" stroke="#6CA52B" strokeWidth="2" />
      <line x1="100" y1="202" x2="140" y2="202" stroke="#6CA52B" strokeWidth="1.5" />

      {/* Lower Arm Link (Shoulder -> Elbow) */}
      <g transform="translate(120, 190) rotate(32)">
        <rect x="-15" y="-116" width="30" height="118" rx="14" fill="#FFFFFF" stroke="#0B3E42" strokeWidth="2.2" />
        {/* Printed lattice ribbing */}
        <path d="M -8 -24 L 8 -36 M -8 -48 L 8 -60 M -8 -72 L 8 -84 M -8 -96 L 8 -104" stroke="#6CA52B" strokeWidth="2" strokeLinecap="round" />
        <line x1="0" y1="-22" x2="0" y2="-100" stroke="#0B3E42" strokeOpacity="0.16" strokeWidth="1" />
        {/* Shoulder Joint */}
        <circle cx="0" cy="0" r="14" fill="#0B3E42" />
        <circle cx="0" cy="0" r="6" fill="#8AC83D" />
      </g>

      {/* Elbow position is approx (120 + 116*sin(32), 190 - 116*cos(32)) = (181.5, 91.6) */}
      {/* Upper Arm Link (Elbow -> Wrist) */}
      <g transform="translate(182, 92) rotate(72)">
        <rect x="-12" y="-112" width="24" height="114" rx="11" fill="#EDF4F1" stroke="#0B3E42" strokeWidth="2.2" />
        <rect x="-4" y="-92" width="8" height="72" rx="4" fill="#FFFFFF" stroke="#2B8A82" strokeWidth="1.2" />
        {/* Elbow Joint */}
        <circle cx="0" cy="0" r="12" fill="#0B3E42" />
        <circle cx="0" cy="0" r="5" fill="#8AC83D" />
      </g>

      {/* Wrist position approx (182 + 110*sin(72), 92 - 110*cos(72)) = (286.6, 58) */}
      {/* Wrist & Modular End-Effector */}
      <g transform="translate(287, 58) rotate(118)">
        <rect x="-11" y="-26" width="22" height="28" rx="4" fill="#165B60" stroke="#0B3E42" strokeWidth="1.8" />
        {/* Quick-swap collar */}
        <rect x="-14" y="-33" width="28" height="7" rx="2" fill="#8AC83D" stroke="#0B3E42" strokeWidth="1.4" />
        {/* Gripper Jaws */}
        <path d="M -9 -33 L -18 -52 L -11 -68 L -5 -65 L -10 -52 L -4 -33" fill="#FFFFFF" stroke="#0B3E42" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M 9 -33 L 18 -52 L 11 -68 L 5 -65 L 10 -52 L 4 -33" fill="#FFFFFF" stroke="#0B3E42" strokeWidth="1.8" strokeLinejoin="round" />
        {/* Wrist Joint */}
        <circle cx="0" cy="0" r="9" fill="#0B3E42" />
        <circle cx="0" cy="0" r="3.5" fill="#FFFFFF" />
      </g>

      {/* Workpiece Cube */}
      <g transform="translate(342, 102)">
        <rect x="0" y="0" width="20" height="20" rx="2" fill="#8AC83D" fillOpacity="0.28" stroke="#477414" strokeWidth="1.5" strokeDasharray="3 2" />
      </g>

      {/* Clean Technical Callout Lines */}
      <g fontFamily="IBM Plex Mono, monospace" fontSize="10" fill="#0B3E42">
        {/* Base */}
        <line x1="176" y1="228" x2="218" y2="228" stroke="#0B3E42" strokeOpacity="0.5" strokeWidth="1" />
        <circle cx="176" cy="228" r="2.2" fill="#0B3E42" />
        <text x="224" y="231" fontWeight="500">BASE TURRET · J1</text>

        {/* Shoulder */}
        <line x1="106" y1="184" x2="54" y2="162" stroke="#0B3E42" strokeOpacity="0.5" strokeWidth="1" />
        <circle cx="106" cy="184" r="2.2" fill="#0B3E42" />
        <text x="16" y="154" fontWeight="500">SHOULDER</text>
        <text x="16" y="166" fill="#4C6163" fontSize="9">3D-printed truss</text>

        {/* Elbow */}
        <line x1="175" y1="81" x2="128" y2="48" stroke="#0B3E42" strokeOpacity="0.5" strokeWidth="1" />
        <circle cx="175" cy="81" r="2.2" fill="#0B3E42" />
        <text x="58" y="42" fontWeight="500">ELBOW · J3</text>
        <text x="58" y="54" fill="#4C6163" fontSize="9">Bearing press-fit</text>

        {/* Toolhead */}
        <line x1="348" y1="82" x2="365" y2="48" stroke="#0B3E42" strokeOpacity="0.5" strokeWidth="1" />
        <circle cx="348" cy="82" r="2.2" fill="#6CA52B" />
        <text x="330" y="34" fontWeight="500">MODULAR TOOLHEAD</text>
        <text x="330" y="46" fill="#4C6163" fontSize="9">Gripper / Pen / Sensor</text>
      </g>

      {/* Axis Legend */}
      <g transform="translate(364, 212)" fontFamily="IBM Plex Mono, monospace" fontSize="9" fill="#4C6163">
        <line x1="0" y1="16" x2="34" y2="16" stroke="#0B3E42" strokeWidth="1.2" />
        <line x1="0" y1="16" x2="0" y2="-16" stroke="#6CA52B" strokeWidth="1.2" />
        <text x="38" y="19">X / R</text>
        <text x="-4" y="-21">Z</text>
      </g>
    </svg>
  );
}

export function RepRapPrinterSchematic({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 460 280"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Schematic diagram of RepRap-inspired self-replicating DIY 3D printer"
    >
      {/* Ground line */}
      <line x1="30" y1="242" x2="430" y2="242" stroke="#0B3E42" strokeOpacity="0.16" strokeWidth="1.2" />

      {/* Filament Spool (Top Right) */}
      <g transform="translate(278, 22)">
        <circle cx="0" cy="18" r="18" fill="#FFFFFF" stroke="#0B3E42" strokeWidth="1.8" />
        <circle cx="0" cy="18" r="12" stroke="#6CA52B" strokeWidth="3.5" strokeDasharray="6 2" />
        <circle cx="0" cy="18" r="4.5" fill="#0B3E42" />
        {/* Filament feed line */}
        <path d="M -18 18 C -60 18 -72 56 -72 88" stroke="#6CA52B" strokeWidth="2" strokeDasharray="4 2" />
      </g>

      {/* Outer Extrusion Frame */}
      <rect x="108" y="54" width="16" height="188" fill="#DDE7E4" stroke="#0B3E42" strokeWidth="2" />
      <rect x="262" y="54" width="16" height="188" fill="#DDE7E4" stroke="#0B3E42" strokeWidth="2" />
      {/* Top crossbar */}
      <rect x="100" y="44" width="186" height="16" rx="2" fill="#0B3E42" />
      {/* Bottom frame rail */}
      <rect x="92" y="226" width="202" height="16" rx="2" fill="#0B3E42" />

      {/* Self-Printed Corner Brackets (highlighted lime) */}
      <path d="M 124 60 L 146 60 L 124 82 Z" fill="#8AC83D" stroke="#0B3E42" strokeWidth="1.4" />
      <path d="M 262 60 L 240 60 L 262 82 Z" fill="#8AC83D" stroke="#0B3E42" strokeWidth="1.4" />
      <path d="M 124 226 L 148 226 L 124 202 Z" fill="#8AC83D" stroke="#0B3E42" strokeWidth="1.4" />
      <path d="M 262 226 L 238 226 L 262 202 Z" fill="#8AC83D" stroke="#0B3E42" strokeWidth="1.4" />

      {/* Z-Axis Lead Screws */}
      <line x1="134" y1="60" x2="134" y2="226" stroke="#2B8A82" strokeWidth="2.5" strokeDasharray="3 2" />
      <line x1="252" y1="60" x2="252" y2="226" stroke="#2B8A82" strokeWidth="2.5" strokeDasharray="3 2" />

      {/* Stepper Motors */}
      <rect x="124" y="206" width="20" height="20" rx="2" fill="#165B60" stroke="#0B3E42" strokeWidth="1.4" />
      <rect x="242" y="206" width="20" height="20" rx="2" fill="#165B60" stroke="#0B3E42" strokeWidth="1.4" />

      {/* X-Axis Gantry Rail */}
      <rect x="114" y="102" width="158" height="10" rx="2" fill="#165B60" stroke="#0B3E42" strokeWidth="1.6" />
      <rect x="108" y="96" width="22" height="22" rx="3" fill="#8AC83D" stroke="#0B3E42" strokeWidth="1.6" />
      <rect x="256" y="96" width="22" height="22" rx="3" fill="#8AC83D" stroke="#0B3E42" strokeWidth="1.6" />

      {/* Direct-Drive Toolhead Carriage */}
      <g transform="translate(186, 86)">
        <rect x="0" y="0" width="40" height="44" rx="4" fill="#FFFFFF" stroke="#0B3E42" strokeWidth="2" />
        <rect x="6" y="6" width="28" height="14" rx="2" fill="#0B3E42" />
        {/* Cooling fan circle */}
        <circle cx="20" cy="31" r="8" fill="#EDF4F1" stroke="#2B8A82" strokeWidth="1.4" />
        {/* Hotend Nozzle */}
        <polygon points="15,44 25,44 20,56" fill="#6CA52B" stroke="#0B3E42" strokeWidth="1.4" />
      </g>

      {/* Part being printed (Robotic Arm Link Silhouette!) */}
      <g transform="translate(172, 144)">
        <path d="M 10 38 L 62 38 L 62 24 L 38 24 L 38 14 L 10 14 Z" fill="#8AC83D" fillOpacity="0.28" stroke="#477414" strokeWidth="1.4" />
        <line x1="10" y1="32" x2="62" y2="32" stroke="#477414" strokeOpacity="0.55" strokeWidth="1" />
        <line x1="10" y1="26" x2="62" y2="26" stroke="#477414" strokeOpacity="0.55" strokeWidth="1" />
        <line x1="10" y1="20" x2="38" y2="20" stroke="#477414" strokeOpacity="0.55" strokeWidth="1" />
      </g>

      {/* Heated Build Plate */}
      <rect x="138" y="182" width="110" height="10" rx="2" fill="#0B3E42" />
      <line x1="146" y1="184" x2="240" y2="184" stroke="#8AC83D" strokeWidth="2" />
      {/* Bed springs / mounts */}
      <rect x="150" y="192" width="8" height="12" fill="none" stroke="#2B8A82" strokeWidth="1.5" />
      <rect x="228" y="192" width="8" height="12" fill="none" stroke="#2B8A82" strokeWidth="1.5" />
      <rect x="142" y="204" width="102" height="5" fill="#DDE7E4" stroke="#0B3E42" strokeWidth="1.2" />

      {/* Technical Callouts */}
      <g fontFamily="IBM Plex Mono, monospace" fontSize="10" fill="#0B3E42">
        {/* Top frame */}
        <line x1="100" y1="48" x2="64" y2="48" stroke="#0B3E42" strokeOpacity="0.5" strokeWidth="1" />
        <text x="14" y="45" fontWeight="500">EXTRUSION</text>
        <text x="14" y="57" fill="#4C6163" fontSize="9">Local sourced</text>

        {/* Self-printed bracket */}
        <line x1="126" y1="216" x2="72" y2="196" stroke="#0B3E42" strokeOpacity="0.5" strokeWidth="1" />
        <circle cx="126" cy="216" r="2.2" fill="#6CA52B" />
        <text x="8" y="188" fontWeight="500">SELF-PRINTED</text>
        <text x="8" y="200" fill="#4C6163" fontSize="9">Bracket joints</text>

        {/* Toolhead */}
        <line x1="226" y1="108" x2="310" y2="108" stroke="#0B3E42" strokeOpacity="0.5" strokeWidth="1" />
        <circle cx="226" cy="108" r="2.2" fill="#0B3E42" />
        <text x="316" y="106" fontWeight="500">OPEN TOOLHEAD</text>
        <text x="316" y="118" fill="#4C6163" fontSize="9">Repairable hotend</text>

        {/* Printing arm part */}
        <line x1="234" y1="168" x2="310" y2="168" stroke="#0B3E42" strokeOpacity="0.5" strokeWidth="1" />
        <circle cx="234" cy="168" r="2.2" fill="#6CA52B" />
        <text x="316" y="165" fontWeight="500">ARM LINK OUTPUT</text>
        <text x="316" y="177" fill="#4C6163" fontSize="9">RepRap self-replicates</text>

        {/* Heated Bed */}
        <line x1="248" y1="196" x2="310" y2="218" stroke="#0B3E42" strokeOpacity="0.5" strokeWidth="1" />
        <circle cx="248" cy="196" r="2.2" fill="#0B3E42" />
        <text x="316" y="216" fontWeight="500">OPEN CONTROLLER</text>
        <text x="316" y="228" fill="#4C6163" fontSize="9">12V/24V protected</text>
      </g>
    </svg>
  );
}

export function EcosystemFlywheel({ className = '' }: { className?: string }) {
  const nodes = [
    { cx: 190, cy: 48, num: '01', line1: 'Build DIY', line2: 'Printer' },
    { cx: 332, cy: 146, num: '02', line1: 'Print Arm', line2: '& Spares' },
    { cx: 274, cy: 264, num: '03', line1: 'Verify in', line2: 'Review Port' },
    { cx: 106, cy: 264, num: '04', line1: 'Deploy', line2: 'AIM Kits' },
    { cx: 48, cy: 146, num: '05', line1: 'Students', line2: 'Iterate' },
  ];

  return (
    <svg
      viewBox="0 0 380 320"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Closed-loop LayerLlama RepRap fabrication and robotics flywheel"
    >
      {/* Orbital ring */}
      <circle
        cx="190"
        cy="170"
        r="116"
        stroke="#0B3E42"
        strokeOpacity="0.22"
        strokeWidth="1.5"
        strokeDasharray="6 6"
      />
      <circle
        cx="190"
        cy="170"
        r="70"
        fill="#EDF4F1"
        stroke="#0B3E42"
        strokeWidth="1.5"
      />
      {/* Directional arrow chevrons along the ring */}
      <polygon points="274,78 286,88 271,92" fill="#6CA52B" />
      <polygon points="315,212 310,227 301,214" fill="#6CA52B" />
      <polygon points="184,286 198,292 186,298" fill="#6CA52B" />
      <polygon points="68,214 77,201 82,217" fill="#6CA52B" />
      <polygon points="99,91 114,84 111,99" fill="#6CA52B" />

      {/* Center Label */}
      <text
        x="190"
        y="163"
        textAnchor="middle"
        fontFamily="Bricolage Grotesque, sans-serif"
        fontSize="16"
        fontWeight="700"
        fill="#0B3E42"
      >
        Self-Reliant
      </text>
      <text
        x="190"
        y="183"
        textAnchor="middle"
        fontFamily="Bricolage Grotesque, sans-serif"
        fontSize="16"
        fontWeight="700"
        fill="#477414"
      >
        Lab Loop
      </text>

      {/* Nodes */}
      {nodes.map((node) => (
        <g key={node.num}>
          <rect
            x={node.cx - 46}
            y={node.cy - 28}
            width="92"
            height="56"
            rx="8"
            fill="#FFFFFF"
            stroke="#0B3E42"
            strokeWidth="1.6"
          />
          <text
            x={node.cx}
            y={node.cy - 10}
            textAnchor="middle"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="9"
            fontWeight="600"
            fill="#477414"
          >
            {node.num}
          </text>
          <text
            x={node.cx}
            y={node.cy + 6}
            textAnchor="middle"
            fontFamily="DM Sans, sans-serif"
            fontSize="11.5"
            fontWeight="600"
            fill="#0B3E42"
          >
            {node.line1}
          </text>
          <text
            x={node.cx}
            y={node.cy + 20}
            textAnchor="middle"
            fontFamily="DM Sans, sans-serif"
            fontSize="11.5"
            fontWeight="500"
            fill="#4C6163"
          >
            {node.line2}
          </text>
        </g>
      ))}
    </svg>
  );
}
