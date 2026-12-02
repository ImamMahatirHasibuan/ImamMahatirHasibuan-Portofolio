import { ASSETS } from "../config/assets";

export type DecoratedSectionId =
  | "about"
  | "education"
  | "skills"
  | "activities"
  | "projects"
  | "certificates";

type SectionDecorationConfig = {
  src: string;
  width: number;
  height: number;
  side: "left" | "right";
  mirror: boolean;
  hasScrim: boolean;
};

/**
 * Centralized single-use Minecraft Zigzag Section Hero Decoration map.
 * Each asset is assigned to exactly one portfolio section:
 *   About Me (RIGHT)        -> hero-landscape.png
 *   Education (LEFT)        -> hero-background.png (mirrored)
 *   Skills (RIGHT)          -> minecraft-trees.png
 *   Campus Activities (LEFT)-> hero-campus-activities.png (mirrored)
 *   Projects (RIGHT)        -> hero-project.jpg (contain, uncropped)
 *   Certificates (LEFT)     -> hero-certificates.jpg (contain, uncropped)
 */
export const SECTION_DECORATIONS: Record<DecoratedSectionId, SectionDecorationConfig> = {
  about: {
    src: ASSETS.hero.landscape,
    width: 2048,
    height: 768,
    side: "right",
    mirror: false,
    hasScrim: true,
  },
  education: {
    src: ASSETS.hero.background,
    width: 1672,
    height: 941,
    side: "left",
    mirror: true,
    hasScrim: true,
  },
  skills: {
    src: ASSETS.hero.trees,
    width: 1536,
    height: 1024,
    side: "right",
    mirror: false,
    hasScrim: true,
  },
  activities: {
    src: ASSETS.hero.campusActivities,
    width: 1672,
    height: 941,
    side: "left",
    mirror: true,
    hasScrim: true,
  },
  projects: {
    src: ASSETS.hero.projects,
    width: 735,
    height: 412,
    side: "right",
    mirror: false,
    hasScrim: true,
  },
  certificates: {
    src: ASSETS.hero.certificates,
    width: 735,
    height: 447,
    side: "left",
    mirror: false,
    hasScrim: true,
  },
};

type Props = {
  section: DecoratedSectionId;
};

export default function SectionDecoration({ section }: Props) {
  const { src, width, height, side, mirror, hasScrim } = SECTION_DECORATIONS[section];

  return (
    <div className={`mc-section__bg mc-section__bg--${side}`} aria-hidden="true">
      <img
        src={src}
        alt=""
        width={width}
        height={height}
        loading="lazy"
        decoding="async"
        className={`mc-section__decor mc-section__decor--${side} mc-section__decor--${section}${
          mirror ? " is-mirrored" : ""
        }`}
      />
      {hasScrim && <div className={`mc-section__scrim mc-section__scrim--${section}`} />}
    </div>
  );
}
