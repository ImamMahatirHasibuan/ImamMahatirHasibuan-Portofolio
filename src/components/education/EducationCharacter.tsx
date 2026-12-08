import type { CSSProperties } from "react";
import { ASSETS } from "../../config/assets";
import { useLanguage } from "../../context/LanguageContext";
import type { EducationStageMeta } from "./educationData";

type Props = {
  stage: EducationStageMeta;
  variant: "desktop" | "mobile";
  isActive: boolean;
  onHoverStart: (stage: EducationStageMeta, anchorEl: HTMLElement) => void;
  onHoverEnd: () => void;
  onActivate: (stage: EducationStageMeta, anchorEl: HTMLElement) => void;
};

export default function EducationCharacter({
  stage,
  variant,
  isActive,
  onHoverStart,
  onHoverEnd,
  onActivate,
}: Props) {
  const { t } = useLanguage();
  const isDesktop = variant === "desktop";
  const pos = isDesktop ? stage.desktopCharPos : stage.mobileCharPos;
  const flipped = isDesktop ? stage.flipDesktop : stage.flipMobile;
  const charWidth = isDesktop ? stage.desktopCharWidth : stage.mobileCharWidth;

  const stageLabel = `${t(stage.stageTitle)} — ${stage.item.name} (${stage.item.years})`;

  const style = {
    left: `${pos.x}%`,
    top: `${pos.y}%`,
    "--edu-char-w": `${charWidth}px`,
    "--edu-swim-dur": `${stage.swimDurationSec}s`,
    "--edu-swim-delay": `${stage.swimDelaySec}s`,
  } as CSSProperties;

  return (
    <button
      type="button"
      className={`edu-char edu-char--${stage.id}${isActive ? " is-active" : ""}${
        stage.item.current ? " is-current" : ""
      }`}
      style={style}
      aria-label={stageLabel}
      aria-expanded={isActive}
      aria-controls={`edu-detail-panel`}
      onMouseEnter={(e) => {
        if (isDesktop) onHoverStart(stage, e.currentTarget);
      }}
      onMouseLeave={() => {
        if (isDesktop) onHoverEnd();
      }}
      onFocus={(e) => {
        if (isDesktop) onHoverStart(stage, e.currentTarget);
      }}
      onClick={(e) => {
        e.stopPropagation();
        onActivate(stage, e.currentTarget);
      }}
    >
      {/* Concentric water ripple beneath swimming character */}
      <img
        src={ASSETS.education.waterRipple}
        alt=""
        width={442}
        height={302}
        loading="lazy"
        decoding="async"
        className="edu-char__ripple"
        aria-hidden="true"
      />

      {/* Swimming voxel character sprite */}
      <span className={`edu-char__swim-wrap${flipped ? " is-flipped" : ""}`}>
        <img
          src={stage.characterSrc}
          alt={stageLabel}
          width={1536}
          height={1024}
          decoding="sync"
          className="edu-char__img"
        />
      </span>

      {/* Voxel water splash hugging character waterline */}
      <img
        src={ASSETS.education.waterSplash}
        alt=""
        width={256}
        height={256}
        loading="lazy"
        decoding="async"
        className={`edu-char__splash${flipped ? " is-flipped" : ""}`}
        aria-hidden="true"
      />
    </button>
  );
}
