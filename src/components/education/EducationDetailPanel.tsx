import { useEffect, useLayoutEffect, useState } from "react";
import { createPortal } from "react-dom";
import { ASSETS } from "../../config/assets";
import { useLanguage } from "../../context/LanguageContext";
import { EDUCATION_RIVER_STAGES, type EducationStageMeta } from "./educationData";

type Props = {
  stage: EducationStageMeta | null;
  anchorRect: DOMRect | null;
  isPinned: boolean;
  isMobileView: boolean;
  onClose: () => void;
  onSelectStage: (stage: EducationStageMeta) => void;
  onPanelMouseEnter: () => void;
  onPanelMouseLeave: () => void;
};

type Coords = {
  top: number;
  left: number;
  placement: "top" | "bottom";
};

export default function EducationDetailPanel({
  stage,
  anchorRect,
  isPinned,
  isMobileView,
  onClose,
  onSelectStage,
  onPanelMouseEnter,
  onPanelMouseLeave,
}: Props) {
  const { t } = useLanguage();
  const [coords, setCoords] = useState<Coords | null>(null);

  useLayoutEffect(() => {
    if (!stage || isMobileView || !anchorRect) {
      setCoords(null);
      return;
    }

    const panelW = 330;
    const panelH = stage.item.major ? 210 : 178;
    const pad = 16;
    const navSafeTop = 76;
    const vw = window.innerWidth;
    const vh = window.innerHeight;

    // Prefer placing above the anchor; flip below if too close to navbar
    const spaceAbove = anchorRect.top - navSafeTop;
    const spaceBelow = vh - anchorRect.bottom - pad;
    const placement: "top" | "bottom" =
      spaceAbove >= panelH + 12 || spaceAbove >= spaceBelow ? "top" : "bottom";

    const rawTop =
      placement === "top" ? anchorRect.top - panelH - 12 : anchorRect.bottom + 12;
    const top = Math.max(navSafeTop, Math.min(vh - panelH - pad, rawTop));

    const centerX = anchorRect.left + anchorRect.width / 2;
    const left = Math.max(pad, Math.min(vw - panelW - pad, centerX - panelW / 2));

    setCoords({ top, left, placement });
  }, [stage, anchorRect, isMobileView]);

  useEffect(() => {
    if (!stage) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [stage, onClose]);

  if (!stage) return null;

  const currentIdx = EDUCATION_RIVER_STAGES.findIndex((s) => s.id === stage.id);
  const prevStage = currentIdx > 0 ? EDUCATION_RIVER_STAGES[currentIdx - 1] : null;
  const nextStage =
    currentIdx < EDUCATION_RIVER_STAGES.length - 1
      ? EDUCATION_RIVER_STAGES[currentIdx + 1]
      : null;

  const panelBody = (
    <div
      id="edu-detail-panel"
      role={isMobileView ? "dialog" : "region"}
      aria-label={`${t(stage.stageTitle)} — ${stage.item.name}`}
      className={`edu-detail-panel${isMobileView ? " edu-detail-panel--mobile" : " edu-detail-panel--desktop"}${
        coords ? ` edu-detail-panel--${coords.placement}` : ""
      }${isPinned ? " is-pinned" : ""}`}
      style={
        !isMobileView && coords
          ? {
              top: `${coords.top}px`,
              left: `${coords.left}px`,
            }
          : undefined
      }
      onMouseEnter={onPanelMouseEnter}
      onMouseLeave={onPanelMouseLeave}
      onClick={(e) => e.stopPropagation()}
    >
      {/* Subtle Minecraft oak-leaf corner accent */}
      <img
        src={ASSETS.minecraft.fallingLeaves[0]}
        alt=""
        width={30}
        height={22}
        className="edu-detail-panel__leaf"
        aria-hidden="true"
      />

      <div className="edu-detail-panel__top">
        <div className="edu-detail-panel__badges">
          <span className="edu-detail-panel__step">
            {`0${stage.stepNumber} / 04 · ${t(stage.stageTitle)}`}
          </span>
          {stage.item.current && (
            <span className="mc-badge mc-badge--green">
              {t({ en: "Current", id: "Sedang Berjalan" })}
            </span>
          )}
        </div>
        {(isPinned || isMobileView) && (
          <button
            type="button"
            className="edu-detail-panel__close"
            onClick={onClose}
            aria-label={t({ en: "Close education details", id: "Tutup detail pendidikan" })}
          >
            ✕
          </button>
        )}
      </div>

      <div className="edu-detail-panel__header">
        <img
          src={stage.characterSrc}
          alt=""
          width={64}
          height={43}
          className="edu-detail-panel__avatar"
          aria-hidden="true"
        />
        <div className="edu-detail-panel__titles">
          <h3 className="edu-detail-panel__name">{stage.item.name}</h3>
          <span className="edu-detail-panel__years">{stage.item.years}</span>
        </div>
      </div>

      <div className="edu-detail-panel__meta">
        <p className="edu-detail-panel__level">{t(stage.item.level)}</p>
        {stage.item.major && (
          <p className="edu-detail-panel__major">{t(stage.item.major)}</p>
        )}
      </div>

      {(isPinned || isMobileView) && (
        <div className="edu-detail-panel__nav">
          <button
            type="button"
            className="edu-detail-panel__nav-btn"
            disabled={!prevStage}
            onClick={() => prevStage && onSelectStage(prevStage)}
          >
            ← {prevStage ? prevStage.shortTag : "START"}
          </button>
          <span className="edu-detail-panel__dots" aria-hidden="true">
            {EDUCATION_RIVER_STAGES.map((s) => (
              <span
                key={s.id}
                className={`edu-detail-panel__dot${s.id === stage.id ? " is-active" : ""}`}
              />
            ))}
          </span>
          <button
            type="button"
            className="edu-detail-panel__nav-btn"
            disabled={!nextStage}
            onClick={() => nextStage && onSelectStage(nextStage)}
          >
            {nextStage ? nextStage.shortTag : "FINISH"} →
          </button>
        </div>
      )}
    </div>
  );

  return createPortal(panelBody, document.body);
}
