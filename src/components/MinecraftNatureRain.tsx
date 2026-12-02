import { type CSSProperties, useEffect, useState } from "react";
import { ASSETS } from "../config/assets";
import {
  CLOUD_PARTICLES,
  CLOUD_VARIANTS,
  LEAF_PARTICLES,
  LEAF_VARIANTS,
  type CloudParticleConfig,
  type LeafParticleConfig,
} from "../utils/natureRainConfig";

type CustomVars = CSSProperties & Record<`--${string}`, string | number>;

function CloudParticle({ item, isMobile }: { item: CloudParticleConfig; isMobile: boolean }) {
  const variant = CLOUD_VARIANTS[item.variantIndex];
  const src = encodeURI(ASSETS.hero[variant.key]);
  const width = isMobile ? item.mobileWidth : item.desktopWidth;
  const height = Math.round((variant.height / variant.width) * width);

  const fallStyle: CustomVars = {
    left: `${item.leftPct}%`,
    "--rain-fall-dur": `${item.fallDurationSec}s`,
    "--rain-fall-delay": `${item.delaySec}s`,
    "--rain-opacity": item.opacity,
  };

  const driftStyle: CustomVars = {
    "--cloud-drift-x": `${item.driftX}px`,
    "--cloud-sway-dur": `${item.swayDurationSec}s`,
    "--cloud-sway-delay": `${(item.delaySec * 0.5).toFixed(2)}s`,
  };

  return (
    <div className="mc-rain-cloud" style={fallStyle}>
      <div className="mc-rain-cloud__drift" style={driftStyle}>
        <img
          src={src}
          alt=""
          width={width}
          height={height}
          loading="eager"
          decoding="async"
          className="mc-rain-drop-img"
        />
      </div>
    </div>
  );
}

function LeafParticle({ item, isMobile }: { item: LeafParticleConfig; isMobile: boolean }) {
  const variant = LEAF_VARIANTS[item.variantIndex];
  const src = encodeURI(ASSETS.minecraft.fallingLeaves[variant.index]);
  const width = isMobile ? item.mobileSize : item.desktopSize;
  const height = Math.round((variant.height / variant.width) * width);

  const fallStyle: CustomVars = {
    left: `${item.leftPct}%`,
    "--rain-fall-dur": `${item.fallDurationSec}s`,
    "--rain-fall-delay": `${item.delaySec}s`,
    "--rain-opacity": item.opacity,
  };

  const swayStyle: CustomVars = {
    "--leaf-sway-x": `${item.swayX}px`,
    "--leaf-sway-dur": `${item.swayDurationSec}s`,
    "--leaf-sway-delay": `${(item.delaySec * 0.6).toFixed(2)}s`,
  };

  const spinStyle: CustomVars = {
    "--leaf-spin-dur": `${item.spinDurationSec}s`,
    "--leaf-spin-delay": `${(item.delaySec * 0.4).toFixed(2)}s`,
    "--leaf-angle-start": `${item.startAngleDeg}deg`,
    "--leaf-angle-end": `${item.startAngleDeg + item.spinDirection * 360}deg`,
  };

  return (
    <div className="mc-rain-leaf" style={fallStyle}>
      <div className="mc-rain-leaf__sway" style={swayStyle}>
        <div className="mc-rain-leaf__spin" style={spinStyle}>
          <img
            src={src}
            alt=""
            width={width}
            height={height}
            loading="eager"
            decoding="async"
            className="mc-rain-drop-img"
          />
        </div>
      </div>
    </div>
  );
}

/**
 * Minecraft Nature Rain — two independent ambient particle systems:
 *   1. Cloud Particle System (slow floating Minecraft clouds)
 *   2. Leaf Particle System (dynamic spinning & wind-swaying Minecraft leaves)
 *
 * Uses pure GPU-composited CSS animations (transform & opacity only), pauses
 * automatically when the tab is hidden, adapts particle count to mobile/desktop,
 * and disables itself under prefers-reduced-motion: reduce.
 */
export default function MinecraftNatureRain() {
  const [isMobile, setIsMobile] = useState<boolean>(() =>
    typeof window !== "undefined" ? window.matchMedia("(max-width: 768px)").matches : false
  );
  const [reducedMotion, setReducedMotion] = useState<boolean>(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false
  );
  const [tabHidden, setTabHidden] = useState<boolean>(() =>
    typeof document !== "undefined" ? document.hidden : false
  );

  useEffect(() => {
    const mobileMq = window.matchMedia("(max-width: 768px)");
    const motionMq = window.matchMedia("(prefers-reduced-motion: reduce)");

    const onMobileChange = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    const onMotionChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    const onVisibilityChange = () => setTabHidden(document.hidden);

    setIsMobile(mobileMq.matches);
    setReducedMotion(motionMq.matches);

    mobileMq.addEventListener("change", onMobileChange);
    motionMq.addEventListener("change", onMotionChange);
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      mobileMq.removeEventListener("change", onMobileChange);
      motionMq.removeEventListener("change", onMotionChange);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  if (reducedMotion) return null;

  const activeClouds = isMobile
    ? CLOUD_PARTICLES.filter((c) => c.mobileEnabled)
    : CLOUD_PARTICLES;
  const activeLeaves = isMobile
    ? LEAF_PARTICLES.filter((l) => l.mobileEnabled)
    : LEAF_PARTICLES;

  return (
    <div
      className={`mc-nature-rain${tabHidden ? " is-paused" : ""}`}
      aria-hidden="true"
    >
      {/* Independent Cloud Particle System */}
      <div className="mc-nature-rain__layer mc-nature-rain__layer--clouds">
        {activeClouds.map((cloud) => (
          <CloudParticle key={cloud.id} item={cloud} isMobile={isMobile} />
        ))}
      </div>

      {/* Independent Leaf Particle System */}
      <div className="mc-nature-rain__layer mc-nature-rain__layer--leaves">
        {activeLeaves.map((leaf) => (
          <LeafParticle key={leaf.id} item={leaf} isMobile={isMobile} />
        ))}
      </div>
    </div>
  );
}
