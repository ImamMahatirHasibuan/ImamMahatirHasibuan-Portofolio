import { type CSSProperties } from "react";
import { ASSETS } from "../config/assets";
import "../styles/minecraft-environment.css";
import PixelSprite, { type PixelSpriteName } from "./PixelSprite";

export type EnvironmentSectionId =
  | "about"
  | "skills"
  | "activities"
  | "projects"
  | "certificates"
  | "contact";

type EnvMotion = "none" | "float" | "sway" | "drift";

type EnvItem = {
  id: string;
  /** Either PNG src path OR PixelSprite name */
  src?: string;
  sprite?: PixelSpriteName;
  /** CSS percentage or px anchors */
  left?: string;
  right?: string;
  top?: string;
  bottom?: string;
  /** Desktop size (px) */
  size: number;
  tabletSize?: number;
  mobileSize?: number;
  mirror?: boolean;
  rotate?: number;
  opacity?: number;
  motion?: EnvMotion;
  delaySec?: number;
  clipTree?: boolean;
  hideOnTablet?: boolean;
  hideOnMobile?: boolean;
};

type EnvVars = CSSProperties & Record<`--${string}`, string | number>;

/**
 * Curated per-section Minecraft decorative compositions.
 * Designed specifically around each section's actual grid/content pockets so
 * empty voids feel rich and alive while keeping 60-70% clean breathing space,
 * zero overlap over headings/cards/buttons, and zero interference with hero zigzags.
 */
const SECTION_ENVIRONMENTS: Record<EnvironmentSectionId, EnvItem[]> = {
  about: [
    {
      id: "about-cloud-1",
      src: ASSETS.hero.clouds,
      left: "4%",
      top: "8%",
      size: 108,
      tabletSize: 78,
      opacity: 0.42,
      motion: "drift",
      hideOnMobile: true,
    },
    {
      id: "about-tree-bl",
      src: ASSETS.education.voxelOakSingle,
      left: "2%",
      bottom: "3%",
      size: 112,
      tabletSize: 82,
      clipTree: true,
      opacity: 0.92,
      hideOnTablet: true,
    },
    {
      id: "about-moss-bl",
      sprite: "mossBlock",
      left: "8.5%",
      bottom: "4%",
      size: 48,
      tabletSize: 38,
      hideOnMobile: true,
    },
    {
      id: "about-flower-y",
      sprite: "flowerYellow",
      left: "13%",
      bottom: "5%",
      size: 30,
      tabletSize: 24,
      mobileSize: 22,
      motion: "sway",
    },
    {
      id: "about-particles",
      sprite: "pixelParticles",
      left: "44%",
      top: "14%",
      size: 46,
      opacity: 0.6,
      motion: "float",
      hideOnMobile: true,
    },
  ],

  skills: [
    {
      id: "skills-cloud-top",
      src: ASSETS.hero.cloudsAlt1,
      right: "22%",
      top: "4%",
      size: 98,
      tabletSize: 72,
      opacity: 0.45,
      motion: "drift",
      hideOnMobile: true,
    },
    {
      id: "skills-tree-bl",
      src: ASSETS.education.voxelOakSingle,
      left: "1.5%",
      bottom: "3%",
      size: 128,
      tabletSize: 90,
      clipTree: true,
      opacity: 0.92,
      hideOnTablet: true,
    },
    {
      id: "skills-grass-bl",
      src: ASSETS.minecraft.grass,
      left: "7.8%",
      bottom: "3.5%",
      size: 56,
      tabletSize: 42,
      hideOnMobile: true,
    },
    {
      id: "skills-dirt-bl",
      src: ASSETS.minecraft.dirt,
      left: "11.2%",
      bottom: "2.2%",
      size: 42,
      tabletSize: 34,
      hideOnMobile: true,
    },
    {
      id: "skills-sapling-tl",
      sprite: "sapling",
      left: "2.2%",
      top: "26%",
      size: 48,
      tabletSize: 36,
      motion: "sway",
      hideOnTablet: true,
    },
    {
      id: "skills-flower-b",
      sprite: "flowerBlue",
      right: "3.5%",
      top: "20%",
      size: 32,
      tabletSize: 24,
      motion: "sway",
      delaySec: -1.1,
      hideOnMobile: true,
    },
    {
      id: "skills-particles",
      sprite: "pixelParticles",
      left: "3.2%",
      top: "52%",
      size: 48,
      opacity: 0.65,
      motion: "float",
      hideOnTablet: true,
    },
  ],

  activities: [
    {
      id: "act-cloud-tr",
      src: ASSETS.hero.cloudsAlt2,
      right: "18%",
      top: "5%",
      size: 112,
      tabletSize: 80,
      opacity: 0.42,
      motion: "drift",
      hideOnMobile: true,
    },
    {
      id: "act-tree-tr",
      src: ASSETS.education.voxelOakSingle,
      right: "3.5%",
      bottom: "13%",
      size: 146,
      tabletSize: 96,
      mirror: true,
      clipTree: true,
      opacity: 0.94,
      hideOnTablet: true,
    },
    {
      id: "act-grass-br",
      sprite: "grassLg",
      right: "14%",
      bottom: "12%",
      size: 54,
      tabletSize: 42,
      hideOnMobile: true,
    },
    {
      id: "act-tallgrass-br",
      sprite: "tallGrass",
      right: "19%",
      bottom: "12.5%",
      size: 44,
      tabletSize: 34,
      motion: "sway",
      hideOnMobile: true,
    },
    {
      id: "act-flower-r",
      sprite: "flowerRed",
      left: "3%",
      bottom: "5%",
      size: 32,
      tabletSize: 24,
      mobileSize: 22,
      motion: "sway",
      delaySec: -0.8,
    },
    {
      id: "act-leaves-tr",
      sprite: "leavesCluster",
      right: "11%",
      bottom: "30%",
      size: 42,
      opacity: 0.85,
      motion: "float",
      hideOnTablet: true,
    },
  ],

  projects: [
    /* Subtle left-side nature accents (keeping heading & cards super readable) */
    {
      id: "proj-cloud-tl",
      src: ASSETS.hero.clouds,
      left: "40%",
      top: "3.5%",
      size: 104,
      tabletSize: 74,
      opacity: 0.44,
      motion: "drift",
      hideOnMobile: true,
    },
    {
      id: "proj-grass-bl",
      src: ASSETS.minecraft.grass,
      left: "2.2%",
      bottom: "4%",
      size: 54,
      tabletSize: 40,
      hideOnMobile: true,
    },
    {
      id: "proj-dirt-bl",
      src: ASSETS.minecraft.dirt,
      left: "5.4%",
      bottom: "2.8%",
      size: 40,
      tabletSize: 32,
      hideOnMobile: true,
    },
    {
      id: "proj-flower-l",
      sprite: "flowerBlue",
      left: "2.8%",
      top: "44%",
      size: 32,
      tabletSize: 24,
      motion: "sway",
      hideOnTablet: true,
    },
    {
      id: "proj-leaf-l",
      src: ASSETS.minecraft.fallingLeaves[1],
      left: "3.2%",
      top: "26%",
      size: 30,
      rotate: -14,
      motion: "float",
      delaySec: -1.4,
      hideOnTablet: true,
    },
    /* Bottom-right open Minecraft clearing (fills empty space beside 2-card bottom row on 4-col desktop) */
    {
      id: "proj-tree-br-main",
      src: ASSETS.education.voxelOakSingle,
      right: "8.5%",
      bottom: "4.5%",
      size: 162,
      tabletSize: 108,
      clipTree: true,
      opacity: 0.96,
      hideOnTablet: true,
    },
    {
      id: "proj-tree-br-sub",
      src: ASSETS.education.voxelOakSingle,
      right: "18.5%",
      bottom: "5.5%",
      size: 110,
      mirror: true,
      clipTree: true,
      opacity: 0.94,
      hideOnTablet: true,
    },
    {
      id: "proj-moss-br",
      sprite: "mossBlock",
      right: "25%",
      bottom: "5.5%",
      size: 62,
      hideOnTablet: true,
    },
    {
      id: "proj-grass-br",
      sprite: "grassMd",
      right: "29.8%",
      bottom: "5.2%",
      size: 50,
      hideOnTablet: true,
    },
    {
      id: "proj-tallgrass-br",
      sprite: "tallGrass",
      right: "15.5%",
      bottom: "5%",
      size: 46,
      motion: "sway",
      hideOnTablet: true,
    },
    {
      id: "proj-flower-red-br",
      sprite: "flowerRed",
      right: "34%",
      bottom: "6%",
      size: 34,
      motion: "sway",
      delaySec: -0.6,
      hideOnTablet: true,
    },
    {
      id: "proj-flower-yel-br",
      sprite: "flowerYellow",
      right: "22.5%",
      bottom: "13%",
      size: 30,
      motion: "sway",
      delaySec: -1.5,
      hideOnTablet: true,
    },
    {
      id: "proj-particles-br",
      sprite: "pixelParticles",
      right: "27%",
      bottom: "18%",
      size: 56,
      opacity: 0.72,
      motion: "float",
      hideOnTablet: true,
    },
  ],

  certificates: [
    /* Subtle sky & left-edge nature details complementing left-aligned hero */
    {
      id: "cert-cloud-mid",
      src: ASSETS.hero.cloudsAlt1,
      left: "44%",
      top: "4%",
      size: 100,
      tabletSize: 72,
      opacity: 0.44,
      motion: "drift",
      hideOnMobile: true,
    },
    {
      id: "cert-leaves-tr",
      sprite: "leavesCluster",
      right: "2.8%",
      top: "30%",
      size: 42,
      opacity: 0.85,
      motion: "float",
      hideOnTablet: true,
    },
    {
      id: "cert-flower-l",
      sprite: "flowerWhite",
      left: "2.6%",
      bottom: "6%",
      size: 32,
      tabletSize: 24,
      mobileSize: 22,
      motion: "sway",
    },
    /* Bottom-right Achievement Sanctuary (fills empty space beside 1-card bottom row on desktop) */
    {
      id: "cert-tree-br-1",
      src: ASSETS.education.voxelOakSingle,
      right: "9%",
      bottom: "4.5%",
      size: 168,
      mirror: true,
      clipTree: true,
      opacity: 0.96,
      hideOnTablet: true,
    },
    {
      id: "cert-tree-br-2",
      src: ASSETS.education.voxelOakSingle,
      right: "21%",
      bottom: "5.2%",
      size: 118,
      clipTree: true,
      opacity: 0.94,
      hideOnTablet: true,
    },
    {
      id: "cert-grass-br",
      src: ASSETS.minecraft.grass,
      right: "31%",
      bottom: "5.5%",
      size: 62,
      hideOnTablet: true,
    },
    {
      id: "cert-dirt-br",
      src: ASSETS.minecraft.dirt,
      right: "35.2%",
      bottom: "4.4%",
      size: 46,
      hideOnTablet: true,
    },
    {
      id: "cert-moss-br",
      sprite: "mossBlock",
      right: "40.5%",
      bottom: "5.5%",
      size: 56,
      hideOnTablet: true,
    },
    {
      id: "cert-sapling-br",
      sprite: "sapling",
      right: "46.5%",
      bottom: "6%",
      size: 52,
      motion: "sway",
      hideOnTablet: true,
    },
    {
      id: "cert-flower-blue-br",
      sprite: "flowerBlue",
      right: "28%",
      bottom: "12%",
      size: 34,
      motion: "sway",
      delaySec: -0.9,
      hideOnTablet: true,
    },
    {
      id: "cert-flower-red-br",
      sprite: "flowerRed",
      right: "52%",
      bottom: "6.5%",
      size: 32,
      motion: "sway",
      delaySec: -1.7,
      hideOnTablet: true,
    },
    {
      id: "cert-grassflower-br",
      sprite: "grassFlower",
      right: "16%",
      bottom: "5.5%",
      size: 38,
      hideOnTablet: true,
    },
    {
      id: "cert-particles-br",
      sprite: "pixelParticles",
      right: "33%",
      bottom: "19%",
      size: 60,
      opacity: 0.72,
      motion: "float",
      hideOnTablet: true,
    },
  ],

  contact: [
    /* Warm welcoming Minecraft campsite grove around the Contact cards */
    {
      id: "contact-cloud-tr",
      src: ASSETS.hero.clouds,
      right: "24%",
      top: "7%",
      size: 112,
      tabletSize: 78,
      opacity: 0.48,
      motion: "drift",
      hideOnMobile: true,
    },
    {
      id: "contact-tree-r1",
      src: ASSETS.education.voxelOakSingle,
      right: "7%",
      top: "8%",
      size: 118,
      tabletSize: 88,
      clipTree: true,
      opacity: 0.94,
      hideOnMobile: true,
    },
    {
      id: "contact-tree-r2",
      src: ASSETS.education.voxelOakSingle,
      right: "15%",
      top: "15%",
      size: 82,
      mirror: true,
      clipTree: true,
      opacity: 0.92,
      hideOnTablet: true,
    },
    {
      id: "contact-grass-r",
      src: ASSETS.minecraft.grass,
      right: "21%",
      bottom: "6%",
      size: 50,
      hideOnTablet: true,
    },
    {
      id: "contact-dirt-r",
      src: ASSETS.minecraft.dirt,
      right: "24.8%",
      bottom: "5%",
      size: 38,
      hideOnTablet: true,
    },
    {
      id: "contact-flower-y",
      sprite: "flowerYellow",
      right: "17.5%",
      bottom: "6.5%",
      size: 30,
      motion: "sway",
      hideOnTablet: true,
    },
    {
      id: "contact-moss-bl",
      sprite: "mossBlock",
      left: "2.8%",
      bottom: "10%",
      size: 52,
      tabletSize: 38,
      hideOnMobile: true,
    },
    {
      id: "contact-sapling-bl",
      sprite: "sapling",
      left: "6.8%",
      bottom: "11%",
      size: 46,
      tabletSize: 34,
      motion: "sway",
      delaySec: -1.1,
      hideOnMobile: true,
    },
    {
      id: "contact-flower-b",
      sprite: "flowerBlue",
      left: "11%",
      bottom: "10.5%",
      size: 30,
      mobileSize: 22,
      motion: "sway",
      delaySec: -0.5,
    },
    {
      id: "contact-particles",
      sprite: "pixelParticles",
      right: "14%",
      top: "20%",
      size: 54,
      opacity: 0.68,
      motion: "float",
      hideOnTablet: true,
    },
  ],
};

type Props = {
  section: EnvironmentSectionId;
};

export default function MinecraftSectionEnvironment({ section }: Props) {
  const items = SECTION_ENVIRONMENTS[section];

  return (
    <div className={`mc-env mc-env--${section}`} aria-hidden="true">
      {items.map((item) => {
        const tSize = item.tabletSize ?? Math.round(item.size * 0.76);
        const mSize = item.mobileSize ?? Math.round(item.size * 0.6);

        const style: EnvVars = {
          left: item.left,
          right: item.right,
          top: item.top,
          bottom: item.bottom,
          "--env-size": `${item.size}px`,
          "--env-size-tablet": `${tSize}px`,
          "--env-size-mobile": `${mSize}px`,
          "--env-rot": `${item.rotate ?? 0}deg`,
          "--env-flip": item.mirror ? -1 : 1,
          "--env-opacity": item.opacity ?? 1,
          "--env-delay": `${item.delaySec ?? 0}s`,
        };

        const cls = [
          "mc-env__item",
          item.motion && item.motion !== "none" ? `mc-env__item--${item.motion}` : "",
          item.clipTree ? "mc-env__item--clip-tree" : "",
          item.hideOnTablet ? "mc-env__item--hide-tablet" : "",
          item.hideOnMobile ? "mc-env__item--hide-mobile" : "",
        ]
          .filter(Boolean)
          .join(" ");

        return (
          <span key={item.id} className={cls} style={style}>
            <span className="mc-env__inner">
              {item.src ? (
                <img
                  src={encodeURI(item.src)}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="mc-env__img"
                />
              ) : item.sprite ? (
                <PixelSprite name={item.sprite} size={item.size} className="mc-env__sprite" />
              ) : null}
            </span>
          </span>
        );
      })}
    </div>
  );
}
