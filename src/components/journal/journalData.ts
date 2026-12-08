import type { LocalizedText } from "../../context/LanguageContext";
import { ACTIVITIES, type ActivityItem } from "../../data/portfolio";
import type { PixelSpriteName } from "../PixelSprite";

/**
 * Exact 8 logical states of the Minecraft Explorer's Journal:
 *   0     = Closed Front Cover
 *   1     = Opening Spread / Table of Contents
 *   2..6  = Five Experience Chapters (preserving exact ACTIVITIES order)
 *   7     = Closing Spread / Back Cover
 */
export type JournalStateIndex = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7;

export const JOURNAL_MIN_STATE: JournalStateIndex = 0;
export const JOURNAL_MAX_STATE: JournalStateIndex = 7;

export type ScrapbookLayoutVariant =
  | "polaroid-stagger"
  | "panorama-stack"
  | "wide-plus-polaroid"
  | "dual-cinematic"
  | "pinned-duo";

export type JournalChapter = {
  stateIndex: 2 | 3 | 4 | 5 | 6;
  chapterNum: string;
  pageLeft: string;
  pageRight: string;
  activity: ActivityItem;
  layoutVariant: ScrapbookLayoutVariant;
  flowerSprite: PixelSpriteName;
  stampKind: "compass" | "recycle" | "sprout" | "lantern" | "shield";
};

const CHAPTER_VISUALS: ReadonlyArray<{
  layoutVariant: ScrapbookLayoutVariant;
  flowerSprite: PixelSpriteName;
  stampKind: JournalChapter["stampKind"];
}> = [
  { layoutVariant: "polaroid-stagger", flowerSprite: "flowerRed", stampKind: "compass" },
  { layoutVariant: "panorama-stack", flowerSprite: "flowerYellow", stampKind: "recycle" },
  { layoutVariant: "wide-plus-polaroid", flowerSprite: "flowerWhite", stampKind: "sprout" },
  { layoutVariant: "dual-cinematic", flowerSprite: "flowerBlue", stampKind: "lantern" },
  { layoutVariant: "pinned-duo", flowerSprite: "grassFlower", stampKind: "shield" },
];

export const JOURNAL_CHAPTERS: JournalChapter[] = ACTIVITIES.slice(0, 5).map((activity, idx) => {
  const vis = CHAPTER_VISUALS[idx] ?? CHAPTER_VISUALS[0];
  const stateIndex = (idx + 2) as 2 | 3 | 4 | 5 | 6;
  const pLeft = idx * 2 + 3;
  const pRight = idx * 2 + 4;
  return {
    stateIndex,
    chapterNum: String(idx + 1).padStart(2, "0"),
    pageLeft: String(pLeft).padStart(2, "0"),
    pageRight: String(pRight).padStart(2, "0"),
    activity,
    layoutVariant: vis.layoutVariant,
    flowerSprite: vis.flowerSprite,
    stampKind: vis.stampKind,
  };
});

export const TOTAL_EXPERIENCE_COUNT = JOURNAL_CHAPTERS.length;
export const TOTAL_EXPERIENCE_PHOTOS = JOURNAL_CHAPTERS.reduce(
  (sum, ch) => sum + ch.activity.images.length,
  0
);

export function getStateLabel(state: JournalStateIndex): LocalizedText {
  if (state === 0) return { en: "Front Cover", id: "Sampul Depan" };
  if (state === 1) return { en: "Table of Contents", id: "Daftar Isi" };
  if (state === 7) return { en: "Closing Page", id: "Halaman Penutup" };
  const ch = JOURNAL_CHAPTERS[state - 2];
  return {
    en: `Chapter ${ch?.chapterNum ?? "01"} / 05`,
    id: `Bab ${ch?.chapterNum ?? "01"} / 05`,
  };
}
