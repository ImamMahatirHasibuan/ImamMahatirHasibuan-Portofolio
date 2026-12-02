import { ASSETS } from "../config/assets";

/**
 * Exact alpha-measured sprite bounding boxes inside
 * public/assets/minecraft/pixel-decoration.png (1536 x 1024).
 */
export const PIXEL_SPRITES = {
  grassLg: { x: 44, y: 36, w: 312, h: 328 },
  grassMd: { x: 400, y: 72, w: 256, h: 272 },
  grassSm: { x: 684, y: 124, w: 184, h: 208 },
  leavesCluster: { x: 1252, y: 56, w: 248, h: 320 },
  flowerRed: { x: 44, y: 396, w: 164, h: 212 },
  flowerYellow: { x: 248, y: 400, w: 156, h: 208 },
  flowerWhite: { x: 444, y: 392, w: 136, h: 216 },
  flowerBlue: { x: 616, y: 392, w: 124, h: 216 },
  grassTuftSm: { x: 772, y: 408, w: 224, h: 204 },
  grassTuftLg: { x: 1012, y: 380, w: 260, h: 256 },
  grassFlower: { x: 1304, y: 452, w: 192, h: 164 },
  sapling: { x: 36, y: 628, w: 308, h: 320 },
  mossBlock: { x: 372, y: 644, w: 256, h: 336 },
  tallGrass: { x: 644, y: 656, w: 244, h: 304 },
  pixelParticles: { x: 936, y: 636, w: 560, h: 330 },
} as const;

export type PixelSpriteName = keyof typeof PIXEL_SPRITES;

type Props = {
  name: PixelSpriteName;
  size?: number;
  className?: string;
};

export default function PixelSprite({ name, size = 36, className = "" }: Props) {
  const { x, y, w, h } = PIXEL_SPRITES[name];
  const width = Math.round((w / h) * size);

  return (
    <svg
      className={`mc-sprite ${className}`.trim()}
      viewBox={`${x} ${y} ${w} ${h}`}
      width={width}
      height={size}
      aria-hidden="true"
      focusable="false"
    >
      <image href={ASSETS.minecraft.decoration} width={1536} height={1024} />
    </svg>
  );
}
