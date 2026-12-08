import { useCallback, useEffect, useRef, useState } from "react";
import { useLanguage } from "../../context/LanguageContext";
import "../../styles/education-journey.css";
import EducationCharacter from "./EducationCharacter";
import EducationDecorations from "./EducationDecorations";
import EducationDetailPanel from "./EducationDetailPanel";
import EducationMilestone from "./EducationMilestone";
import EducationRiverPath from "./EducationRiverPath";
import { EDUCATION_RIVER_STAGES, type EducationStageMeta } from "./educationData";

const MOBILE_QUERY = "(max-width: 767px)";

export default function EducationRiver() {
  const { t } = useLanguage();
  const stageRef = useRef<HTMLDivElement | null>(null);
  const closeTimerRef = useRef<number | null>(null);
  const anchorElRef = useRef<HTMLElement | null>(null);

  const [isMobileView, setIsMobileView] = useState<boolean>(() =>
    typeof window !== "undefined" ? window.matchMedia(MOBILE_QUERY).matches : false
  );
  const [activeStage, setActiveStage] = useState<EducationStageMeta | null>(null);
  const [isPinned, setIsPinned] = useState(false);
  const [anchorRect, setAnchorRect] = useState<DOMRect | null>(null);

  // Sync responsive desktop vs mobile river layout
  useEffect(() => {
    const mq = window.matchMedia(MOBILE_QUERY);
    const onChange = (e: MediaQueryListEvent) => {
      setIsMobileView(e.matches);
      setActiveStage(null);
      setIsPinned(false);
      setAnchorRect(null);
    };
    setIsMobileView(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const clearCloseTimer = useCallback(() => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  const closePanel = useCallback(() => {
    clearCloseTimer();
    setActiveStage(null);
    setIsPinned(false);
    setAnchorRect(null);
    anchorElRef.current = null;
  }, [clearCloseTimer]);

  // Keep desktop floating panel anchored cleanly while scrolling or resizing
  useEffect(() => {
    if (!activeStage || isMobileView) return;

    const updateRect = () => {
      const el = anchorElRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      // Auto-dismiss if scrolled well out of view
      if (rect.bottom < 0 || rect.top > window.innerHeight) {
        closePanel();
        return;
      }
      setAnchorRect(rect);
    };

    window.addEventListener("scroll", updateRect, { passive: true });
    window.addEventListener("resize", updateRect, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateRect);
      window.removeEventListener("resize", updateRect);
    };
  }, [activeStage, isMobileView, closePanel]);

  // Click/tap anywhere outside closes pinned/mobile panel
  useEffect(() => {
    if (!activeStage || (!isPinned && !isMobileView)) return;
    const onDocClick = () => closePanel();
    document.addEventListener("click", onDocClick);
    return () => document.removeEventListener("click", onDocClick);
  }, [activeStage, isPinned, isMobileView, closePanel]);

  useEffect(() => () => clearCloseTimer(), [clearCloseTimer]);

  const handleHoverStart = useCallback(
    (stage: EducationStageMeta, el: HTMLElement) => {
      if (isMobileView) return;
      clearCloseTimer();
      // If another stage is pinned via click, hover still updates preview gracefully
      anchorElRef.current = el;
      setAnchorRect(el.getBoundingClientRect());
      setActiveStage(stage);
    },
    [isMobileView, clearCloseTimer]
  );

  const handleHoverEnd = useCallback(() => {
    if (isMobileView || isPinned) return;
    clearCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      setActiveStage(null);
      setAnchorRect(null);
      anchorElRef.current = null;
    }, 180);
  }, [isMobileView, isPinned, clearCloseTimer]);

  const handleActivate = useCallback(
    (stage: EducationStageMeta, el: HTMLElement) => {
      clearCloseTimer();
      // Toggle off if already pinned on the same stage
      if (activeStage?.id === stage.id && (isPinned || isMobileView)) {
        closePanel();
        return;
      }
      anchorElRef.current = el;
      setAnchorRect(el.getBoundingClientRect());
      setActiveStage(stage);
      setIsPinned(true);
    },
    [activeStage, isPinned, isMobileView, clearCloseTimer, closePanel]
  );

  const handleSelectStageFromNav = useCallback(
    (nextStage: EducationStageMeta) => {
      clearCloseTimer();
      setActiveStage(nextStage);
      setIsPinned(true);
      if (stageRef.current) {
        const targetBtn = stageRef.current.querySelector<HTMLElement>(
          `.edu-milestone--${nextStage.id}`
        );
        if (targetBtn) {
          anchorElRef.current = targetBtn;
          setAnchorRect(targetBtn.getBoundingClientRect());
        }
      }
    },
    [clearCloseTimer]
  );

  const variant: "desktop" | "mobile" = isMobileView ? "mobile" : "desktop";

  return (
    <div className="edu-river-shell">
      {/* Compact quick-stage pill bar for instant accessibility & journey progress cue */}
      <div
        className="edu-river-legend"
        role="group"
        aria-label={t({ en: "Education stages", id: "Tahapan pendidikan" })}
      >
        <span className="edu-river-legend__hint">
          {t({
            en: "Hover or tap a swimmer or wooden sign to inspect details",
            id: "Arahkan kursor atau ketuk karakter maupun papan kayu untuk melihat detail",
          })}
        </span>
        <div className="edu-river-legend__pills">
          {EDUCATION_RIVER_STAGES.map((stage) => {
            const selected = activeStage?.id === stage.id;
            return (
              <button
                key={stage.id}
                type="button"
                className={`edu-river-legend__pill${selected ? " is-active" : ""}${
                  stage.item.current ? " is-current" : ""
                }`}
                onClick={(e) => {
                  e.stopPropagation();
                  handleSelectStageFromNav(stage);
                }}
              >
                <span className="edu-river-legend__num">0{stage.stepNumber}</span>
                <span>{stage.shortTag}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Responsive Minecraft River Stage */}
      <div
        ref={stageRef}
        className={`edu-river edu-river--${variant}`}
        data-active-stage={activeStage?.id ?? ""}
      >
        {/* Start & Finish Adventure Labels */}
        <span className="edu-river__marker edu-river__marker--start" aria-hidden="true">
          {t({ en: "START · 2011", id: "MULAI · 2011" })}
        </span>
        <span className="edu-river__marker edu-river__marker--finish" aria-hidden="true">
          {t({ en: "PRESENT · BINUS", id: "SAAT INI · BINUS" })}
        </span>

        {/* Layer 1: Continuous Responsive Zigzag SVG River */}
        <EducationRiverPath variant={variant} />

        {/* Layer 2: Environment Props (Waterfall, Trees, Stones, Dock, Boat, Water FX) */}
        <EducationDecorations variant={variant} />

        {/* Layer 3: Four Swimming Voxel Characters (SD -> SMP -> SMA -> University) */}
        <div className="edu-river__characters">
          {EDUCATION_RIVER_STAGES.map((stage) => (
            <EducationCharacter
              key={stage.id}
              stage={stage}
              variant={variant}
              isActive={activeStage?.id === stage.id}
              onHoverStart={handleHoverStart}
              onHoverEnd={handleHoverEnd}
              onActivate={handleActivate}
            />
          ))}
        </div>

        {/* Layer 4: Four Wooden Signpost Milestones */}
        <div className="edu-river__milestones">
          {EDUCATION_RIVER_STAGES.map((stage) => (
            <EducationMilestone
              key={stage.id}
              stage={stage}
              variant={variant}
              isActive={activeStage?.id === stage.id}
              onHoverStart={handleHoverStart}
              onHoverEnd={handleHoverEnd}
              onActivate={handleActivate}
            />
          ))}
        </div>
      </div>

      {/* Reusable Interactive Detail Panel (Portal z-index: 40) */}
      <EducationDetailPanel
        stage={activeStage}
        anchorRect={anchorRect}
        isPinned={isPinned}
        isMobileView={isMobileView}
        onClose={closePanel}
        onSelectStage={handleSelectStageFromNav}
        onPanelMouseEnter={clearCloseTimer}
        onPanelMouseLeave={handleHoverEnd}
      />
    </div>
  );
}
