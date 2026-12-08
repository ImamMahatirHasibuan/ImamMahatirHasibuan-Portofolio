import { ASSETS } from "../../config/assets";
import PixelSprite from "../PixelSprite";

type Props = {
  variant: "desktop" | "mobile";
};

/**
 * Distributes supporting Minecraft voxel assets naturally across left, center,
 * and right open environment areas (zero box framing, zero monotonous symmetry).
 */
export default function EducationDecorations({ variant }: Props) {
  if (variant === "mobile") {
    return (
      <div className="edu-decor edu-decor--mobile" aria-hidden="true">
        {/* Waterfall head merged cleanly with top of vertical river */}
        <img
          src={ASSETS.education.waterfallSource}
          alt=""
          width={400}
          height={459}
          loading="lazy"
          decoding="async"
          className="edu-decor__waterfall edu-decor__waterfall--mobile"
        />

        {/* Splash right below the waterfall */}
        <img
          src={ASSETS.education.waterSplash}
          alt=""
          width={256}
          height={256}
          loading="lazy"
          decoding="async"
          className="edu-decor__splash edu-decor__splash--m1"
        />

        {/* Asymmetric Oak Trees framing upper & lower corners */}
        <img
          src={ASSETS.education.voxelOakSingle}
          alt=""
          width={295}
          height={513}
          loading="lazy"
          decoding="async"
          className="edu-decor__tree edu-decor__tree--m1"
        />
        <img
          src={ASSETS.education.voxelOakSingle}
          alt=""
          width={295}
          height={513}
          loading="lazy"
          decoding="async"
          className="edu-decor__tree edu-decor__tree--m2 is-mirrored"
        />
        <img
          src={ASSETS.education.voxelOakSingle}
          alt=""
          width={295}
          height={513}
          loading="lazy"
          decoding="async"
          className="edu-decor__tree edu-decor__tree--m3"
        />

        {/* Ambient water ripples & rising bubbles */}
        <img
          src={ASSETS.education.waterRipple}
          alt=""
          width={442}
          height={302}
          loading="lazy"
          decoding="async"
          className="edu-decor__ripple edu-decor__ripple--m1"
        />
        <img
          src={ASSETS.education.waterBubbles}
          alt=""
          width={242}
          height={452}
          loading="lazy"
          decoding="async"
          className="edu-decor__bubbles edu-decor__bubbles--m1"
        />
        <img
          src={ASSETS.education.waterBubbles}
          alt=""
          width={242}
          height={452}
          loading="lazy"
          decoding="async"
          className="edu-decor__bubbles edu-decor__bubbles--m2"
        />

        {/* Scenic riverbank stone diorama tucked cleanly beside middle bend */}
        <img
          src={ASSETS.education.riverStonesLilypad}
          alt=""
          width={452}
          height={528}
          loading="lazy"
          decoding="async"
          className="edu-decor__stones edu-decor__stones--m1"
        />

        {/* Floating Minecraft boat near lower curve */}
        <img
          src={ASSETS.education.boat}
          alt=""
          width={317}
          height={301}
          loading="lazy"
          decoding="async"
          className="edu-decor__boat edu-decor__boat--mobile"
        />

        {/* Wooden lantern dock at river finish */}
        <img
          src={ASSETS.education.milestoneDock}
          alt=""
          width={465}
          height={463}
          loading="lazy"
          decoding="async"
          className="edu-decor__dock edu-decor__dock--mobile"
        />

        {/* Small flora accents along mobile riverbanks */}
        <span className="edu-decor__flora edu-decor__flora--m1">
          <PixelSprite name="flowerRed" size={22} />
        </span>
        <span className="edu-decor__flora edu-decor__flora--m2">
          <PixelSprite name="flowerYellow" size={20} />
        </span>
        <span className="edu-decor__flora edu-decor__flora--m3">
          <PixelSprite name="flowerBlue" size={20} />
        </span>
      </div>
    );
  }

  return (
    <div className="edu-decor edu-decor--desktop" aria-hidden="true">
      {/* Subtle drifting Minecraft clouds across the open upper horizon */}
      <img
        src={ASSETS.hero.clouds}
        alt=""
        width={592}
        height={306}
        loading="lazy"
        decoding="async"
        className="edu-decor__cloud edu-decor__cloud--1"
      />
      <img
        src={ASSETS.hero.cloudsAlt1}
        alt=""
        width={464}
        height={312}
        loading="lazy"
        decoding="async"
        className="edu-decor__cloud edu-decor__cloud--2"
      />

      {/* Waterfall Source anchored at river head (left upper bank) */}
      <img
        src={ASSETS.education.waterfallSource}
        alt=""
        width={400}
        height={459}
        decoding="async"
        className="edu-decor__waterfall edu-decor__waterfall--desktop"
      />

      {/* Water Splash at base of waterfall & key curves */}
      <img
        src={ASSETS.education.waterSplash}
        alt=""
        width={256}
        height={256}
        loading="lazy"
        decoding="async"
        className="edu-decor__splash edu-decor__splash--d1"
      />
      <img
        src={ASSETS.education.waterSplash}
        alt=""
        width={256}
        height={256}
        loading="lazy"
        decoding="async"
        className="edu-decor__splash edu-decor__splash--d2"
      />
      <img
        src={ASSETS.education.waterSplash}
        alt=""
        width={256}
        height={256}
        loading="lazy"
        decoding="async"
        className="edu-decor__splash edu-decor__splash--d3"
      />

      {/* Ambient Water Ripples on open water stretches */}
      <img
        src={ASSETS.education.waterRipple}
        alt=""
        width={442}
        height={302}
        loading="lazy"
        decoding="async"
        className="edu-decor__ripple edu-decor__ripple--d1"
      />
      <img
        src={ASSETS.education.waterRipple}
        alt=""
        width={442}
        height={302}
        loading="lazy"
        decoding="async"
        className="edu-decor__ripple edu-decor__ripple--d2"
      />

      {/* Rising Water Bubbles inside clear stretches */}
      <img
        src={ASSETS.education.waterBubbles}
        alt=""
        width={242}
        height={452}
        loading="lazy"
        decoding="async"
        className="edu-decor__bubbles edu-decor__bubbles--d1"
      />
      <img
        src={ASSETS.education.waterBubbles}
        alt=""
        width={242}
        height={452}
        loading="lazy"
        decoding="async"
        className="edu-decor__bubbles edu-decor__bubbles--d2"
      />
      <img
        src={ASSETS.education.waterBubbles}
        alt=""
        width={242}
        height={452}
        loading="lazy"
        decoding="async"
        className="edu-decor__bubbles edu-decor__bubbles--d3"
      />

      {/* Scenic River Stones & Mossy Bank Dioramas across left & right bends */}
      <img
        src={ASSETS.education.riverStonesLilypad}
        alt=""
        width={452}
        height={528}
        loading="lazy"
        decoding="async"
        className="edu-decor__stones edu-decor__stones--d1"
      />
      <img
        src={ASSETS.education.riverStonesLilypad}
        alt=""
        width={452}
        height={528}
        loading="lazy"
        decoding="async"
        className="edu-decor__stones edu-decor__stones--d2 is-mirrored"
      />

      {/* Asymmetric Oak Trees spread across left, right-top, right-mid & lower-left open banks */}
      <img
        src={ASSETS.education.voxelOakSingle}
        alt=""
        width={295}
        height={513}
        loading="lazy"
        decoding="async"
        className="edu-decor__tree edu-decor__tree--d1"
      />
      <img
        src={ASSETS.education.voxelOakSingle}
        alt=""
        width={295}
        height={513}
        loading="lazy"
        decoding="async"
        className="edu-decor__tree edu-decor__tree--d2 is-mirrored"
      />
      <img
        src={ASSETS.education.voxelOakSingle}
        alt=""
        width={295}
        height={513}
        loading="lazy"
        decoding="async"
        className="edu-decor__tree edu-decor__tree--d3"
      />
      <img
        src={ASSETS.education.voxelOakSingle}
        alt=""
        width={295}
        height={513}
        loading="lazy"
        decoding="async"
        className="edu-decor__tree edu-decor__tree--d4 is-mirrored"
      />
      <img
        src={ASSETS.education.voxelOakSingle}
        alt=""
        width={295}
        height={513}
        loading="lazy"
        decoding="async"
        className="edu-decor__tree edu-decor__tree--d5"
      />

      {/* Minecraft Wooden Boat bobbing near University approach */}
      <img
        src={ASSETS.education.boat}
        alt=""
        width={317}
        height={301}
        loading="lazy"
        decoding="async"
        className="edu-decor__boat edu-decor__boat--desktop"
      />

      {/* Milestone Wooden Lantern Dock at final destination */}
      <img
        src={ASSETS.education.milestoneDock}
        alt=""
        width={465}
        height={463}
        decoding="async"
        className="edu-decor__dock edu-decor__dock--desktop"
      />

      {/* Cached PixelSprite flowers, grass tufts & sapling dotted across open terrain */}
      <span className="edu-decor__flora edu-decor__flora--1">
        <PixelSprite name="flowerRed" size={30} />
      </span>
      <span className="edu-decor__flora edu-decor__flora--2">
        <PixelSprite name="flowerBlue" size={28} />
      </span>
      <span className="edu-decor__flora edu-decor__flora--3">
        <PixelSprite name="flowerYellow" size={28} />
      </span>
      <span className="edu-decor__flora edu-decor__flora--4">
        <PixelSprite name="flowerWhite" size={28} />
      </span>
      <span className="edu-decor__flora edu-decor__flora--5">
        <PixelSprite name="grassTuftLg" size={34} />
      </span>
      <span className="edu-decor__flora edu-decor__flora--6">
        <PixelSprite name="grassFlower" size={32} />
      </span>
      <span className="edu-decor__flora edu-decor__flora--7">
        <PixelSprite name="sapling" size={36} />
      </span>
      <span className="edu-decor__flora edu-decor__flora--8">
        <PixelSprite name="grassTuftSm" size={28} />
      </span>

      {/* Extra open-meadow voxel blocks, floating leaves & milestone-base accents */}
      <img
        src={ASSETS.minecraft.grass}
        alt=""
        width={1024}
        height={1024}
        loading="lazy"
        decoding="async"
        className="edu-decor__block edu-decor__block--grass-r"
      />
      <span className="edu-decor__flora edu-decor__flora--moss-r">
        <PixelSprite name="mossBlock" size={44} />
      </span>
      <span className="edu-decor__flora edu-decor__flora--leaves-r">
        <PixelSprite name="leavesCluster" size={38} />
      </span>
      <span className="edu-decor__flora edu-decor__flora--particles-1">
        <PixelSprite name="pixelParticles" size={44} />
      </span>
      <span className="edu-decor__flora edu-decor__flora--particles-2">
        <PixelSprite name="pixelParticles" size={40} />
      </span>
      <span className="edu-decor__flora edu-decor__flora--sign-sd">
        <PixelSprite name="grassTuftSm" size={26} />
      </span>
      <span className="edu-decor__flora edu-decor__flora--sign-uni">
        <PixelSprite name="flowerRed" size={26} />
      </span>
    </div>
  );
}
