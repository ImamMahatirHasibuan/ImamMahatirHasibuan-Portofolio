type Props = {
  variant: "desktop" | "mobile";
};

/**
 * Full-width open-world cubic-Bezier zigzag S-curve for Desktop (1320 x 820).
 * Flows seamlessly across the entire section width:
 *   Waterfall (154, 112) -> SD (363, 169)
 *   -> wide right sweep (1120, 265) -> SMP (917, 365)
 *   -> wide left sweep (205, 505) -> SMA (383, 566)
 *   -> final right sweep -> University (865, 723) -> Milestone Dock (1162, 724).
 */
const DESKTOP_RIVER_PATH =
  "M 154 112 " +
  "C 218 152, 276 164, 396 170 " +
  "C 668 184, 1118 182, 1118 274 " +
  "C 1118 354, 960 364, 748 390 " +
  "C 482 422, 198 442, 206 520 " +
  "C 214 592, 420 606, 616 642 " +
  "C 758 668, 764 720, 908 724 " +
  "C 1004 726, 1088 724, 1164 722";

/**
 * Continuous vertical S-curve for Mobile Portrait (360 x 1120).
 * Flows from top Waterfall (180, 106) -> SD left (102, 246)
 * -> SMP right (254, 465) -> SMA left (102, 685)
 * -> University right (248, 900) -> bottom Dock (180, 1038).
 */
const MOBILE_RIVER_PATH =
  "M 180 106 " +
  "C 180 156, 102 182, 102 246 " +
  "C 102 320, 254 378, 254 465 " +
  "C 254 552, 102 600, 102 685 " +
  "C 102 770, 248 820, 248 900 " +
  "C 248 962, 180 986, 180 1038";

/** Decorative pixelated water glint tiles placed along the water surface */
const DESKTOP_VOXEL_GLINTS = [
  { x: 252, y: 146, w: 20, h: 10, opacity: 0.45 },
  { x: 492, y: 168, w: 24, h: 10, opacity: 0.4 },
  { x: 792, y: 184, w: 22, h: 10, opacity: 0.42 },
  { x: 1068, y: 248, w: 14, h: 14, opacity: 0.36 },
  { x: 1022, y: 326, w: 20, h: 10, opacity: 0.42 },
  { x: 678, y: 392, w: 24, h: 10, opacity: 0.38 },
  { x: 392, y: 432, w: 20, h: 10, opacity: 0.44 },
  { x: 218, y: 506, w: 14, h: 14, opacity: 0.38 },
  { x: 512, y: 616, w: 22, h: 10, opacity: 0.42 },
  { x: 718, y: 672, w: 20, h: 10, opacity: 0.36 },
  { x: 998, y: 716, w: 24, h: 10, opacity: 0.44 },
];

const MOBILE_VOXEL_GLINTS = [
  { x: 148, y: 158, w: 12, h: 8, opacity: 0.42 },
  { x: 118, y: 294, w: 14, h: 8, opacity: 0.38 },
  { x: 208, y: 374, w: 14, h: 8, opacity: 0.4 },
  { x: 234, y: 518, w: 12, h: 10, opacity: 0.38 },
  { x: 144, y: 602, w: 14, h: 8, opacity: 0.42 },
  { x: 124, y: 742, w: 14, h: 8, opacity: 0.38 },
  { x: 214, y: 824, w: 14, h: 8, opacity: 0.42 },
  { x: 194, y: 966, w: 12, h: 10, opacity: 0.38 },
];

export default function EducationRiverPath({ variant }: Props) {
  const isDesktop = variant === "desktop";
  const viewBox = isDesktop ? "0 0 1320 820" : "0 0 360 1120";
  const pathD = isDesktop ? DESKTOP_RIVER_PATH : MOBILE_RIVER_PATH;
  const glints = isDesktop ? DESKTOP_VOXEL_GLINTS : MOBILE_VOXEL_GLINTS;
  const idSuffix = isDesktop ? "desktop" : "mobile";

  return (
    <svg
      className={`edu-river__svg edu-river__svg--${variant}`}
      viewBox={viewBox}
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        {/* Main bright Minecraft river water gradient */}
        <linearGradient id={`edu-water-grad-${idSuffix}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#35bcff" />
          <stop offset="46%" stopColor="#1e94f2" />
          <stop offset="100%" stopColor="#1674d1" />
        </linearGradient>

        {/* Soft shallow aqua edge */}
        <linearGradient id={`edu-shallow-grad-${idSuffix}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#84dfff" />
          <stop offset="100%" stopColor="#48bbf6" />
        </linearGradient>

        {/* Subtle pixel-checker water texture pattern for voxel depth */}
        <pattern
          id={`edu-voxel-water-${idSuffix}`}
          width={isDesktop ? "24" : "18"}
          height={isDesktop ? "24" : "18"}
          patternUnits="userSpaceOnUse"
        >
          <rect width="12" height="12" fill="rgba(255, 255, 255, 0.09)" />
          <rect x="12" y="12" width="12" height="12" fill="rgba(12, 74, 150, 0.09)" />
          <rect x="12" y="0" width="12" height="12" fill="rgba(147, 224, 255, 0.07)" />
        </pattern>
      </defs>

      {/* LAYER 0A: Soft Organic Meadow Wash Blending River Into Cream Landscape */}
      <path
        d={pathD}
        fill="none"
        stroke="#7bc148"
        strokeWidth={isDesktop ? 176 : 114}
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.16"
      />

      {/* LAYER 0B: Earth / Dirt Inner Riverbank */}
      <path
        d={pathD}
        fill="none"
        stroke="#8d5e37"
        strokeWidth={isDesktop ? 132 : 94}
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.72"
      />

      {/* LAYER 0C: Grass Edge Lip */}
      <path
        d={pathD}
        fill="none"
        stroke="#5ca132"
        strokeWidth={isDesktop ? 123 : 88}
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.86"
      />

      {/* LAYER 1: Shallow Light-Blue Shoreline */}
      <path
        d={pathD}
        fill="none"
        stroke={`url(#edu-shallow-grad-${idSuffix})`}
        strokeWidth={isDesktop ? 108 : 78}
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* LAYER 2: Main Bright Minecraft Blue Water Body */}
      <path
        d={pathD}
        fill="none"
        stroke={`url(#edu-water-grad-${idSuffix})`}
        strokeWidth={isDesktop ? 94 : 66}
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* LAYER 3: Pixelated Voxel Water Pattern Overlay */}
      <path
        d={pathD}
        fill="none"
        stroke={`url(#edu-voxel-water-${idSuffix})`}
        strokeWidth={isDesktop ? 92 : 64}
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* LAYER 4A: Primary Flowing Water Current Highlights */}
      <path
        className="edu-river__current edu-river__current--primary"
        d={pathD}
        fill="none"
        stroke="rgba(228, 249, 255, 0.58)"
        strokeWidth={isDesktop ? 7 : 5}
        strokeLinecap="square"
        strokeDasharray={isDesktop ? "28 40 14 46" : "18 28 10 34"}
      />

      {/* LAYER 4B: Secondary Offset Current Shimmer */}
      <path
        className="edu-river__current edu-river__current--secondary"
        d={pathD}
        fill="none"
        stroke="rgba(165, 232, 255, 0.44)"
        strokeWidth={isDesktop ? 22 : 14}
        strokeLinecap="butt"
        strokeDasharray={isDesktop ? "14 78" : "10 56"}
      />

      {/* LAYER 4C: Subtle Foam Edge Dashes */}
      <path
        className="edu-river__current edu-river__current--foam"
        d={pathD}
        fill="none"
        stroke="rgba(255, 255, 255, 0.24)"
        strokeWidth={isDesktop ? 104 : 74}
        strokeLinecap="round"
        strokeDasharray={isDesktop ? "4 24" : "3 18"}
      />

      {/* Pixelated Voxel Glint Blocks */}
      <g className="edu-river__glints">
        {glints.map((g, idx) => (
          <rect
            key={idx}
            x={g.x}
            y={g.y}
            width={g.w}
            height={g.h}
            rx="1.5"
            fill="#dcf4ff"
            opacity={g.opacity}
            className={`edu-river__glint edu-river__glint--${(idx % 3) + 1}`}
          />
        ))}
      </g>
    </svg>
  );
}
