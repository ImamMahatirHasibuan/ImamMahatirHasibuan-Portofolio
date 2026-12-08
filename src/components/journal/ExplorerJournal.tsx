import { useDrag } from "@use-gesture/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useLanguage } from "../../context/LanguageContext";
import "../../styles/explorer-journal.css";
import JournalCover from "./JournalCover";
import JournalNavigation from "./JournalNavigation";
import JournalPageContent from "./JournalPageContent";
import {
  JOURNAL_MAX_STATE,
  JOURNAL_MIN_STATE,
  type JournalStateIndex,
} from "./journalData";

const MOBILE_QUERY = "(max-width: 767px)";
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

export type JournalPhase =
  | "closed"
  | "opening"
  | "open"
  | "turning-forward"
  | "turning-backward"
  | "closing";

type ActiveTurn = {
  token: number;
  phase: Exclude<JournalPhase, "closed" | "open">;
  from: JournalStateIndex;
  to: JournalStateIndex;
};

type ZoomedPhoto = {
  src: string;
  alt: string;
};

export default function ExplorerJournal() {
  const { t } = useLanguage();
  const rootRef = useRef<HTMLDivElement | null>(null);
  const fallbackTimerRef = useRef<number | null>(null);
  const tokenRef = useRef(0);

  const [currentState, setCurrentState] = useState<JournalStateIndex>(0);
  const [activeTurn, setActiveTurn] = useState<ActiveTurn | null>(null);
  const [photoMap, setPhotoMap] = useState<Record<string, number>>({});
  const [zoomPhoto, setZoomPhoto] = useState<ZoomedPhoto | null>(null);

  const [isMobileView, setIsMobileView] = useState<boolean>(() =>
    typeof window !== "undefined" ? window.matchMedia(MOBILE_QUERY).matches : false
  );
  const [reducedMotion, setReducedMotion] = useState<boolean>(() =>
    typeof window !== "undefined" ? window.matchMedia(REDUCED_MOTION_QUERY).matches : false
  );

  useEffect(() => {
    const mqMob = window.matchMedia(MOBILE_QUERY);
    const mqRed = window.matchMedia(REDUCED_MOTION_QUERY);
    const onMob = (e: MediaQueryListEvent) => setIsMobileView(e.matches);
    const onRed = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    setIsMobileView(mqMob.matches);
    setReducedMotion(mqRed.matches);
    mqMob.addEventListener("change", onMob);
    mqRed.addEventListener("change", onRed);
    return () => {
      mqMob.removeEventListener("change", onMob);
      mqRed.removeEventListener("change", onRed);
    };
  }, []);

  const clearFallbackTimer = useCallback(() => {
    if (fallbackTimerRef.current !== null) {
      window.clearTimeout(fallbackTimerRef.current);
      fallbackTimerRef.current = null;
    }
  }, []);

  useEffect(() => () => clearFallbackTimer(), [clearFallbackTimer]);

  /**
   * Idempotent transition finisher called primarily from onTransitionEnd / onAnimationEnd
   * and guarded by a monotonic token so rapid clicks or bubbled events can never double-commit.
   */
  const commitTurn = useCallback(
    (token: number, destination: JournalStateIndex) => {
      if (tokenRef.current !== token) return;
      clearFallbackTimer();
      setCurrentState(destination);
      setActiveTurn(null);
    },
    [clearFallbackTimer]
  );

  const navigateTo = useCallback(
    (target: JournalStateIndex) => {
      if (activeTurn !== null || target === currentState) return;
      if (target < JOURNAL_MIN_STATE || target > JOURNAL_MAX_STATE) return;

      clearFallbackTimer();

      if (reducedMotion) {
        setCurrentState(target);
        return;
      }

      const nextToken = tokenRef.current + 1;
      tokenRef.current = nextToken;

      let phase: ActiveTurn["phase"];
      if (currentState === 0 && target > 0) {
        phase = "opening";
      } else if (target === 0 && currentState > 0) {
        phase = "closing";
      } else if (target > currentState) {
        phase = "turning-forward";
      } else {
        phase = "turning-backward";
      }

      setActiveTurn({ token: nextToken, phase, from: currentState, to: target });

      // Safety fallback ONLY in case browser tab is hidden and skips transitionend/animationend
      const fallbackMs = isMobileView ? 520 : 960;
      fallbackTimerRef.current = window.setTimeout(() => {
        commitTurn(nextToken, target);
      }, fallbackMs);
    },
    [activeTurn, currentState, isMobileView, reducedMotion, clearFallbackTimer, commitTurn]
  );

  const handleNext = useCallback(() => {
    if (currentState < JOURNAL_MAX_STATE) {
      navigateTo((currentState + 1) as JournalStateIndex);
    }
  }, [currentState, navigateTo]);

  const handlePrev = useCallback(() => {
    if (currentState > 1) {
      navigateTo((currentState - 1) as JournalStateIndex);
    }
  }, [currentState, navigateTo]);

  const handleSelectPhoto = useCallback((activityId: string, idx: number) => {
    setPhotoMap((prev) => ({ ...prev, [activityId]: idx }));
  }, []);

  // Keyboard navigation (ArrowLeft, ArrowRight, Escape)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement | null;
      if (
        el &&
        (el.tagName === "INPUT" ||
          el.tagName === "TEXTAREA" ||
          el.tagName === "SELECT" ||
          el.isContentEditable)
      ) {
        return;
      }

      if (zoomPhoto) {
        if (e.key === "Escape") {
          e.preventDefault();
          setZoomPhoto(null);
        }
        return;
      }

      const isFocusedInside = rootRef.current?.contains(document.activeElement) ?? false;
      if (!isFocusedInside && currentState === 0) return;

      if (rootRef.current && !isFocusedInside) {
        const rect = rootRef.current.getBoundingClientRect();
        const inView =
          rect.top < window.innerHeight * 0.85 && rect.bottom > window.innerHeight * 0.15;
        if (!inView) return;
      }

      if (e.key === "ArrowRight") {
        if (currentState < JOURNAL_MAX_STATE) {
          e.preventDefault();
          handleNext();
        }
      } else if (e.key === "ArrowLeft") {
        if (currentState > 1) {
          e.preventDefault();
          handlePrev();
        }
      } else if (e.key === "Escape" && currentState > 0) {
        e.preventDefault();
        navigateTo(0);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [currentState, zoomPhoto, handleNext, handlePrev, navigateTo]);

  // Body scroll lock only while zoom lightbox is open
  useEffect(() => {
    if (!zoomPhoto) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [zoomPhoto]);

  // Horizontal swipe gesture for mobile single-page view (pan-y stays untouched)
  const bindSwipe = useDrag(
    ({ last, movement: [mx], direction: [dx], velocity: [vx] }) => {
      if (!isMobileView || !last || activeTurn !== null) return;
      if (Math.abs(mx) > 46 || (Math.abs(mx) > 22 && vx > 0.35)) {
        if (dx < 0) handleNext();
        else if (dx > 0) handlePrev();
      }
    },
    {
      axis: "x",
      filterTaps: true,
      pointer: { touch: true },
    }
  );

  const phase: JournalPhase = activeTurn
    ? activeTurn.phase
    : currentState === 0
    ? "closed"
    : "open";
  const isAnimating = activeTurn !== null;

  // Visual state reflected on navigation bar
  const navDisplayState: JournalStateIndex = activeTurn ? activeTurn.to : currentState;

  // Cover & shell physical position:
  // Closed when idle at state 0 OR actively closing back to state 0
  const isCoverClosed = phase === "closed" || phase === "closing";
  // Cover leaf sits on top (z-index 20) while closed, opening, or closing; tucks beneath left page when fully open
  const isCoverElevated = phase === "closed" || phase === "opening" || phase === "closing";

  // Static left & right parchment spread contents beneath any active turning leaf
  const baseLeftState: JournalStateIndex =
    activeTurn?.phase === "opening"
      ? activeTurn.to
      : activeTurn?.phase === "closing"
      ? activeTurn.from
      : activeTurn?.phase === "turning-forward"
      ? activeTurn.from
      : activeTurn?.phase === "turning-backward"
      ? activeTurn.to
      : currentState === 0
      ? 1
      : currentState;

  const baseRightState: JournalStateIndex =
    activeTurn?.phase === "opening"
      ? activeTurn.to
      : activeTurn?.phase === "closing"
      ? activeTurn.from
      : activeTurn?.phase === "turning-forward"
      ? activeTurn.to
      : activeTurn?.phase === "turning-backward"
      ? activeTurn.from
      : currentState === 0
      ? 1
      : currentState;

  const handleOpenCloseTransitionEnd = (e: React.TransitionEvent<HTMLDivElement>) => {
    if (e.target !== e.currentTarget || e.propertyName !== "transform") return;
    if (activeTurn && (activeTurn.phase === "opening" || activeTurn.phase === "closing")) {
      commitTurn(activeTurn.token, activeTurn.to);
    }
  };

  const handleTurnLeafAnimationEnd = (e: React.AnimationEvent<HTMLDivElement>) => {
    if (e.target !== e.currentTarget) return;
    if (
      activeTurn &&
      (activeTurn.phase === "turning-forward" || activeTurn.phase === "turning-backward")
    ) {
      commitTurn(activeTurn.token, activeTurn.to);
    }
  };

  const handleMobileAnimationEnd = (e: React.AnimationEvent<HTMLDivElement>) => {
    if (e.target !== e.currentTarget) return;
    if (activeTurn) {
      commitTurn(activeTurn.token, activeTurn.to);
    }
  };

  return (
    <div
      ref={rootRef}
      className={`mc-journal-root mc-journal-root--${isMobileView ? "mobile" : "desktop"}`}
      data-journal-state={currentState}
      data-journal-phase={phase}
    >
      {isMobileView ? (
        /* ====================================================================
           DEDICATED COMPACT MOBILE SINGLE-PAGE JOURNAL (320px - 767px)
           Constant compact height (~530px), true outgoing -> incoming turns,
           [Photo 1 | Photo 2] switcher, swipe enabled without blocking pan-y.
           ==================================================================== */
        <div className="mc-journal-mobile-stage" {...bindSwipe()}>
          <div className="mc-journal-mobile-viewport">
            {/* Outgoing mobile layer during active transitions */}
            {activeTurn && (
              <div
                key={`mob-out-${activeTurn.token}`}
                className={`mc-journal-mobile-slide mc-journal-mobile-slide--out-${
                  activeTurn.phase === "opening" || activeTurn.phase === "turning-forward"
                    ? "left"
                    : "right"
                }`}
                aria-hidden="true"
              >
                {activeTurn.from === 0 ? (
                  <div className="mc-journal-mobile-cover-wrap">
                    <JournalCover isClosed={false} isAnimating={true} onOpen={() => {}} />
                  </div>
                ) : (
                  <div className="mc-journal-mobile-book">
                    <div className="mc-journal-mobile-spine" />
                    <div className="mc-journal-mobile-page">
                      <JournalPageContent
                        state={activeTurn.from}
                        side="single"
                        isInteractive={false}
                        photoMap={photoMap}
                        onNavigateTo={() => {}}
                        onZoomPhoto={() => {}}
                      />
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Active / Incoming mobile layer */}
            <div
              key={activeTurn ? `mob-in-${activeTurn.token}` : `mob-idle-${currentState}`}
              className={`mc-journal-mobile-slide${
                activeTurn
                  ? ` mc-journal-mobile-slide--in-${
                      activeTurn.phase === "opening" || activeTurn.phase === "turning-forward"
                        ? "right"
                        : "left"
                    }`
                  : ""
              }`}
              onAnimationEnd={handleMobileAnimationEnd}
            >
              {(activeTurn ? activeTurn.to : currentState) === 0 ? (
                <div className="mc-journal-mobile-cover-wrap">
                  <JournalCover
                    isClosed={phase === "closed"}
                    isAnimating={isAnimating}
                    onOpen={() => navigateTo(1)}
                  />
                </div>
              ) : (
                <div className="mc-journal-mobile-book">
                  <div className="mc-journal-mobile-spine" aria-hidden="true" />
                  <div className="mc-journal-mobile-page">
                    <JournalPageContent
                      state={activeTurn ? activeTurn.to : currentState}
                      side="single"
                      isInteractive={!isAnimating}
                      photoMap={photoMap}
                      onSelectPhoto={handleSelectPhoto}
                      onNavigateTo={navigateTo}
                      onZoomPhoto={(src, alt) => setZoomPhoto({ src, alt })}
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      ) : (
        /* ====================================================================
           DESKTOP & TABLET — ONE PERMANENT PHYSICAL BOOK SHELL (>= 768px)
           FrontCoverLeaf, Left/Right hardcover & pages, and CenterSpine stay
           permanently mounted inside ONE locked-height 3D coordinate system.
           Closed -> shell translateX(-25%) & front cover rotateY(0deg).
           Open   -> shell translateX(0%)   & front cover rotateY(-180deg).
           ==================================================================== */
        <div className="mc-journal-stage">
          <div
            className={`mc-journal-shell${isCoverClosed ? " is-closed" : " is-open"}${
              phase === "opening" || phase === "closing" ? " is-cover-moving" : ""
            }`}
          >
            {/* LEFT HALF: Left hardcover board + layered paper edges + Base Left Page */}
            <div
              className={`mc-journal-half mc-journal-half--left${
                phase === "closed" || phase === "opening" || phase === "closing"
                  ? " is-hidden-behind-cover"
                  : ""
              }`}
            >
              <div className="mc-journal-board mc-journal-board--left">
                <div className="mc-journal-edges mc-journal-edges--left" aria-hidden="true" />
                <div
                  className={`mc-journal-page mc-journal-page--left${
                    phase === "open" && currentState > 1 ? " is-clickable-edge" : ""
                  }`}
                  onClick={() => {
                    if (phase === "open" && currentState > 1) handlePrev();
                  }}
                >
                  <JournalPageContent
                    state={baseLeftState}
                    side="left"
                    isInteractive={phase === "open"}
                    photoMap={photoMap}
                    onSelectPhoto={handleSelectPhoto}
                    onNavigateTo={navigateTo}
                    onZoomPhoto={(src, alt) => setZoomPhoto({ src, alt })}
                  />

                  {/* Dynamic cast shadow onto base left page during backward turn */}
                  {activeTurn?.phase === "turning-backward" && (
                    <div
                      className="mc-journal-cast-shadow mc-journal-cast-shadow--left"
                      aria-hidden="true"
                    />
                  )}

                  {phase === "open" && currentState > 1 && (
                    <span
                      className="mc-journal-corner-cue mc-journal-corner-cue--left"
                      aria-hidden="true"
                    >
                      ‹
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* RIGHT HALF: Right hardcover board + layered paper edges + Base Right Page */}
            <div
              className={`mc-journal-half mc-journal-half--right${
                phase === "closed"
                  ? " is-tucked-closed"
                  : phase === "closing"
                  ? " is-closing-tuck"
                  : ""
              }`}
            >
              <div className="mc-journal-board mc-journal-board--right">
                <div className="mc-journal-edges mc-journal-edges--right" aria-hidden="true" />
                <div
                  className={`mc-journal-page mc-journal-page--right${
                    phase === "open" && currentState < JOURNAL_MAX_STATE
                      ? " is-clickable-edge"
                      : ""
                  }`}
                  onClick={() => {
                    if (phase === "open" && currentState < JOURNAL_MAX_STATE) handleNext();
                  }}
                >
                  <JournalPageContent
                    state={baseRightState}
                    side="right"
                    isInteractive={phase === "open"}
                    photoMap={photoMap}
                    onSelectPhoto={handleSelectPhoto}
                    onNavigateTo={navigateTo}
                    onZoomPhoto={(src, alt) => setZoomPhoto({ src, alt })}
                  />

                  {/* Dynamic cast shadow onto base right page during forward turn */}
                  {activeTurn?.phase === "turning-forward" && (
                    <div
                      className="mc-journal-cast-shadow mc-journal-cast-shadow--right"
                      aria-hidden="true"
                    />
                  )}

                  {phase === "open" && currentState < JOURNAL_MAX_STATE && (
                    <span
                      className="mc-journal-corner-cue mc-journal-corner-cue--right"
                      aria-hidden="true"
                    >
                      ›
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* CENTER BINDING SPINE (stays permanently anchored at x = 50% of shell) */}
            <div
              className={`mc-journal-spine-gutter${phase === "closed" ? " is-closed" : ""}`}
              aria-hidden="true"
            />

            {/* PERMANENTLY MOUNTED 3D FRONT COVER LEAF (Same dimensions as 1 physical page) */}
            <div
              className={`mc-journal-front-cover${isCoverClosed ? " is-closed" : " is-open"}${
                isCoverElevated ? " is-elevated" : " is-settled-open"
              }`}
              onTransitionEnd={handleOpenCloseTransitionEnd}
            >
              <div className="mc-journal-front-cover__face mc-journal-front-cover__face--front">
                <JournalCover
                  isClosed={phase === "closed"}
                  isAnimating={isAnimating}
                  onOpen={() => navigateTo(1)}
                />
              </div>
              <div
                className="mc-journal-front-cover__face mc-journal-front-cover__face--back"
                aria-hidden="true"
              >
                <div className="mc-journal-board mc-journal-board--left">
                  <div className="mc-journal-edges mc-journal-edges--left" />
                  <div className="mc-journal-page mc-journal-page--left">
                    <JournalPageContent
                      state={baseLeftState}
                      side="left"
                      isInteractive={false}
                      photoMap={photoMap}
                      onNavigateTo={() => {}}
                      onZoomPhoto={() => {}}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* 3D FORWARD TURNING PAGE LEAF (Right -> Left around center spine) */}
            {activeTurn?.phase === "turning-forward" && (
              <div
                key={`turn-fwd-${activeTurn.token}`}
                className="mc-journal-turn-leaf mc-journal-turn-leaf--forward"
                aria-hidden="true"
                onAnimationEnd={handleTurnLeafAnimationEnd}
              >
                <div className="mc-journal-turn-leaf__face mc-journal-turn-leaf__face--front">
                  <JournalPageContent
                    state={activeTurn.from}
                    side="right"
                    isInteractive={false}
                    photoMap={photoMap}
                    onNavigateTo={() => {}}
                    onZoomPhoto={() => {}}
                  />
                </div>
                <div className="mc-journal-turn-leaf__face mc-journal-turn-leaf__face--back">
                  <JournalPageContent
                    state={activeTurn.to}
                    side="left"
                    isInteractive={false}
                    photoMap={photoMap}
                    onNavigateTo={() => {}}
                    onZoomPhoto={() => {}}
                  />
                </div>
              </div>
            )}

            {/* 3D BACKWARD TURNING PAGE LEAF (Left -> Right around center spine) */}
            {activeTurn?.phase === "turning-backward" && (
              <div
                key={`turn-bwd-${activeTurn.token}`}
                className="mc-journal-turn-leaf mc-journal-turn-leaf--backward"
                aria-hidden="true"
                onAnimationEnd={handleTurnLeafAnimationEnd}
              >
                <div className="mc-journal-turn-leaf__face mc-journal-turn-leaf__face--front">
                  <JournalPageContent
                    state={activeTurn.from}
                    side="left"
                    isInteractive={false}
                    photoMap={photoMap}
                    onNavigateTo={() => {}}
                    onZoomPhoto={() => {}}
                  />
                </div>
                <div className="mc-journal-turn-leaf__face mc-journal-turn-leaf__face--back">
                  <JournalPageContent
                    state={activeTurn.to}
                    side="right"
                    isInteractive={false}
                    photoMap={photoMap}
                    onNavigateTo={() => {}}
                    onZoomPhoto={() => {}}
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ==================== CONSTANT-HEIGHT DOCKED NAVIGATION ==================== */}
      <JournalNavigation
        state={navDisplayState}
        isAnimating={isAnimating}
        onPrev={handlePrev}
        onNext={handleNext}
        onGoTo={navigateTo}
      />

      {/* ==================== LIGHTWEIGHT PHOTO ZOOM LIGHTBOX ==================== */}
      {zoomPhoto &&
        createPortal(
          <div
            className="mc-modal-backdrop mc-journal-lightbox-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label={zoomPhoto.alt}
            onClick={() => setZoomPhoto(null)}
          >
            <div className="mc-journal-lightbox" onClick={(e) => e.stopPropagation()}>
              <button
                type="button"
                className="mc-modal__close mc-journal-lightbox__close"
                onClick={() => setZoomPhoto(null)}
                aria-label={t({ en: "Close photo view", id: "Tutup pratinjau foto" })}
              >
                ✕
              </button>
              <img
                src={zoomPhoto.src}
                alt={zoomPhoto.alt}
                className="mc-journal-lightbox__img"
              />
              <p className="mc-journal-lightbox__caption">{zoomPhoto.alt}</p>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
