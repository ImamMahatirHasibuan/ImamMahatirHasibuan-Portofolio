import { type CSSProperties } from "react";
import PixelSprite, { type PixelSpriteName } from "./PixelSprite";

export type CornerPosition = "top-left" | "top-right" | "bottom-left" | "bottom-right";

export type CornerDecorationProps = {
  /** Vite public path to a transparent PNG asset (use either src or sprite) */
  src?: string;
  /** Sprite name from pixel-decoration.png sprite sheet (use either sprite or src) */
  sprite?: PixelSpriteName;
  position: CornerPosition;
  /** Desktop size in px (width for src, height for sprite) */
  size?: number;
  /** Optional tablet size in px (<= 1024px); defaults to ~0.78 * size */
  tabletSize?: number;
  /** Optional mobile size in px (<= 768px); defaults to ~0.62 * size */
  mobileSize?: number;
  /** Horizontal CSS mirror (scaleX(-1)) */
  mirror?: boolean;
  /** Subtle rotation angle in degrees */
  rotate?: number;
  /** Outward/inward horizontal offset in px (negative extends slightly past corner) */
  offsetX?: number;
  /** Outward/inward vertical offset in px (negative extends slightly past corner) */
  offsetY?: number;
  opacity?: number;
  zIndex?: number;
  /** Hide on narrow mobile screens (<= 768px) to prevent visual crowding */
  hideOnMobile?: boolean;
  /** Apply very gentle breeze sway animation (respects prefers-reduced-motion) */
  sway?: boolean;
  eager?: boolean;
  className?: string;
};

type CornerVars = CSSProperties & Record<`--${string}`, string | number>;

/**
 * Reusable Minecraft Nature Corner Decoration.
 * Anchors transparently onto any position: relative container corner using
 * pointer-events: none, object-fit: contain, and pure-CSS responsive sizing.
 */
export default function MinecraftCornerDecoration({
  src,
  sprite,
  position,
  size = 36,
  tabletSize,
  mobileSize,
  mirror = false,
  rotate = 0,
  offsetX = -10,
  offsetY = -10,
  opacity = 1,
  zIndex = 3,
  hideOnMobile = false,
  sway = false,
  eager = false,
  className = "",
}: CornerDecorationProps) {
  const tSize = tabletSize ?? Math.round(size * 0.78);
  const mSize = mobileSize ?? Math.round(size * 0.62);

  const style: CornerVars = {
    "--corner-size": `${size}px`,
    "--corner-size-tablet": `${tSize}px`,
    "--corner-size-mobile": `${mSize}px`,
    "--corner-x": `${offsetX}px`,
    "--corner-y": `${offsetY}px`,
    "--corner-rot": `${rotate}deg`,
    "--corner-flip": mirror ? -1 : 1,
    "--corner-opacity": opacity,
    zIndex,
  };

  const classes = [
    "mc-corner-decor",
    `mc-corner-decor--${position}`,
    hideOnMobile ? "mc-corner-decor--hide-mobile" : "",
    sway ? "mc-corner-decor--sway" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <span className={classes} style={style} aria-hidden="true">
      <span className="mc-corner-decor__inner">
        {src ? (
          <img
            src={encodeURI(src)}
            alt=""
            loading={eager ? "eager" : "lazy"}
            decoding="async"
            className="mc-corner-decor__img"
          />
        ) : sprite ? (
          <PixelSprite name={sprite} size={size} className="mc-corner-decor__sprite" />
        ) : null}
      </span>
    </span>
  );
}
