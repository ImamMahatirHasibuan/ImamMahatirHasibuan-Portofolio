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

export default function EducationMilestone({
  stage,
  variant,
  isActive,
  onHoverStart,
  onHoverEnd,
  onActivate,
}: Props) {
  const { t } = useLanguage();
  const isDesktop = variant === "desktop";
  const pos = isDesktop ? stage.desktopSignPos : stage.mobileSignPos;
  const side = isDesktop ? stage.signSideDesktop : stage.signSideMobile;

  const ariaText = `${t(stage.stageTitle)}: ${stage.item.name}, ${stage.item.years}`;

  const style = {
    left: `${pos.x}%`,
    top: `${pos.y}%`,
  } as CSSProperties;

  return (
    <button
      type="button"
      className={`edu-milestone edu-milestone--${stage.id} edu-milestone--${side}${
        isActive ? " is-active" : ""
      }${stage.item.current ? " is-current" : ""}`}
      style={style}
      aria-label={ariaText}
      aria-expanded={isActive}
      aria-controls="edu-detail-panel"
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
      <div className="edu-milestone__board-wrap">
        <img
          src={ASSETS.education.woodenSign}
          alt=""
          width={393}
          height={510}
          decoding="async"
          className="edu-milestone__sign-img"
          aria-hidden="true"
        />

        {/* Dynamic HTML text aligned strictly inside the blank oak wood plank face */}
        <div className="edu-milestone__text">
          <span className="edu-milestone__stage">{t(stage.stageTitle)}</span>
          <strong className="edu-milestone__school">{stage.item.name}</strong>
          <span className="edu-milestone__years">{stage.item.years}</span>
        </div>

        {stage.item.current && (
          <span className="edu-milestone__current-pill">
            {t({ en: "NOW", id: "AKTIF" })}
          </span>
        )}
      </div>
    </button>
  );
}
