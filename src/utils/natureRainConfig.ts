/**
 * Controlled deterministic particle definitions and alpha-measured sprite
 * bounding boxes for Minecraft Nature Rain (Falling Clouds & Falling Leaves).
 *
 * Both systems are completely independent: separate sprite sheets, non-harmonic
 * durations, separate drift/sway/rotation envelopes, and uncorrelated positions.
 */

export type SpriteBox = {
  x: number;
  y: number;
  w: number;
  h: number;
};

export type CloudAssetVariant = {
  key: "clouds" | "cloudsAlt1" | "cloudsAlt2";
  width: number;
  height: number;
};

/** Actual measured dimensions of the 3 standalone cloud raindrop PNGs */
export const CLOUD_VARIANTS: readonly CloudAssetVariant[] = [
  { key: "clouds", width: 592, height: 306 },
  { key: "cloudsAlt1", width: 464, height: 312 },
  { key: "cloudsAlt2", width: 840, height: 420 },
];

export type LeafAssetVariant = {
  index: number;
  width: number;
  height: number;
};

/** Actual measured dimensions of the 9 standalone leaf & flower PNGs in ASSETS.minecraft.fallingLeaves */
export const LEAF_VARIANTS: readonly LeafAssetVariant[] = [
  { index: 0, width: 489, height: 354 }, // falling-leaves.png
  { index: 1, width: 435, height: 370 }, // falling-leaves - Copy.png
  { index: 2, width: 426, height: 377 }, // falling-leaves - Copy - Copy.png
  { index: 3, width: 384, height: 383 }, // falling-leaves - Copy - Copy - Copy.png
  { index: 4, width: 345, height: 302 }, // falling-leaves - Copy - Copy - Copy - Copy.png
  { index: 5, width: 202, height: 261 }, // pixel-decoration - Copy.png
  { index: 6, width: 214, height: 251 }, // pixel-decoration - Copy - Copy.png
  { index: 7, width: 166, height: 239 }, // pixel-decoration - Copy - Copy - Copy.png
  { index: 8, width: 162, height: 291 }, // pixel-decoration - Copy - Copy - Copy - Copy.png
];

export type CloudParticleConfig = {
  id: string;
  variantIndex: 0 | 1 | 2;
  leftPct: number;
  desktopWidth: number;
  mobileWidth: number;
  fallDurationSec: number;
  delaySec: number;
  driftX: number;
  swayDurationSec: number;
  opacity: number;
  mobileEnabled: boolean;
};

export type LeafParticleConfig = {
  id: string;
  variantIndex: number;
  leftPct: number;
  desktopSize: number;
  mobileSize: number;
  fallDurationSec: number;
  delaySec: number;
  swayX: number;
  swayDurationSec: number;
  spinDurationSec: number;
  spinDirection: 1 | -1;
  startAngleDeg: number;
  opacity: number;
  mobileEnabled: boolean;
};

/**
 * Raindrop Cloud Particle System: 12 tiny, solid (opacity: 1) rain-sized instances
 * on desktop and 6 on mobile using the 3 standalone cloud PNGs, falling steadily
 * like crisp Minecraft rain with non-harmonic durations and subtle wind drift.
 */
export const CLOUD_PARTICLES: readonly CloudParticleConfig[] = [
  { id: "drop-1", variantIndex: 0, leftPct: 4, desktopWidth: 22, mobileWidth: 16, fallDurationSec: 7.4, delaySec: -1.2, driftX: 8, swayDurationSec: 4.1, opacity: 1, mobileEnabled: true },
  { id: "drop-2", variantIndex: 1, leftPct: 14, desktopWidth: 18, mobileWidth: 14, fallDurationSec: 6.5, delaySec: -4.8, driftX: 10, swayDurationSec: 3.7, opacity: 1, mobileEnabled: false },
  { id: "drop-3", variantIndex: 2, leftPct: 23, desktopWidth: 26, mobileWidth: 19, fallDurationSec: 8.9, delaySec: -2.6, driftX: 7, swayDurationSec: 4.9, opacity: 1, mobileEnabled: true },
  { id: "drop-4", variantIndex: 0, leftPct: 33, desktopWidth: 20, mobileWidth: 15, fallDurationSec: 7.1, delaySec: -6.1, driftX: 9, swayDurationSec: 3.9, opacity: 1, mobileEnabled: false },
  { id: "drop-5", variantIndex: 1, leftPct: 41, desktopWidth: 16, mobileWidth: 13, fallDurationSec: 6.2, delaySec: -0.7, driftX: 11, swayDurationSec: 3.4, opacity: 1, mobileEnabled: true },
  { id: "drop-6", variantIndex: 2, leftPct: 50, desktopWidth: 24, mobileWidth: 18, fallDurationSec: 8.3, delaySec: -5.3, driftX: 8, swayDurationSec: 4.6, opacity: 1, mobileEnabled: false },
  { id: "drop-7", variantIndex: 0, leftPct: 59, desktopWidth: 19, mobileWidth: 15, fallDurationSec: 6.9, delaySec: -3.4, driftX: 10, swayDurationSec: 3.8, opacity: 1, mobileEnabled: true },
  { id: "drop-8", variantIndex: 1, leftPct: 68, desktopWidth: 23, mobileWidth: 17, fallDurationSec: 7.8, delaySec: -7.2, driftX: 7, swayDurationSec: 4.3, opacity: 1, mobileEnabled: false },
  { id: "drop-9", variantIndex: 2, leftPct: 76, desktopWidth: 28, mobileWidth: 20, fallDurationSec: 9.4, delaySec: -1.9, driftX: 9, swayDurationSec: 5.1, opacity: 1, mobileEnabled: true },
  { id: "drop-10", variantIndex: 0, leftPct: 84, desktopWidth: 17, mobileWidth: 14, fallDurationSec: 6.6, delaySec: -4.1, driftX: 11, swayDurationSec: 3.5, opacity: 1, mobileEnabled: false },
  { id: "drop-11", variantIndex: 1, leftPct: 91, desktopWidth: 21, mobileWidth: 16, fallDurationSec: 8.1, delaySec: -6.7, driftX: 8, swayDurationSec: 4.4, opacity: 1, mobileEnabled: true },
  { id: "drop-12", variantIndex: 2, leftPct: 96, desktopWidth: 24, mobileWidth: 17, fallDurationSec: 7.5, delaySec: -2.9, driftX: 9, swayDurationSec: 4.0, opacity: 1, mobileEnabled: false },
];

/**
 * Leaf & Flower Particle System: 11 instances on desktop (cycling all 9 standalone
 * leaf & flower PNGs) and 5 instances on mobile.
 * Dynamic breeze sway + independent CW/CCW spin + staggered entry.
 */
export const LEAF_PARTICLES: readonly LeafParticleConfig[] = [
  { id: "leaf-1", variantIndex: 0, leftPct: 11, desktopSize: 30, mobileSize: 22, fallDurationSec: 13.4, delaySec: -2.1, swayX: 34, swayDurationSec: 4.3, spinDurationSec: 7.1, spinDirection: 1, startAngleDeg: 14, opacity: 1, mobileEnabled: true },
  { id: "leaf-2", variantIndex: 5, leftPct: 24, desktopSize: 22, mobileSize: 18, fallDurationSec: 11.7, delaySec: -8.6, swayX: 28, swayDurationSec: 3.8, spinDurationSec: 5.9, spinDirection: -1, startAngleDeg: -28, opacity: 1, mobileEnabled: false },
  { id: "leaf-3", variantIndex: 1, leftPct: 37, desktopSize: 32, mobileSize: 24, fallDurationSec: 16.2, delaySec: -5.4, swayX: 40, swayDurationSec: 5.1, spinDurationSec: 8.4, spinDirection: 1, startAngleDeg: 42, opacity: 1, mobileEnabled: true },
  { id: "leaf-4", variantIndex: 6, leftPct: 49, desktopSize: 24, mobileSize: 19, fallDurationSec: 12.8, delaySec: -11.3, swayX: 30, swayDurationSec: 4.1, spinDurationSec: 6.3, spinDirection: -1, startAngleDeg: -16, opacity: 1, mobileEnabled: false },
  { id: "leaf-5", variantIndex: 2, leftPct: 62, desktopSize: 30, mobileSize: 23, fallDurationSec: 14.9, delaySec: -3.7, swayX: 36, swayDurationSec: 4.7, spinDurationSec: 7.7, spinDirection: 1, startAngleDeg: 65, opacity: 1, mobileEnabled: true },
  { id: "leaf-6", variantIndex: 7, leftPct: 74, desktopSize: 22, mobileSize: 18, fallDurationSec: 17.5, delaySec: -13.9, swayX: 26, swayDurationSec: 5.4, spinDurationSec: 9.1, spinDirection: -1, startAngleDeg: -48, opacity: 1, mobileEnabled: false },
  { id: "leaf-7", variantIndex: 3, leftPct: 86, desktopSize: 28, mobileSize: 22, fallDurationSec: 12.1, delaySec: -9.8, swayX: 32, swayDurationSec: 3.6, spinDurationSec: 5.4, spinDirection: 1, startAngleDeg: 22, opacity: 1, mobileEnabled: false },
  { id: "leaf-8", variantIndex: 8, leftPct: 92, desktopSize: 21, mobileSize: 17, fallDurationSec: 15.6, delaySec: -1.2, swayX: 42, swayDurationSec: 4.9, spinDurationSec: 7.9, spinDirection: -1, startAngleDeg: 110, opacity: 1, mobileEnabled: true },
  { id: "leaf-9", variantIndex: 4, leftPct: 18, desktopSize: 32, mobileSize: 24, fallDurationSec: 18.4, delaySec: -14.7, swayX: 38, swayDurationSec: 5.7, spinDurationSec: 8.8, spinDirection: 1, startAngleDeg: -72, opacity: 1, mobileEnabled: false },
  { id: "leaf-10", variantIndex: 5, leftPct: 55, desktopSize: 23, mobileSize: 19, fallDurationSec: 14.1, delaySec: -6.9, swayX: 44, swayDurationSec: 4.5, spinDurationSec: 6.7, spinDirection: -1, startAngleDeg: 35, opacity: 1, mobileEnabled: true },
  { id: "leaf-11", variantIndex: 2, leftPct: 6, desktopSize: 26, mobileSize: 20, fallDurationSec: 16.8, delaySec: -10.4, swayX: 28, swayDurationSec: 5.2, spinDurationSec: 7.3, spinDirection: 1, startAngleDeg: -32, opacity: 1, mobileEnabled: false },
];
