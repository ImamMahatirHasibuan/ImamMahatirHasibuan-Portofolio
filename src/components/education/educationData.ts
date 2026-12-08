import { ASSETS } from "../../config/assets";
import type { LocalizedText } from "../../context/LanguageContext";
import { EDUCATION_LIST, type EducationItem } from "../../data/portfolio";

export type EducationStageId = "sd" | "smp" | "sma" | "university";

export type EducationStageMeta = {
  id: EducationStageId;
  stepNumber: number;
  shortTag: string;
  stageTitle: LocalizedText;
  characterSrc: string;
  /** True when the swimming character should be mirrored horizontally to match river current */
  flipDesktop: boolean;
  flipMobile: boolean;
  /** Which side of the river bend the wooden milestone sign sits on */
  signSideDesktop: "left" | "right";
  signSideMobile: "left" | "right";
  /** Percentage anchor coordinates inside wide Desktop SVG space (1320 x 820) */
  desktopCharPos: { x: number; y: number };
  desktopSignPos: { x: number; y: number };
  /** Percentage anchor coordinates inside Mobile SVG space (360 x 1120) */
  mobileCharPos: { x: number; y: number };
  mobileSignPos: { x: number; y: number };
  /** Distinct swimming animation timing so the 4 characters move organically */
  swimDurationSec: number;
  swimDelaySec: number;
  /** Base desktop/mobile character widths (px) reflecting gradual growth SD -> University */
  desktopCharWidth: number;
  mobileCharWidth: number;
  /** Original education item from EDUCATION_LIST (never mutated) */
  item: EducationItem;
};

function findEducationItem(matcher: RegExp, fallbackIndex: number): EducationItem {
  return EDUCATION_LIST.find((e) => matcher.test(e.name)) ?? EDUCATION_LIST[fallbackIndex];
}

/**
 * Chronological Open River Adventure stages: SD -> SMP -> SMA -> University.
 * Coordinates align exactly to the wide open-world SVG curves in EducationRiverPath.tsx:
 *   Desktop viewBox: 0 0 1320 820 (full-width cinematic open environment)
 *   Mobile  viewBox: 0 0 360 1120 (portrait vertical S-curve)
 */
export const EDUCATION_RIVER_STAGES: EducationStageMeta[] = [
  {
    id: "sd",
    stepNumber: 1,
    shortTag: "SD",
    stageTitle: { en: "Elementary School", id: "Sekolah Dasar" },
    characterSrc: ASSETS.education.characters.sd,
    flipDesktop: false,
    flipMobile: false,
    signSideDesktop: "right",
    signSideMobile: "right",
    desktopCharPos: { x: 27.5, y: 20.6 },
    desktopSignPos: { x: 52.5, y: 12.8 },
    mobileCharPos: { x: 28.5, y: 22.0 },
    mobileSignPos: { x: 71.5, y: 21.5 },
    swimDurationSec: 3.1,
    swimDelaySec: 0,
    desktopCharWidth: 138,
    mobileCharWidth: 88,
    item: findEducationItem(/SDS\s+IT\s+Mutiara/i, 3),
  },
  {
    id: "smp",
    stepNumber: 2,
    shortTag: "SMP",
    stageTitle: { en: "Junior High School", id: "Sekolah Menengah Pertama" },
    characterSrc: ASSETS.education.characters.smp,
    flipDesktop: true,
    flipMobile: true,
    signSideDesktop: "left",
    signSideMobile: "left",
    desktopCharPos: { x: 69.5, y: 44.5 },
    desktopSignPos: { x: 39.0, y: 36.2 },
    mobileCharPos: { x: 70.5, y: 41.5 },
    mobileSignPos: { x: 28.5, y: 41.0 },
    swimDurationSec: 3.5,
    swimDelaySec: -0.9,
    desktopCharWidth: 146,
    mobileCharWidth: 92,
    item: findEducationItem(/SMPS\s+IT\s+Mutiara/i, 2),
  },
  {
    id: "sma",
    stepNumber: 3,
    shortTag: "SMA",
    stageTitle: { en: "Senior High School", id: "Sekolah Menengah Atas" },
    characterSrc: ASSETS.education.characters.sma,
    flipDesktop: false,
    flipMobile: false,
    signSideDesktop: "right",
    signSideMobile: "right",
    desktopCharPos: { x: 29.0, y: 69.0 },
    desktopSignPos: { x: 58.0, y: 62.0 },
    mobileCharPos: { x: 28.5, y: 61.2 },
    mobileSignPos: { x: 71.5, y: 60.8 },
    swimDurationSec: 3.3,
    swimDelaySec: -1.7,
    desktopCharWidth: 152,
    mobileCharWidth: 94,
    item: findEducationItem(/SMAS\s+Cendana/i, 1),
  },
  {
    id: "university",
    stepNumber: 4,
    shortTag: "UNI",
    stageTitle: { en: "University", id: "Universitas" },
    characterSrc: ASSETS.education.characters.university,
    flipDesktop: false,
    flipMobile: true,
    signSideDesktop: "left",
    signSideMobile: "left",
    desktopCharPos: { x: 65.5, y: 88.2 },
    desktopSignPos: { x: 36.5, y: 86.2 },
    mobileCharPos: { x: 68.5, y: 80.5 },
    mobileSignPos: { x: 28.5, y: 80.0 },
    swimDurationSec: 3.7,
    swimDelaySec: -2.4,
    desktopCharWidth: 162,
    mobileCharWidth: 98,
    item: findEducationItem(/Binus\s+University/i, 0),
  },
];
